// Turns a still storyboard shot into frame t (0..1 of the shot, sec = seconds into the shot).
// Camera eases from `from` to the shot's cam; characters breathe, blink, walk; per-shot extras below.
const ease = t => t < .5 ? 2 * t * t : 1 - (-2 * t + 2) ** 2 / 2;
const lerp = (a, b, t) => a + (b - a) * t;
const BLINKABLE = new Set(['neutral', 'smile', 'soft', 'sad', 'worried', 'firm', 'stunned', 'tired', 'hopeful', 'gossip', 'shock', 'angry', 'shout']);

// cam: start camera (partial; missing keys = end value). mv: { charIndex: [dx, dy] } start offset, character travels to its storyboard spot.
// o: option tweens { key: [from, to] }. fn(sh, t, sec): custom changes.
export const ANIM = {
  '1a': { cam: { y: -1250, z: .55 } },
  '1b': { cam: { z: .9 }, mv: { 0: [-60, -200], 1: [-60, -200] } },
  '1cTop': { cam: { z: 2.1 } }, '1cBot': { cam: { z: 2.5 } },
  '2a': { cam: { x: -160 } },
  '2b': { cam: { x: -420 } },
  '3a': { cam: { x: -560 }, o: { truckX: [-650, 150] } },
  '3b': { cam: { z: .96 } },
  '4a': { cam: { x: 60 }, mv: { 0: [-260, 0], 1: [260, 0] } },
  '4b': { cam: { z: 1.2, x: 680 } },
  '5a': { cam: { z: .92 } },
  '5b': { cam: { z: 1.7 } },
  '6a': { cam: { z: 1.0 } },
  '7a': { cam: { y: -700, z: .62 } },
  '7b': { cam: { z: .82 } },
  '8a': { cam: { y: -60 }, mv: { 0: [0, -260], 1: [0, -260] } },
  '8b': { cam: { z: 1.4 } },
  '9a': { cam: { z: 1.4 } },
  '9b': { cam: {} },
  '10a': { cam: { z: 1.3 } },
  '10b': { cam: { x: 420 }, mv: { 0: [-220, 0], 1: [-220, 0], 2: [-220, 0] } },
  '11a': { cam: { x: -60, z: 1.05 } },
  '11b': { cam: { z: 2.0 } },
  '12a': { cam: { z: .75 } },
  '13a': { cam: { x: -200 } },
  '13b': { cam: {} }, '15b': { cam: {} }, '16a': { cam: {} },
  '14a': { cam: { z: .68, y: -300 } },
  '15a': { cam: { z: 1.05 } },
  '16b': { cam: { z: 1.6 } },
  '17a': { cam: { x: -300 }, mv: { 0: [-300, 0] } },
  '17b': { cam: { x: -80 } },
  '18a': { cam: { z: 1.85 } },
  '18b': { cam: { z: 1.3 } },
  '19a': { cam: { z: .85 } },
  '19b': { cam: { z: 1.8 } },
  '20a': { cam: { x: 200 } },
  '20b': { cam: { x: -1350 }, mv: { 0: [-200, 0], 1: [-200, 0] } },
  '21a': { cam: { z: 1.05 } },
  '22a': { cam: { z: 1.1, y: -340 }, end: 1 },
};

export function animShot(sh, id, t, sec) {
  const a = ANIM[id] || { cam: { z: (sh.cam?.z ?? 1) * .93 } };
  const e = ease(Math.min(1, Math.max(0, t)));
  const end = { x: 0, y: -420, z: 1, ...(sh.cam || {}) };
  const from = { ...end, ...(a.cam || {}) };
  // 22a pulls back: storyboard cam is the start, ANIM cam is the end
  const cam = a.end ? { x: lerp(end.x, from.x, e), y: lerp(end.y, from.y, e), z: lerp(end.z, from.z, e) }
    : { x: lerp(from.x, end.x, e), y: lerp(from.y, end.y, e), z: lerp(from.z, end.z, e) };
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
    return c;
  });
  return { ...sh, cam, o, chars };
}

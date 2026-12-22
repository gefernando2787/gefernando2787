// Draws one engine set (no characters) into a 1080x1920 canvas: set background, its own props, foreground, tint and lights,
// plus the engine's warm grade, so a thumbnail can use the story's real location as its backdrop.
const E = await import('../../images_lola/2d/gfx.js'); const S = await import('../../images_lola/2d/sets.js');
export const { drawChar, glow, CAST } = E; export const SETS = S.SETS;
export function setBG(name, o = {}, cam = {}) {
  const c = document.createElement('canvas'); c.width = E.W; c.height = E.H; const g = c.getContext('2d');
  const cm = { x: 0, y: -420, z: 1, ...cam }; const set = S.SETS[name];
  g.fillStyle = '#000'; g.fillRect(0, 0, E.W, E.H); set.bg(g, cm, o);
  S.withCam(g, cm, 1, () => { const it = set.props ? set.props(g, o) : []; it.sort((a, b) => a.y - b.y); for (const x of it) x.d(); if (set.fg) set.fg(g, cm, o); });
  E.finish(g, { tint: set.tint, vignette: -1, grain: 0 }); if (set.lights) set.lights(g, cm, o);
  return c;
}

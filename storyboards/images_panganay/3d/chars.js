// 2D bean characters (style bible §3), drawn as SVG and used as textures in the 3D scene.
// Local canvas: 200 x 400. Head centre (100,78) r 56. Body centre (100,190). Feet at y≈392.
export const CW = 200, CH = 400;
const INK = '#151515';
let uid = 0;
const id = (p) => p + (uid++);

const P = (d, f, ex = '') => `<path d="${d}" fill="${f}" ${ex}/>`;
const C = (x, y, r, f, ex = '') => `<circle cx="${x}" cy="${y}" r="${r}" fill="${f}" ${ex}/>`;
const E = (x, y, rx, ry, f, ex = '') => `<ellipse cx="${x}" cy="${y}" rx="${rx}" ry="${ry}" fill="${f}" ${ex}/>`;
const L = (x1, y1, x2, y2, s, w, ex = '') => `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${s}" stroke-width="${w}" stroke-linecap="round" ${ex}/>`;
const S = (d, s, w, ex = '') => `<path d="${d}" fill="none" stroke="${s}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round" ${ex}/>`;

// ---------------- outfits (fabric textures like the reference: pinstripe, print, knit) -------------
function fabric(kind, bx, by, rx, ry) {
  const x0 = bx - rx, y0 = by - ry, w = rx * 2, h = ry * 2;
  let s = '';
  const stripes = (col, gap, wdt) => { let t = ''; for (let x = x0; x < x0 + w; x += gap) t += L(x, y0, x, y0 + h, col, wdt); return t; };
  const hlines = (col, gap, wdt) => { let t = ''; for (let y = y0; y < y0 + h; y += gap) t += L(x0, y, x0 + w, y, col, wdt); return t; };
  const flower = (cx, cy, r, col) => { let t = ''; for (let i = 0; i < 5; i++) { const a = i * Math.PI * 2 / 5; t += C(cx + Math.cos(a) * r, cy + Math.sin(a) * r, r * .75, col); } return t + C(cx, cy, r * .55, '#f2c94c'); };
  switch (kind) {
    case 'uniform': // royal-blue housekeeping dress, pinstripes, white collar, apron
      s += `<rect x="${x0}" y="${y0}" width="${w}" height="${h}" fill="#2457c5"/>` + stripes('#1c48a6', 7, 2.2);
      s += P(`M${bx - 34} ${by - 8} h68 v${ry + 10} h-68z`, '#f6f5f0', `stroke="${INK}" stroke-width="2.5"`);
      s += P(`M${bx - 18} ${by + 18} h36 v18 h-36z`, 'none', `stroke="#c9c6bd" stroke-width="2"`);
      s += P(`M${bx - 30} ${by - ry + 2} Q${bx - 18} ${by - ry + 24} ${bx} ${by - ry + 12} Q${bx + 18} ${by - ry + 24} ${bx + 30} ${by - ry + 2}z`, '#fff', `stroke="${INK}" stroke-width="2.5"`);
      s += `<rect x="${bx + 14}" y="${by - 34}" width="26" height="10" rx="2" fill="#fff" stroke="${INK}" stroke-width="1.5"/>` + L(bx + 18, by - 29, bx + 34, by - 29, '#2457c5', 2);
      break;
    case 'hoodie': // grey knit hoodie with drawstrings + kangaroo pocket
      s += `<rect x="${x0}" y="${y0}" width="${w}" height="${h}" fill="#8f939c"/>` + hlines('#80848d', 6, 1.6);
      s += P(`M${bx - 32} ${by + 22} q32 -10 64 0 l6 34 h-76z`, '#868a93', `stroke="${INK}" stroke-width="2.4"`);
      s += L(bx - 9, by - ry + 10, bx - 11, by - 6, '#f2f2f2', 2.5) + L(bx + 9, by - ry + 10, bx + 11, by - 6, '#f2f2f2', 2.5) + C(bx - 11, by - 4, 2.5, '#f2f2f2') + C(bx + 11, by - 4, 2.5, '#f2f2f2');
      s += L(x0, by + ry - 12, x0 + w, by + ry - 12, '#6f737b', 6);
      break;
    case 'daster': { // maroon house dress with white flowers
      s += `<rect x="${x0}" y="${y0}" width="${w}" height="${h}" fill="#7b1e3a"/>`;
      let r = 3; for (let yy = y0 + 8; yy < y0 + h; yy += 22) for (let xx = x0 + ((yy / 22) % 2) * 11 + 6; xx < x0 + w; xx += 22) s += flower(xx, yy, 3.6, '#f6dfe6');
      s += P(`M${bx - 22} ${by - ry + 2} Q${bx} ${by - ry + 26} ${bx + 22} ${by - ry + 2}`, 'none', `stroke="#f6dfe6" stroke-width="3"`);
      break; }
    case 'sando': // white ribbed undershirt + grey shorts
      s += `<rect x="${x0}" y="${y0}" width="${w}" height="${h}" fill="#f1f0ea"/>` + stripes('#dcdad2', 5, 1.4);
      s += P(`M${x0} ${by + ry * .42} h${w} v${ry} h-${w}z`, '#56677a') + L(x0, by + ry * .42, x0 + w, by + ry * .42, INK, 2.5);
      s += P(`M${x0} ${by - ry * .7} q22 26 4 50`, '#e9dccb', `stroke="${INK}" stroke-width="2"`) + P(`M${x0 + w} ${by - ry * .7} q-22 26 -4 50`, '#e9dccb', `stroke="${INK}" stroke-width="2"`);
      break;
    case 'polo': // engineer: green polo + logo
      s += `<rect x="${x0}" y="${y0}" width="${w}" height="${h}" fill="#3a8e5c"/>` + hlines('#348253', 5, 1);
      s += P(`M${bx - 22} ${by - ry + 2} L${bx} ${by - ry + 26} L${bx + 22} ${by - ry + 2}z`, '#fff', `stroke="${INK}" stroke-width="2"`) + C(bx + 22, by - 20, 6, '#f39c12', `stroke="${INK}" stroke-width="1.5"`);
      break;
    case 'scrubs':
      s += `<rect x="${x0}" y="${y0}" width="${w}" height="${h}" fill="#f3f7f6"/>` + stripes('#e3ebe9', 9, 1);
      s += S(`M${bx - 20} ${by - ry + 2} L${bx} ${by - ry + 26} L${bx + 20} ${by - ry + 2}`, INK, 2.5) + S(`M${bx - 26} ${by - ry + 14} q-6 40 14 52`, '#333', 3) + C(bx - 11, by + 4, 6, '#aab', `stroke="${INK}" stroke-width="1.5"`);
      break;
    case 'dress': // young Carla: faded red gingham
      s += `<rect x="${x0}" y="${y0}" width="${w}" height="${h}" fill="#c0392b"/>`;
      for (let xx = x0; xx < x0 + w; xx += 10) s += `<rect x="${xx}" y="${y0}" width="5" height="${h}" fill="#d35445" opacity=".6"/>`;
      for (let yy = y0; yy < y0 + h; yy += 10) s += `<rect x="${x0}" y="${yy}" width="${w}" height="5" fill="#d35445" opacity=".6"/>`;
      s += P(`M${bx - 24} ${by - ry + 4} Q${bx} ${by - ry + 22} ${bx + 24} ${by - ry + 4}`, '#f6e3b4', `stroke="${INK}" stroke-width="2"`);
      break;
    case 'school':
      s += `<rect x="${x0}" y="${y0}" width="${w}" height="${h}" fill="#f7f7f2"/>` + P(`M${x0} ${by + ry * .35} h${w} v${ry} h-${w}z`, '#1f2f5a');
      s += P(`M${bx - 20} ${by - ry + 2} L${bx} ${by - ry + 24} L${bx + 20} ${by - ry + 2}z`, '#fff', `stroke="${INK}" stroke-width="2"`);
      break;
    case 'agency': // young Carla leaving: navy blazer
      s += `<rect x="${x0}" y="${y0}" width="${w}" height="${h}" fill="#25335c"/>` + stripes('#2c3c69', 6, 1.2);
      s += P(`M${bx - 16} ${by - ry} L${bx} ${by + 20} L${bx + 16} ${by - ry}z`, '#fff') + S(`M${bx - 16} ${by - ry} L${bx} ${by + 20} L${bx + 16} ${by - ry}`, INK, 2.2) + C(bx, by + 34, 4, '#d4ac0d');
      break;
    case 'lender':
      s += `<rect x="${x0}" y="${y0}" width="${w}" height="${h}" fill="#2a2a2e"/>` + stripes('#333338', 6, 1.2);
      s += S(`M${bx - 24} ${by - ry + 8} Q${bx} ${by - ry + 40} ${bx + 24} ${by - ry + 8}`, '#e1b12c', 3.5);
      break;
    case 'tshirt':
      s += `<rect x="${x0}" y="${y0}" width="${w}" height="${h}" fill="${'#c56b3c'}"/>` + hlines('#b4602f', 7, 1);
      break;
    case 'barong':
      s += `<rect x="${x0}" y="${y0}" width="${w}" height="${h}" fill="#efe6cf"/>` + stripes('#e2d7bb', 4, 1);
      break;
  }
  return s;
}

// ---------------- hair & headwear -------------
function hairBack(kind, x, y, r) {
  switch (kind) {
    case 'carla': return C(x - r * .78, y + r * .42, r * .34, INK) + S(`M${x - r * .95} ${y + r * .3} q${-r * .1} ${r * .2} 0 ${r * .35}`, '#eee', 1.6);
    case 'nanay': return C(x + r * .1, y - r * .96, r * .32, '#8e8b86', `stroke="${INK}" stroke-width="4"`) + S(`M${x - r * .1} ${y - r * 1.02} q${r * .2} -${r * .12} ${r * .4} 0`, '#d8d5cf', 1.6);
    case 'pig': return C(x - r * 1.02, y - r * .02, r * .3, INK) + C(x + r * 1.02, y - r * .02, r * .3, INK) + C(x - r * .9, y - r * .3, r * .12, '#d33', `stroke="${INK}" stroke-width="1.5"`) + C(x + r * .9, y - r * .3, r * .12, '#d33', `stroke="${INK}" stroke-width="1.5"`);
    case 'pony': return P(`M${x + r * .6} ${y - r * .55} q${r * .8} ${r * .15} ${r * .55} ${r * 1.2} q-${r * .3} -${r * .65} -${r * .7} -${r * .85}z`, INK);
  }
  return '';
}
function hairFront(kind, x, y, r) {
  const lw = r * .085;
  const cap = (col) => P(`M${x - r * .99} ${y + r * .08} A${r} ${r} 0 0 1 ${x + r * .99} ${y + r * .08} L${x + r * .93} ${y - r * .12} Q${x + r * .35} ${y - r * .58} ${x - r * .25} ${y - r * .36} Q${x - r * .7} ${y - r * .2} ${x - r * .99} ${y + r * .08}z`, col, `stroke="${INK}" stroke-width="${lw}" stroke-linejoin="round"`);
  const strands = (c = '#f0eee9') => S(`M${x - r * .62} ${y - r * .45} Q${x - r * .25} ${y - r * .86} ${x + r * .3} ${y - r * .84} M${x - r * .35} ${y - r * .55} Q${x + r * .05} ${y - r * .8} ${x + r * .55} ${y - r * .62} M${x + r * .2} ${y - r * .45} Q${x + r * .6} ${y - r * .6} ${x + r * .78} ${y - r * .3}`, c, lw * .42);
  switch (kind) {
    case 'carla': return cap(INK) + strands() + S(`M${x - r * .92} ${y - r * .05} q${-r * .14} ${r * .45} ${r * .02} ${r * .75}`, INK, lw * .7) + C(x + r * .62, y - r * .52, r * .07, '#e8b13c', `stroke="${INK}" stroke-width="1.5"`);
    case 'pig': return cap(INK) + strands();
    case 'short': return cap(INK) + strands();
    case 'nanay': return cap('#8e8b86') + strands('#dedbd6') + `<rect x="${x + r * .45}" y="${y - r * .78}" width="${r * .32}" height="${r * .1}" rx="2" fill="#c0392b" stroke="${INK}" stroke-width="1.5" transform="rotate(-25 ${x + r * .6} ${y - r * .73})"/>`;
    case 'tatay': return S(`M${x - r * .95} ${y - r * .05} Q${x - r * .9} ${y - r * .55} ${x - r * .55} ${y - r * .78}`, '#a3a3a0', lw * 1.8) + S(`M${x + r * .95} ${y - r * .05} Q${x + r * .9} ${y - r * .55} ${x + r * .55} ${y - r * .78}`, '#a3a3a0', lw * 1.8) + S(`M${x - r * .15} ${y - r * .98} q${r * .1} -${r * .12} ${r * .22} 0`, '#a3a3a0', lw * .6);
    case 'miko': return P(`M${x - r} ${y + r * .05} L${x - r * .82} ${y - r * .9} L${x - r * .42} ${y - r * .72} L${x - r * .12} ${y - r * 1.16} L${x + r * .2} ${y - r * .78} L${x + r * .58} ${y - r * 1.06} L${x + r * .7} ${y - r * .6} L${x + r} ${y + r * .05} Q${x} ${y - r * .48} ${x - r} ${y + r * .05}z`, INK, `stroke="${INK}" stroke-width="${lw}"`) + strands();
    case 'hardhat': return cap(INK) + P(`M${x - r * 1.04} ${y - r * .3} A${r * 1.04} ${r * .98} 0 0 1 ${x + r * 1.04} ${y - r * .3}z`, '#f39c12', `stroke="${INK}" stroke-width="${lw}"`) + `<rect x="${x - r * 1.22}" y="${y - r * .36}" width="${r * 2.44}" height="${r * .16}" rx="3" fill="#e67e22" stroke="${INK}" stroke-width="${lw * .6}"/>` + L(x, y - r * 1.25, x, y - r * .4, '#e67e22', lw * .8);
    case 'nurse': return cap(INK) + strands() + P(`M${x - r * .52} ${y - r * .8} L${x + r * .52} ${y - r * .8} L${x + r * .36} ${y - r * 1.16} L${x - r * .36} ${y - r * 1.16}z`, '#fff', `stroke="${INK}" stroke-width="${lw * .6}"`) + `<rect x="${x - r * .07}" y="${y - r * 1.1}" width="${r * .14}" height="${r * .24}" fill="#d33"/>` + `<rect x="${x - r * .12}" y="${y - r * 1.05}" width="${r * .24}" height="${r * .14}" fill="#d33"/>`;
    case 'lender': return cap(INK) + strands('#666');
    case 'bun2': return cap(INK) + strands() + C(x, y - r * .98, r * .26, INK);
  }
  return '';
}

// ---------------- faces (expression library, style bible §3.2) -------------
function face(ex, x, y, r, o) {
  const lw = r * .085, look = (o.look || 0) * r * .1;
  const e1 = x - r * .33 + look, e2 = x + r * .33 + look, ey = y + r * .1, mx = x + look * .8, my = y + r * .5;
  // brow(a): positive a = inner end raised (sad/worried); negative = inner end lowered (angry)
  const brow = (a) => L(e1 - r * .16, ey - r * .32, e1 + r * .16, ey - r * .32 - a, INK, lw * 1.25) + L(e2 + r * .16, ey - r * .32, e2 - r * .16, ey - r * .32 - a, INK, lw * 1.25);
  const dots = (k = 1) => C(e1, ey, r * .095 * k, INK) + C(e2, ey, r * .095 * k, INK) + C(e1 + r * .03, ey - r * .03, r * .025, '#fff') + C(e2 + r * .03, ey - r * .03, r * .025, '#fff');
  const half = () => [e1, e2].map(ex_ => P(`M${ex_ - r * .15} ${ey} A${r * .15} ${r * .15} 0 0 0 ${ex_ + r * .15} ${ey}z`, INK) + L(ex_ - r * .19, ey, ex_ + r * .19, ey, INK, lw)).join('');
  const m = (d, f = 'none') => P(d, f, `stroke="${INK}" stroke-width="${lw}" stroke-linecap="round" stroke-linejoin="round"`);
  const bags = () => S(`M${e1 - r * .13} ${ey + r * .2} q${r * .13} ${r * .08} ${r * .26} 0 M${e2 - r * .13} ${ey + r * .2} q${r * .13} ${r * .08} ${r * .26} 0`, '#9b9590', lw * .5);
  let s = '', fx = [...(o.fx || [])];
  switch (ex) {
    case 'neutral': s = dots() + brow(0) + m(`M${mx - r * .12} ${my} h${r * .24}`); break;
    case 'tired': s = half() + brow(0) + bags() + m(`M${mx - r * .12} ${my} h${r * .24}`); break;
    case 'smirk': s = half() + L(e1 - r * .16, ey - r * .3, e1 + r * .16, ey - r * .3, INK, lw * 1.25) + L(e2 - r * .16, ey - r * .4, e2 + r * .16, ey - r * .46, INK, lw * 1.25) + m(`M${mx - r * .15} ${my} q${r * .18} ${r * .1} ${r * .3} -${r * .1}`); break;
    case 'smile': s = dots() + brow(r * .02) + m(`M${mx - r * .2} ${my - r * .05} q${r * .2} ${r * .18} ${r * .4} 0`); break;
    case 'happy': s = m(`M${e1 - r * .15} ${ey + r * .03} q${r * .15} -${r * .2} ${r * .3} 0 M${e2 - r * .15} ${ey + r * .03} q${r * .15} -${r * .2} ${r * .3} 0`) + brow(r * .04) + m(`M${mx - r * .26} ${my - r * .08} q${r * .26} ${r * .38} ${r * .52} 0z`, '#7a2222'); break;
    case 'shock': s = C(e1, ey, r * .21, '#fff', `stroke="${INK}" stroke-width="${lw * .8}"`) + C(e2, ey, r * .21, '#fff', `stroke="${INK}" stroke-width="${lw * .8}"`) + C(e1, ey, r * .055, INK) + C(e2, ey, r * .055, INK) + E(mx, my + r * .04, r * .1, r * .14, '#5a1b1b', `stroke="${INK}" stroke-width="${lw * .7}"`); if (!o.noticks) fx.push('ticks'); break;
    case 'sad': s = dots() + brow(r * .1) + (o.bags ? bags() : '') + m(`M${mx - r * .16} ${my + r * .06} q${r * .16} -${r * .14} ${r * .32} 0`); break;
    case 'cry': s = dots() + brow(r * .12) + (o.bags ? bags() : '') + m(`M${mx - r * .16} ${my + r * .06} q${r * .16} -${r * .14} ${r * .32} 0`); fx.push('tear'); break;
    case 'angry': s = dots() + brow(-r * .13) + `<rect x="${mx - r * .21}" y="${my - r * .07}" width="${r * .42}" height="${r * .17}" rx="${r * .04}" fill="#fff" stroke="${INK}" stroke-width="${lw * .8}"/>` + L(mx - r * .21, my + r * .015, mx + r * .21, my + r * .015, INK, lw * .5); fx.push('vein'); break;
    case 'firm': s = dots() + brow(-r * .03) + m(`M${mx - r * .14} ${my} h${r * .28}`); break;
    case 'closed': s = m(`M${e1 - r * .15} ${ey} q${r * .15} ${r * .1} ${r * .3} 0 M${e2 - r * .15} ${ey} q${r * .15} ${r * .1} ${r * .3} 0`) + brow(r * .06) + m(`M${mx - r * .1} ${my} h${r * .2}`); break;
    case 'scared': s = dots(.8) + brow(r * .12) + m(`M${mx - r * .2} ${my} q${r * .05} -${r * .08} ${r * .1} 0 t${r * .1} 0 t${r * .1} 0 t${r * .1} 0`); fx.push('sweat'); break;
    case 'squint': s = m(`M${e1 - r * .15} ${ey - r * .1} l${r * .16} ${r * .1} l-${r * .16} ${r * .1} M${e2 + r * .15} ${ey - r * .1} l-${r * .16} ${r * .1} l${r * .16} ${r * .1}`) + E(mx, my, r * .13, r * .09, '#5a1b1b', `stroke="${INK}" stroke-width="${lw * .6}"`); fx.push('tear'); break;
    case 'soft': s = half() + brow(r * .06) + m(`M${mx - r * .14} ${my} q${r * .14} ${r * .08} ${r * .28} 0`); break;
  }
  // animation overlays: blink (eyes shut) and talk (mouth open 0..1), painted over the expression
  const skin = '#f0e9df';
  if (o.blink && !['closed', 'happy', 'tired', 'smirk', 'soft', 'squint'].includes(ex)) { const er = ex === 'shock' ? r * .25 : r * .14; s += E(e1, ey, er, er, skin) + E(e2, ey, er, er, skin) + m(`M${e1 - r * .15} ${ey} q${r * .15} ${r * .1} ${r * .3} 0 M${e2 - r * .15} ${ey} q${r * .15} ${r * .1} ${r * .3} 0`); }
  if (o.talk) { const k = Math.max(.15, Math.min(1, o.talk)); s += E(mx, my + r * .02, r * .26, r * .17, skin) + E(mx, my + r * .03, r * (ex === 'angry' ? .2 : .13), r * (.03 + .11 * k), '#5a1b1b', `stroke="${INK}" stroke-width="${lw * .8}"`); }
  s += E(x - r * .56, y + r * .4, r * .17, r * .075, '#e0a99f', 'opacity=".55"') + E(x + r * .56, y + r * .4, r * .17, r * .075, '#e0a99f', 'opacity=".55"');
  if (o.glasses) s += C(e1, ey, r * .24, 'none', `stroke="${o.glasses}" stroke-width="${lw * .6}"`) + C(e2, ey, r * .24, 'none', `stroke="${o.glasses}" stroke-width="${lw * .6}"`) + S(`M${e1 + r * .24} ${ey} q${r * .09} -${r * .06} ${(e2 - e1) - r * .48} 0`, o.glasses, lw * .5) + L(e2 - r * .08, ey - r * .1, e2 + r * .02, ey - r * .16, '#fff', lw * .5);
  if (o.mustache) s += P(`M${mx - r * .25} ${my - r * .12} q${r * .25} -${r * .14} ${r * .5} 0 q-${r * .25} ${r * .06} -${r * .5} 0z`, INK);
  if (fx.includes('ticks')) s += [[-1, -.62], [-1.05, -.3], [1, -.62], [1.05, -.3]].map(([sx, sy]) => L(x + sx * r * 1.12, y + sy * r, x + sx * r * 1.4, y + sy * r - r * .14, INK, lw * .7)).join('');
  if (fx.includes('sweat')) s += P(`M${x + r * .82} ${y - r * .52} q${r * .15} ${r * .26} 0 ${r * .34} q-${r * .15} -${r * .08} 0 -${r * .34}z`, '#7ec8f0', `stroke="${INK}" stroke-width="${lw * .4}"`);
  if (fx.includes('tear')) s += P(`M${e2} ${ey + r * .16} q${r * .11} ${r * .22} 0 ${r * .29} q-${r * .11} -${r * .07} 0 -${r * .29}z`, '#7ec8f0', `stroke="${INK}" stroke-width="${lw * .35}"`) + (ex === 'cry' ? P(`M${e1} ${ey + r * .16} q${r * .09} ${r * .18} 0 ${r * .24} q-${r * .09} -${r * .06} 0 -${r * .24}z`, '#7ec8f0', `stroke="${INK}" stroke-width="${lw * .35}"`) : '');
  if (fx.includes('vein')) { const vx = x + r * .48, vy = y - r * .56, v = r * .12; s += S(`M${vx - v} ${vy - v} q${v} ${v * .6} 0 ${v} M${vx + v} ${vy - v} q-${v} ${v * .6} 0 ${v} M${vx - v} ${vy + v} q${v} -${v * .6} 0 -${v} M${vx + v} ${vy + v} q-${v} -${v * .6} 0 -${v}`, '#d62828', lw * .75); }
  return s;
}

// ---------------- arm poses (end points in local coords; shoulders at 54/146,160) -------------
const POSES = {
  down: { l: [40, 214], r: [160, 214] },
  phoneUp: { l: [40, 214], r: [168, 150, 160, 96] },
  phoneFace: { l: [72, 170, 92, 150], r: [128, 170, 110, 150] },
  phoneLow: { l: [70, 205, 92, 196], r: [130, 205, 108, 196] },
  phoneSide: { l: [40, 214], r: [158, 180, 146, 140] },
  wave: { l: [40, 214], r: [172, 120, 178, 76] },
  waveBoth: { l: [28, 120, 22, 78], r: [172, 120, 178, 76] },
  point: { l: [40, 214], r: [190, 130] },
  shake: { l: [16, 150, 8, 120], r: [192, 140, 196, 98] },
  hug: { l: [70, 200, 96, 205], r: [130, 200, 104, 205] },
  cart: { l: [30, 190, 20, 196], r: [180, 190, 196, 196] },
  hold: { l: [62, 206, 84, 204], r: [138, 206, 116, 204] },
  give: { l: [40, 214], r: [196, 180] },
  receive: { l: [4, 182], r: [160, 214] },
  carry: { l: [64, 200, 92, 210], r: [150, 196, 176, 214] },
  hands: { l: null, r: null },
};

/**
 * Build an SVG string for a character.
 * spec: { body:'uniform'|..., hair:'carla'|..., glasses, cross, mustache }
 * o: { ex, look, pose, legs:'stand'|'sit'|'none', fx:[], hold:'phone'|'envelope'|'photo'|'baby'|'cupcake' }
 */
export function charSVG(spec, o = {}) {
  const x = 100, y = 78, r = 56, bx = 100, by = 192, rx = 52, ry = 66;
  const lw = r * .085;
  const legs = o.legs || 'stand';
  const pose = typeof o.pose === 'object' ? o.pose : (POSES[o.pose || 'down']);
  const clip = id('cl'), hg = id('hg'), sh = id('sh');
  let s = `<defs><clipPath id="${clip}"><ellipse cx="${bx}" cy="${by}" rx="${rx}" ry="${ry}"/></clipPath>
    <radialGradient id="${hg}" cx=".64" cy=".34" r=".78"><stop offset="0" stop-color="#fffaf2"/><stop offset=".62" stop-color="#f1eae0"/><stop offset="1" stop-color="#d8cec2"/></radialGradient>
    <linearGradient id="${sh}" x1="0" x2="1"><stop offset="0" stop-color="#000" stop-opacity=".3"/><stop offset=".5" stop-color="#000" stop-opacity="0"/><stop offset="1" stop-color="#fff" stop-opacity=".12"/></linearGradient></defs>`;
  // legs
  if (legs === 'stand') s += S(`M${bx - 18} ${by + ry - 8} L${bx - 21} 388`, INK, lw * .95) + S(`M${bx + 18} ${by + ry - 8} L${bx + 21} 388`, INK, lw * .95) + E(bx - 30, 390, 13, 5, INK) + E(bx + 30, 390, 13, 5, INK);
  if (legs === 'sit') s += S(`M${bx - 18} ${by + ry - 8} L${bx - 22} 300 L${bx - 24} 338`, INK, lw * .95) + S(`M${bx + 18} ${by + ry - 8} L${bx + 22} 300 L${bx + 24} 338`, INK, lw * .95) + E(bx - 32, 340, 12, 5, INK) + E(bx + 32, 340, 12, 5, INK);
  // hair behind
  s += hairBack(spec.hair, x, y, r);
  if (spec.body === 'hoodie') s += E(bx, by - ry + 8, rx * .92, 24, '#7f838c', `stroke="${INK}" stroke-width="${lw}"`);
  // body
  s += E(bx, by, rx, ry, '#888');
  s += `<g clip-path="url(#${clip})">${fabric(spec.body, bx, by, rx, ry)}<rect x="${bx - rx}" y="${by - ry}" width="${rx * 2}" height="${ry * 2}" fill="url(#${sh})"/></g>`;
  s += E(bx, by, rx, ry, 'none', `stroke="${INK}" stroke-width="${lw}"`);
  if (spec.cross) s += L(bx, by - ry + 4, bx, by - ry + 22, '#d4ac0d', 2) + L(bx - 5, by - ry + 10, bx + 5, by - ry + 10, '#d4ac0d', 2);
  // held items behind hands
  const hold = o.hold;
  // arms
  const sh_ = { l: [bx - rx * .86, by - ry * .48], r: [bx + rx * .86, by - ry * .48] };
  for (const k of ['l', 'r']) {
    const pts = pose[k]; if (!pts) continue;
    let d = `M${sh_[k][0]} ${sh_[k][1]}`; for (let i = 0; i < pts.length; i += 2) d += ` L${pts[i]} ${pts[i + 1]}`;
    s += S(d, INK, lw * .9) + C(pts[pts.length - 2], pts[pts.length - 1], 6.5, INK);
  }
  if (hold === 'phone') { const p = pose.r; const hx = p[p.length - 2], hy = p[p.length - 1]; s += `<rect x="${hx - 9}" y="${hy - 30}" width="18" height="32" rx="3" fill="#1b1b1b"/><rect x="${hx - 7}" y="${hy - 28}" width="14" height="26" rx="2" fill="#8fb4d8"/>` + C(hx, hy, 6.5, INK); }
  if (hold === 'phone2') s += `<rect x="86" y="128" width="28" height="44" rx="4" fill="#1b1b1b"/><rect x="89" y="131" width="22" height="38" rx="3" fill="#cfe6ff"/>` + C(92, 150, 6.5, INK) + C(108, 150, 6.5, INK);
  if (hold === 'envelope') { const p = pose.r; const hx = p[p.length - 2], hy = p[p.length - 1]; s += `<rect x="${hx - 4}" y="${hy - 12}" width="30" height="20" fill="#f6f0dc" stroke="${INK}" stroke-width="2"/>` + S(`M${hx - 4} ${hy - 12} l15 10 l15 -10`, INK, 1.5) + C(hx, hy, 6.5, INK); }
  if (hold === 'baby') s += E(100, 212, 26, 20, '#f4a6c4', `stroke="${INK}" stroke-width="3"`) + C(100, 186, 16, '#f2ebe1', `stroke="${INK}" stroke-width="3"`) + S('M93 186 q3 3 6 0 M101 186 q3 3 6 0', INK, 1.5) + C(84, 205, 6.5, INK) + C(116, 205, 6.5, INK);
  if (hold === 'photo') s += `<rect x="78" y="188" width="44" height="36" fill="#6b4a2b" stroke="${INK}" stroke-width="2.5"/><rect x="83" y="193" width="34" height="26" fill="#b59b73"/>` + C(84, 205, 6.5, INK) + C(116, 205, 6.5, INK);
  if (hold === 'cupcake') s += P('M86 198 L114 198 L110 222 L90 222z', '#d98fb0', `stroke="${INK}" stroke-width="2"`) + E(100, 196, 16, 8, '#fdf2e3', `stroke="${INK}" stroke-width="2"`) + `<rect x="98" y="176" width="4" height="14" fill="#fff"/>` + E(100, 172, 3.5, 6, '#ffb347') + C(86, 206, 6.5, INK) + C(114, 206, 6.5, INK);
  // head
  s += C(x, y, r, `url(#${hg})`) + C(x, y, r, 'none', `stroke="${INK}" stroke-width="${lw}"`);
  s += hairFront(spec.hair, x, y, r);
  s += face(o.ex || 'neutral', x, y, r, { ...o, hg, glasses: spec.glasses, mustache: spec.mustache });
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${CW * 2}" height="${CH * 2}" viewBox="0 0 ${CW} ${CH}">${s}</svg>`;
}

export const CAST = {
  carla: { body: 'uniform', hair: 'carla', cross: true },
  carlaH: { body: 'hoodie', hair: 'carla', cross: true },
  carlaYoung24: { body: 'agency', hair: 'carla' },
  carlaKid: { body: 'dress', hair: 'pig' },
  nanay: { body: 'daster', hair: 'nanay', glasses: '#b8862f' },
  tatay: { body: 'sando', hair: 'tatay', glasses: '#4a4a4a' },
  jun: { body: 'polo', hair: 'hardhat' },
  bea: { body: 'scrubs', hair: 'nurse' },
  junKid: { body: 'tshirt', hair: 'short' },
  beaKid: { body: 'dress', hair: 'pony' },
  miko: { body: 'school', hair: 'miko' },
  lender: { body: 'lender', hair: 'lender', mustache: true },
  roommate: { body: 'uniform', hair: 'bun2' },
  clerk: { body: 'barong', hair: 'short', glasses: '#333' },
};

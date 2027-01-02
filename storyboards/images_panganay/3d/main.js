import * as THREE from 'three';
import { EffectComposer } from 'three/addons/postprocessing/EffectComposer.js';
import { RenderPass } from 'three/addons/postprocessing/RenderPass.js';
import { UnrealBloomPass } from 'three/addons/postprocessing/UnrealBloomPass.js';
import { OutputPass } from 'three/addons/postprocessing/OutputPass.js';
import { SETS, addChar, phone, moon, sun, box, cyl, sph, plane, M, B, TX, rng, svgImage, canvas, chatScreen, glowSprite } from './world.js';
import { charSVG, CAST } from './chars.js';
import { SHOTS } from './shots.js';
import { DETAILS } from './details.js';

const W = 540, H = 960;

function ndcPoint(cam, ndc, dist) {
  const v = new THREE.Vector3(ndc[0], ndc[1], 0.5).unproject(cam).sub(cam.position).normalize();
  return cam.position.clone().add(v.multiplyScalar(dist));
}
function charPoint(mesh, h, lx, ly) { return mesh.localToWorld(new THREE.Vector3((lx - 100) / 200 * (h / 2) * 2 / 2 * 2 / 2 * 2, (400 - ly) / 400 * h, 0)); }
function alongRay(cam, pt, dist) { return cam.position.clone().add(pt.clone().sub(cam.position).normalize().multiplyScalar(dist)); }

const EXTRAS = {
  bedTop(scene) { // props on the top bunk around Carla (top-down shot)
    const y = 1.64;
    box(scene, .3, .06, .22, M('#2457c5', { map: TX.fabric([1, 1], '#2457c5', '#000') }), -2.2, y, -.75);
    box(scene, .26, .05, .2, M('#2457c5', { map: TX.fabric([1, 1], '#2457c5', '#000') }), -2.2, y + .06, -.75);
    cyl(scene, .05, .04, .11, M('#f4efe4'), -1.6, y, -.9); cyl(scene, .052, .052, .02, M('#e74c3c'), -1.6, y + .11, -.9);
    plane(scene, .14, .1, M('#fff', { map: TX.label(140, 100, (g) => { g.fillStyle = '#f4ecd8'; g.fillRect(0, 0, 140, 100); g.fillStyle = '#8a7a5a'; g.fillRect(8, 8, 124, 84); }) }), -1.6, y + .005, -2.15, { rx: -Math.PI / 2, rz: .3 });
    const r = rng(3); for (let i = 0; i < 20; i++) { const a = i / 20 * Math.PI * 2; sph(scene, .008, M('#6b3a1e'), -2.15 + Math.cos(a) * .06, y + .004, -2.1 + Math.sin(a) * .08, { cast: false }); }
    box(scene, .24, .02, .18, M('#c9a033', { metal: .6, rough: .3 }), -1.62, y, -1.4);
  },
  async tableMontage(scene) {
    const y = .772;
    // noodles cup with steam (already on table at .45,-2.55) + cupcake w/ single candle + coins & envelope
    const cup = new THREE.Group(); cup.position.set(.2, y, -2.45); scene.add(cup);
    cyl(cup, .045, .035, .05, M('#d98fb0'), 0, 0, 0, 16); sph(cup, .05, M('#fdf2e3'), 0, .06, 0, { sy: .55 }); cyl(cup, .005, .005, .06, M('#fff'), 0, .08, 0, 6);
    sph(cup, .01, B(new THREE.Color('#ffb347').multiplyScalar(4), { toneMapped: false }), 0, .148, 0, { sy: 1.6, cast: false }); glowSprite(cup, '#ffb347', .09, 0, .148, 0, .5);
    const l = new THREE.PointLight('#ffb050', .08, .6, 2); l.position.set(0, .22, .05); cup.add(l);
    for (let i = 0; i < 7; i++) cyl(scene, .016, .016, .004, M('#d4ac0d', { metal: .8, rough: .3 }), .62 + Math.cos(i) * .05, y + (i > 4 ? .004 : 0), -2.38 + Math.sin(i * 1.7) * .04, 16);
    box(scene, .2, .005, .12, M('#f6f0dc', { map: TX.label(200, 120, (g) => { g.fillStyle = '#f6f0dc'; g.fillRect(0, 0, 200, 120); g.fillStyle = '#c0392b'; g.font = '900 34px Inter'; g.fillText('PADALA', 28, 72); }) }), .66, y, -2.6, { ry: .2 });
    for (let i = 0; i < 3; i++) { const s = plane(scene, .03, .12, B('#ffffff', { transparent: true, opacity: .18, depthWrite: false }), .45 + i * .015, y + .2 + i * .03, -2.55, { cast: false }); s.rotation.z = .3 * (i - 1); }
  },
  buzz(scene) { // vibration marks around the phone
    const m = B('#ffffff', { transparent: true, opacity: .8 });
    for (const s of [-1, 1]) for (let i = 0; i < 3; i++) { const p = plane(scene, .006, .04, m, -1.8 + s * (.085 + i * .012), .87, -1.08 + (i - 1) * .035, { rx: -Math.PI / 2, cast: false }); p.rotation.z = s * .5; }
  },
  async bubbles(scene, cam) {
    const msgs = ['Nagbago ka na, Carla.', 'Madamot!', 'Utang na loob!', 'Nakalimot ka na sa pinanggalingan mo.', 'Paano na kami?', 'Ate?? 😢', 'Kami nagpalaki sa\'yo!'];
    const r = rng(12);
    msgs.forEach((t, i) => {
      const c = canvas(512, 140, (g, w, h) => { g.font = '700 40px Inter'; const tw = Math.min(470, g.measureText(t).width + 50); g.fillStyle = '#ffffff'; g.beginPath(); g.roundRect((w - tw) / 2, 20, tw, 90, 45); g.fill(); g.fillStyle = '#1b1b1b'; g.textAlign = 'center'; g.fillText(t, w / 2, 80); });
      const tex = new THREE.CanvasTexture(c); tex.colorSpace = THREE.SRGBColorSpace;
      const a = -1.2 + i / (msgs.length - 1) * 2.4, rad = .75 + r() * .45;
      const m = plane(scene, .7, .19, new THREE.MeshBasicMaterial({ map: tex, transparent: true, toneMapped: true, color: new THREE.Color(.85, .85, .85) }), .1 + Math.sin(a) * rad, .9 + (i % 4) * .38 + r() * .1, -.4 + Math.cos(a) * rad * .5 - .3, { cast: true });
      m.lookAt(cam.position);
    });
  },
  async photoTaped(scene, cam) {
    const img = await svgImage(charSVG(CAST.carlaKid, { ex: 'firm', pose: 'hands', hold: 'baby' }));
    const c = canvas(400, 480, (g, w, h) => { g.fillStyle = '#f4ecd8'; g.fillRect(0, 0, w, h); const gr = g.createLinearGradient(0, 30, 0, 400); gr.addColorStop(0, '#d9c9a0'); gr.addColorStop(1, '#8a7650'); g.fillStyle = gr; g.fillRect(24, 24, w - 48, 360); g.filter = 'sepia(1) contrast(.9)'; g.drawImage(img, 80, 40, 240, 480); g.filter = 'none'; g.fillStyle = 'rgba(255,255,230,.6)'; g.save(); g.translate(40, 20); g.rotate(-.5); g.fillRect(-30, -10, 90, 26); g.restore(); g.fillStyle = '#6b5a40'; g.font = 'italic 28px Georgia'; g.fillText('1999', 150, 440); });
    const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace;
    const p = ndcPoint(cam, [-0.48, 0.33], .42);
    const m = plane(scene, .13, .156, M('#fff', { map: t, rough: .6 }), p.x, p.y, p.z, { cast: true }); m.lookAt(cam.position); m.rotateZ(.12); m.rotateY(.35);
  },
};

async function buildShot(sh, w, h, el, pr = 1) {
  const renderer = new THREE.WebGLRenderer({ canvas: el, antialias: true, preserveDrawingBuffer: true });
  renderer.setPixelRatio(pr); renderer.setSize(w, h, false);
  renderer.shadowMap.enabled = true; renderer.shadowMap.type = THREE.PCFSoftShadowMap;
  renderer.toneMapping = THREE.ACESFilmicToneMapping; renderer.toneMappingExposure = sh.exposure ?? 1.0;
  const scene = new THREE.Scene();
  const cam = new THREE.PerspectiveCamera(sh.cam.fov || 50, w / h, .01, 1500);
  cam.position.set(...sh.cam.p); if (sh.cam.up) cam.up.set(...sh.cam.up); cam.lookAt(...sh.cam.t); cam.updateMatrixWorld(); cam.updateProjectionMatrix();
  scene.add(cam);
  await SETS[sh.set](scene, { ...(sh.setOpt || {}) });
  if (DETAILS[sh.set]) await DETAILS[sh.set](scene, { ...(sh.setOpt || {}) });
  const meshes = [];
  for (const c of sh.chars || []) { const m = await addChar(scene, c.who, c.o || {}, c, cam); m.userData.c = c; meshes.push(m); }
  scene.updateMatrixWorld(true);
  const align = (a, fn) => { const c = sh.chars[a.char]; const hh = c.h ?? 1.8; const pt = meshes[a.char].localToWorld(new THREE.Vector3((a.local[0] - 100) / 200 * (hh / 2), (400 - a.local[1]) / 400 * hh, 0)); fn(scene, alongRay(cam, pt, a.dist).toArray(), a.r); };
  if (sh.moonAlign) align(sh.moonAlign, moon);
  if (sh.sunAlign) align(sh.sunAlign, sun);
  const phones = [];
  for (const p of sh.phones || []) {
    const scr = await p.screen();
    const pos = p.at ? p.at : ndcPoint(cam, p.ndc, p.dist).toArray();
    const g = phone(scene, scr, pos, [0, 0, 0], p.scale || 1);
    if (p.at) g.rotation.set(...p.rot); else { g.lookAt(cam.position); if (p.rot) { g.rotateX(p.rot[0]); g.rotateY(p.rot[1]); g.rotateZ(p.rot[2]); } }
    if (!p.at) { g.updateMatrixWorld(true); g.applyMatrix4(cam.matrixWorld.clone().invert()); cam.add(g); } // hand-held: rides with the camera
    phones.push({ g, def: p, tex: g.children[1].material.map });
  }
  for (const l of sh.lights || []) { const pl = new THREE.PointLight(l.color, l.i, l.d, 2); pl.position.set(...l.at); scene.add(pl); }
  if (sh.extra) await EXTRAS[sh.extra](scene, cam);
  const composer = new EffectComposer(renderer);
  composer.setPixelRatio(pr); composer.setSize(w, h);
  composer.addPass(new RenderPass(scene, cam));
  composer.addPass(new UnrealBloomPass(new THREE.Vector2(w * pr, h * pr), sh.bloom ?? .5, .5, .88));
  composer.addPass(new OutputPass());
  const ctx = { sh, scene, cam, meshes, phones, renderer, composer, base: { p: [...sh.cam.p], t: [...sh.cam.t], fov: sh.cam.fov || 50, up: sh.cam.up ? [...sh.cam.up] : [0, 1, 0] } };
  ctx.render = () => composer.render();
  return ctx;
}

async function run() {
  const q = new URLSearchParams(location.search);
  const id = q.get('shot'), animMode = q.has('anim');
  const sh = SHOTS[id];
  const stage = document.getElementById('stage');
  const pr = animMode ? window.devicePixelRatio : 1;
  const ctxs = [];
  if (sh.split) {
    for (const sub of sh.split) { const c = document.createElement('canvas'); c.style.height = (H / 2) + 'px'; stage.appendChild(c); const cx = await buildShot(SHOTS[sub], W, H / 2, c, pr); cx.id = sub; ctxs.push(cx); }
    const line = document.createElement('div'); line.className = 'split'; stage.appendChild(line);
  } else {
    const c = document.createElement('canvas'); stage.appendChild(c);
    if (sh.sepia) c.style.filter = 'sepia(.85) contrast(1.05) brightness(1.02)';
    const cx = await buildShot(sh, W, H, c, pr); cx.id = id; ctxs.push(cx);
  }
  if (sh.sepia) document.getElementById('grain').style.opacity = .35;
  if (!animMode) { ctxs.forEach(c => c.render()); document.getElementById('cap').textContent = ''; window.DONE = true; return; }
  const { animate } = await import('./anim.js');
  window.ANIM_CTX = ctxs;
  window.frame = async (t, dur, env) => { for (const c of ctxs) await animate(c, t, dur, env, id); for (const c of ctxs) c.render(); const g = document.getElementById('grain'); g.style.backgroundPosition = `${(t * 997) % 200}px ${(t * 613) % 200}px`; return true; };
  window.DONE = true;
}
run().catch(e => { document.title = 'ERR ' + e.message; console.error(e); window.DONE = 'err'; });

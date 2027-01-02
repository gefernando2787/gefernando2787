import { LOC } from './locations.js';
const c = document.getElementById('c'), g = c.getContext('2d'), id = new URLSearchParams(location.search).get('shot');
try { await document.fonts.load('700 40px MiSans'); await document.fonts.load('400 40px MiSans'); await document.fonts.load('700 40px Cinzel'); if (LOC[id]) LOC[id](g); window.DONE = 'ok'; } catch (e) { document.title = e.stack; window.DONE = 'err'; }

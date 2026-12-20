// Confere se o texto na tela tem a informação da fala (para quem joga sem som).
import { chromium } from 'playwright';
import { pathToFileURL, fileURLToPath } from 'node:url'; import path from 'node:path';
const here = path.dirname(fileURLToPath(import.meta.url));
const b = await chromium.launch(); const p = await b.newPage();
await p.goto(pathToFileURL(path.join(here,'..','index.html')).href);
const r = await p.evaluate(() => {
  const T = window.__trilha, out = {};
  const txt = h => { const d = document.createElement('div'); d.innerHTML = String(h||''); d.querySelectorAll('[aria-label]').forEach(e=>e.append(' '+e.getAttribute('aria-label')+' ')); return d.textContent.replace(/\s+/g,' ').toLowerCase(); };
  const PAL = ['entre','esquerda','direita','antes','depois','maior','menor','mais','menos','primeiro','último','perto','longe','cima','baixo','dentro','fora','frente','atrás','dobro','triplo','metade','vezes','dividido'];
  for (const u of T.UNITS) { if (!T.GENS[u.id]) continue;
    for (let l=1;l<=4;l++) for (let i=0;i<25;i++){ const q = T.GENS[u.id](l,i,{});
      const vis = txt([q.p, q.eq, q.pic, (q.opts||[]).map(o=>o.h+' '+(o.a||'')).join(' '), q.ajuda].join(' ')).replace(/\./g,'');
      const fala = String(q.s||'').toLowerCase().replace(/(\d)\.(\d)/g,'$1$2');
      const nums = (fala.match(/\d+(,\d+)?/g)||[]).filter(n=>!vis.includes(n));
      const SIM = {vezes:'×',dividido:'÷',mais:'+',menos:'−',esquerda:'⬅',direita:'➡',cima:'⬆',baixo:'⬇',dobro:'×',triplo:'×',metade:'÷'};
      const pal = PAL.filter(w=>new RegExp('(^|[^a-zà-ú])'+w+'($|[^a-zà-ú])').test(fala) && !vis.includes(w) && !(SIM[w] && vis.includes(SIM[w])));
      if (nums.length || pal.length){ const k = u.id+' n'+l; (out[k] = out[k]||[]).length<2 && out[k].push(`${[...new Set(nums)].join(',')} ${pal.join(',')} | p="${txt(q.p)}" | s="${q.s}"`); } } }
  return out;
});
const ks = Object.keys(r); console.log('unidades/níveis com fala que falta na tela:', ks.length);
for (const k of ks) console.log(k, '\n   ' + r[k].join('\n   '));
await b.close();

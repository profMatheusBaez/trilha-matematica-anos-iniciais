// Gera muitas questões de cada unidade e nível e confere se estão bem formadas (rápido, sem jogar).
import { chromium } from 'playwright';
import { fileURLToPath, pathToFileURL } from 'node:url';
import path from 'node:path';
const here = path.dirname(fileURLToPath(import.meta.url));
const browser = await chromium.launch({ args:['--no-sandbox'] });
const page = await browser.newPage();
const errs = [];
page.on('pageerror', e => errs.push(e.message)); page.on('console', m => { if (m.type()==='error') errs.push(m.text()); });
await page.goto(pathToFileURL(path.join(here, '..', 'index.html')).href);
const r = await page.evaluate((N) => {
  const out = [], G = __trilha.GENS; let n = 0;
  for (const id of Object.keys(G)) for (let l=1;l<=4;l++) for (let i=0;i<N;i++){
    let q; try { q = G[id](l, i, {lvl:l}); if (q.opts) q.opts = q.opts.filter((o,k,a)=>a.findIndex(x=>String(x.v)===String(o.v))===k); } catch(e){ out.push(`${id} n${l}: exceção ${e.message}`); break; }
    n++;
    const txt = JSON.stringify(q);
    if (/undefined|NaN|null/.test(txt.replace(/"(pic|ajuda)":"[^"]*"/g,''))) { out.push(`${id} n${l}: ${txt.match(/.{0,40}(undefined|NaN|null).{0,40}/)[0]}`); break; }
    if (q.t==='conta' && !/^\d+(,\d+)?$/.test(String(q.ans))) { out.push(`${id} n${l}: resposta ${q.ans}`); break; }
    if (q.t==='conta' && !String(q.eq||'').includes('{?}')) { out.push(`${id} n${l}: eq sem caixa`); break; }
    if (q.t==='opc'){ const vs = (q.opts||[]).map(o=>String(o.v)); if (!vs.includes(String(q.ans)) && !String(q.pic).includes(`data-v="${q.ans}"`)) { out.push(`${id} n${l}: opção certa ausente (${q.ans} / ${vs})`); break; }
      if (new Set(vs).size!==vs.length) { out.push(`${id} n${l}: opções repetidas ${vs}`); break; }
      if (vs.length<2 && !String(q.pic).includes('data-v')) { out.push(`${id} n${l}: só ${vs.length} opção`); break; } }
    if (!q.p || !q.s) { out.push(`${id} n${l}: sem p/s`); break; }
  }
  return { n, out };
}, +(process.env.N||60));
console.log('questões geradas', r.n); console.log(r.out.length ? r.out.join('\n') : 'sem problemas'); if (errs.length) console.log('erros de página', errs.slice(0,10));
await browser.close();

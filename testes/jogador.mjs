// Jogador automático: joga todas as fases de todos os anos no PC (1920x1080) e no celular (390x844).
// Uso: node testes/jogador.mjs            (todos os anos)
//      ANO=3 node testes/jogador.mjs      (só um ano)   UNID=pos,lado (só essas unidades)   DEV=pc|cel
import { chromium } from 'playwright';
import { fileURLToPath, pathToFileURL } from 'node:url';
import path from 'node:path';
import fs from 'node:fs';
const here = path.dirname(fileURLToPath(import.meta.url));
const file = pathToFileURL(path.join(here, '..', 'index.html')).href;
const OUT = process.env.PRINTS || path.join(here, 'prints'); fs.mkdirSync(OUT, { recursive: true });
const ANOS = process.env.ANO ? process.env.ANO.split(',').map(Number) : [1,2,3,4,5];
const SO = process.env.UNID ? process.env.UNID.split(',') : null;
const SHOTS = process.env.SHOTS !== '0';
let devs = { pc:{viewport:{width:1920,height:1080}}, cel:{viewport:{width:390,height:844},isMobile:true,hasTouch:true,deviceScaleFactor:2} };
if (process.env.DEV) devs = { [process.env.DEV]: devs[process.env.DEV] };
const errs = [];
const launch = process.env.CHROME ? { executablePath:process.env.CHROME, args:['--no-sandbox'] } : { args:['--no-sandbox'] };
const LAYOUT = process.env.LAYOUT !== '0';
const DISC = process.env.DISC || 'mat';   // disciplina: mat, por, ...
const PASSO = +(process.env.PASSO || 900);   // espera em cada tela do Conheça (ms); use 150 para uma passada rápida
const cortes = [];
// algo da lição fica fora da tela? (parte da cena cortada, ou a página maior que a janela)
const CORTE = () => {
  const vw = innerWidth, vh = innerHeight, sc = document.getElementById('scene'); const out = [];
  if (document.documentElement.scrollHeight > vh + 2 || document.documentElement.scrollWidth > vw + 2) out.push('página rola');
  if (sc) { const r = sc.getBoundingClientRect();
    if (sc.scrollHeight > sc.clientHeight + 3 || sc.scrollWidth > sc.clientWidth + 3) out.push(`cena ${sc.scrollWidth}x${sc.scrollHeight} > ${sc.clientWidth}x${sc.clientHeight}`);
    for (const el of sc.querySelectorAll('svg,button,.eq,.basket,table,img,.gopt')) { const b = el.getBoundingClientRect(); if (!b.width) continue;
      if (b.top < r.top-3 || b.bottom > r.bottom+3 || b.left < r.left-3 || b.right > r.right+3) { out.push(`fora: ${el.className.baseVal ?? el.className} (${Math.round(b.left)},${Math.round(b.top)}..${Math.round(b.right)},${Math.round(b.bottom)} / ${Math.round(r.left)},${Math.round(r.top)}..${Math.round(r.right)},${Math.round(r.bottom)})`); break; } } }
  for (const id of ['pad','prompt']) { const e = document.getElementById(id); if (e && e.offsetParent){ const b = e.getBoundingClientRect(); if (b.bottom > vh+2 || b.right > vw+2) out.push(id+' fora'); } }
  return out.join('; ');
};
const browser = await chromium.launch(launch);
for (const [name, opt] of Object.entries(devs)) {
  const ctx = await browser.newContext(opt); const page = await ctx.newPage();
  page.on('pageerror', e => errs.push(name+': '+e.message));
  page.on('console', m => { if (m.type()==='error') errs.push(name+' console: '+m.text()); });
  await page.goto(file); await page.waitForTimeout(400);
  await page.evaluate(() => { const P = __trilha.P(); P.prof = true; });   // libera tudo
  const shot = async (n) => { if (SHOTS) await page.screenshot({ path:`${OUT}/${name}-${n}.png` }); };
  const clickSel = async s => { await page.locator(s).first().click(); await page.waitForTimeout(90); };
  let fases = 0;
  for (const ano of ANOS) {
    await page.evaluate(([a,d]) => { const P = __trilha.P(); P.ano = a; P.disc = d; __trilha.home(); }, [ano, DISC]);
    await shot(`a${ano}-00-home`);
    const units = await page.evaluate(([a,d]) => __trilha.MODULES.filter(m=>(m.ano||1)===a && (m.disc||'mat')===d).flatMap(m=>m.units), [ano, DISC]);
    for (const uid of units) {
      if (SO && !SO.includes(uid)) continue;
      const nph = await page.evaluate(id => __trilha.UNITS.find(u=>u.id===id).phases.length, uid);
      for (let pi=0; pi<nph; pi++) {
        await page.evaluate(([u,i]) => __trilha.startPhase(u,i), [uid, pi]); await page.waitForTimeout(250);
        let s=0;
        while (await page.locator('[data-act="nextstep"]').count()) { if (LAYOUT) { const c = await page.evaluate(CORTE); if (c) cortes.push(`${name} ${uid}${pi} intro${s}: ${c}`); } if (s<4) await shot(`a${ano}-${uid}${pi}-intro${s}`); await page.waitForTimeout(uid==='cmp'?2600:PASSO); await clickSel('[data-act="nextstep"]'); s++; }
        let n=0, wrongDone=false;
        while (!(await page.locator('.end').count()) && n<80) {
          n++;
          const st = await page.evaluate(() => { const L=__trilha.L; return L && {kind:L.ph.kind, pair:L.ph.pair, state:L.state, cur:L.cur}; });
          if (!st) break;
          if (st.state==='feedback') { if (n<4) await shot(`a${ano}-${uid}${pi}-fb${n}`); await clickSel('[data-act="continue"]'); continue; }
          const q = st.cur;
          if (n===1) await shot(`a${ano}-${uid}${pi}-q`);
          if (LAYOUT) { const c = await page.evaluate(CORTE); if (c) { cortes.push(`${name} ${uid}${pi} q${n}: ${c}`); await page.screenshot({ path:`${OUT}/corte-${name}-${uid}${pi}-${n}.png` }); } }
          if (st.kind==='G') {
            const errar = pi===3 && !wrongDone;
            if (q.t==='conta') {
              let ans = String(q.ans);
              if (errar) { ans = ans.split('').map((c,i)=> i===ans.length-1 ? (c===','?',':String((+c+1)%10)) : c).join(''); wrongDone=true; }
              if (!/^\d+(,\d+)?$/.test(ans)) { errs.push(`${name} ${uid}${pi}: resposta inválida ${ans}`); break; }
              for (const d of ans) await clickSel(`[data-k="${d}"]`);
            } else {
              const ok = await page.evaluate(([ans, errar]) => {
                const els = [...document.querySelectorAll('#scene [data-v]')];
                const el = errar ? els.find(x=>x.dataset.v!==String(ans)) : els.find(x=>x.dataset.v===String(ans));
                if (!el) return false; el.click(); return true; }, [q.ans, errar]);
              if (!ok) { errs.push(`${name} ${uid}${pi}: sem opção para a resposta ${q.ans}`); break; }
              if (errar) wrongDone = true;
            }
          } else if (st.kind==='cmp') {
            if (st.pair==='guiado') { const m = Math.min(q.a,q.b); for (let i=0;i<m;i++){ await clickSel(`.fruit[data-side="a"][data-i="${i}"]`); await clickSel(`.fruit[data-side="b"][data-i="${i}"]`); } }
            let right = q.a===q.b?'eq':((q.ask==='mais')===(q.a>q.b)?'a':'b');
            if (pi===2 && !wrongDone) { right = right==='eq'?'a':'eq'; wrongDone=true; }
            await clickSel(`[data-who="${right}"]`);
          } else if (st.kind==='dzMonta') {
            for (let i=0;i<Math.floor(q.n/10);i++) await clickSel('[data-b="bar"]');
            for (let i=0;i<q.n%10;i++) await clickSel('[data-b="cube"]');
          } else if (st.kind==='rtUse') {
            let v = q.t; if (!wrongDone) { v = q.t===q.S+1 ? q.t+1 : q.t-1; wrongDone=true; }
            await clickSel(`.tk[data-v="${v}"]`);
          } else if (st.kind==='grp') {
            for (let i=0;i<q.items.length;i++){
              const it = q.items[i], v = q.por==='tam' ? it.tam : it[q.por];
              await clickSel(`#mesa .pc[data-i="${i}"]`);
              if (pi===3 && !wrongDone){ const w = q.vals.find(x=>x!==v); await clickSel(`.bin[data-cat="${w}"]`); wrongDone=true; }
              await clickSel(`.bin[data-cat="${v}"]`);
            }
          } else if (st.kind==='odd') {
            let v = q.odd; if (!wrongDone){ v = (q.odd+1)%4; wrongDone=true; }
            await clickSel(`.odds .pc[data-v="${v}"]`);
          } else if (st.kind==='seq') {
            let v = String(q.ans);
            if (pi===2 && !wrongDone){ v = q.tipo==='num' ? String(q.opts.find(x=>x!==q.ans)) : q.opts.find(o=>o.l!==q.ans).l; wrongDone=true; }
            await clickSel(`.opts [data-v="${v}"]`);
          } else if (st.kind==='mm') {
            let v = q.ask==='maior' ? Math.max(...q.nums) : Math.min(...q.nums);
            if (pi===2 && !wrongDone) { v = q.nums.find(x=>x!==v); wrongDone=true; }
            await clickSel(`.ncard[data-v="${v}"]`);
          } else {
            let ans = String(q.ans);
            if (pi===3 && !wrongDone) { ans = String((q.ans%9)+1).slice(0,ans.length).padStart(ans.length,'1'); if(+ans===q.ans) ans=String(q.ans===1?2:1).padStart(String(q.ans).length,'1'); wrongDone=true; }
            for (const d of ans) await clickSel(`[data-k="${d}"]`);
          }
          await page.waitForTimeout(120);
        }
        if (await page.locator('.end').count()) { fases++; if (pi===nph-1) await shot(`a${ano}-${uid}${pi}-end`); }
        else errs.push(`${name} ${uid}${pi} não terminou`);
      }
    }
    await page.evaluate(() => __trilha.home()); await shot(`a${ano}-99-home`);
  }
  console.log(name, 'fases jogadas', fases);
  await ctx.close();
}
await browser.close();
if (LAYOUT) { fs.writeFileSync(path.join(OUT,'cortes.txt'), cortes.join('\n')); console.log('cortes:', cortes.length); }
console.log('errors:', errs.length ? errs : 'none');

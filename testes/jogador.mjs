import { chromium } from 'playwright';
import { fileURLToPath, pathToFileURL } from 'node:url';
import path from 'node:path';
const here = path.dirname(fileURLToPath(import.meta.url));
const file = pathToFileURL(path.join(here, '..', 'index.html')).href;
const OUT = process.env.PRINTS || path.join(here, 'prints');
import fs from 'node:fs'; fs.mkdirSync(OUT, { recursive: true });
const devs = { pc:{viewport:{width:1920,height:1080}}, cel:{viewport:{width:390,height:844},isMobile:true,hasTouch:true,deviceScaleFactor:2} };
const errs = [];
const browser = await chromium.launch({ args:['--no-sandbox'] });
for (const [name, opt] of Object.entries(devs)) {
  const ctx = await browser.newContext(opt); const page = await ctx.newPage();
  page.on('pageerror', e => errs.push(name+': '+e.message));
  page.on('console', m => { if (m.type()==='error') errs.push(name+' console: '+m.text()); });
  await page.goto(file); await page.waitForTimeout(400);
  const shot = async (n) => page.screenshot({ path:`${OUT}/${name}-${n}.png` });
  await shot('00-home');
  const clickSel = async s => { await page.locator(s).first().click(); await page.waitForTimeout(120); };
  for (const [uid, nph] of [['cnt',5],['cmp',5],['dz',5],['rt',5],['mm',5],['grp',5],['seq',5],['som',5],['sub',5],['dez',5]]) {
    for (let pi=0; pi<nph; pi++) {
      await clickSel(`[data-go="${uid}:${pi}"]`); await page.waitForTimeout(300);
      // intro steps
      let s=0;
      while (await page.locator('[data-act="nextstep"]').count()) { if (s<4) await shot(`${uid}${pi}-intro${s}`); await page.waitForTimeout(uid==='cmp'?2600:1500); await clickSel('[data-act="nextstep"]'); s++; }
      let n=0, wrongDone=false;
      while (!(await page.locator('.end').count()) && n<60) {
        n++;
        const st = await page.evaluate(() => { const L=__trilha.L; return L && {kind:L.ph.kind, pair:L.ph.pair, state:L.state, cur:L.cur}; });
        if (!st) break;
        if (st.state==='feedback') { if (n<4) await shot(`${uid}${pi}-fb${n}`); await clickSel('[data-act="continue"]'); continue; }
        const q = st.cur;
        if (st.kind==='cmp') {
          if (st.pair==='guiado') {
            const m = Math.min(q.a,q.b);
            if (n===1) await shot(`${uid}${pi}-q-start`);
            for (let i=0;i<m;i++){ await clickSel(`.fruit[data-side="a"][data-i="${i}"]`); await clickSel(`.fruit[data-side="b"][data-i="${i}"]`); }
          }
          if (n===1) await shot(`${uid}${pi}-q`);
          let right = q.a===q.b?'eq':((q.ask==='mais')===(q.a>q.b)?'a':'b');
          if (pi===2 && !wrongDone) { right = right==='eq'?'a':'eq'; wrongDone=true; }
          await clickSel(`[data-who="${right}"]`);
        } else if (st.kind==='dzMonta') {
          if (n===1) await shot(`${uid}${pi}-q`);
          for (let i=0;i<Math.floor(q.n/10);i++) await clickSel('[data-b="bar"]');
          for (let i=0;i<q.n%10;i++) await clickSel('[data-b="cube"]');
        } else if (st.kind==='rtUse') {
          if (n===1) await shot(`${uid}${pi}-q`);
          let v = q.t; if (!wrongDone) { v = q.t===q.S+1 ? q.t+1 : q.t-1; wrongDone=true; }
          await clickSel(`.tk[data-v="${v}"]`);
        } else if (st.kind==='grp') {
          if (n===1) await shot(`${uid}${pi}-q`);
          for (let i=0;i<q.items.length;i++){
            const it = q.items[i], v = q.por==='tam' ? it.tam : it[q.por];
            await clickSel(`#mesa .pc[data-i="${i}"]`);
            if (pi===3 && !wrongDone){ const w = q.vals.find(x=>x!==v); await clickSel(`.bin[data-cat="${w}"]`); if (n===1) await shot(`${uid}${pi}-errou`); wrongDone=true; }
            await clickSel(`.bin[data-cat="${v}"]`);
          }
        } else if (st.kind==='odd') {
          if (n===1) await shot(`${uid}${pi}-q`);
          let v = q.odd; if (!wrongDone){ v = (q.odd+1)%4; wrongDone=true; }
          await clickSel(`.odds .pc[data-v="${v}"]`);
        } else if (st.kind==='seq') {
          if (n===1) await shot(`${uid}${pi}-q`);
          let v = String(q.ans);
          if (pi===2 && !wrongDone){ v = q.tipo==='num' ? String(q.opts.find(x=>x!==q.ans)) : q.opts.find(o=>o.l!==q.ans).l; wrongDone=true; }
          await clickSel(`.opts [data-v="${v}"]`);
        } else if (st.kind==='mm') {
          if (n===1) await shot(`${uid}${pi}-q`);
          let v = q.ask==='maior' ? Math.max(...q.nums) : Math.min(...q.nums);
          if (pi===2 && !wrongDone) { v = q.nums.find(x=>x!==v); wrongDone=true; }
          await clickSel(`.ncard[data-v="${v}"]`);
        } else {
          if (n===1) await shot(`${uid}${pi}-q`);
          let ans = String(q.ans);
          if (pi===3 && !wrongDone) { ans = String((q.ans%9)+1).slice(0,ans.length).padStart(ans.length,'1'); if(+ans===q.ans) ans=String(q.ans===1?2:1).padStart(String(q.ans).length,'1'); wrongDone=true; }
          for (const d of ans) await clickSel(`[data-k="${d}"]`);
        }
        await page.waitForTimeout(150);
      }
      await shot(`${uid}${pi}-end`);
      if (!(await page.locator('.end').count())) errs.push(`${name} ${uid}${pi} did not finish`);
      await clickSel('[data-act="home"]');
    }
  }
  await shot('99-home-done');
  const p = await page.evaluate(()=>__trilha.P());
  console.log(name, 'done phases', Object.keys(p.done).length, 'xp', p.xp);
  await ctx.close();
}
await browser.close();
console.log('errors:', errs.length ? errs : 'none');

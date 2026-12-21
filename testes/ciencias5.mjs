import fs from 'node:fs';
import vm from 'node:vm';
import assert from 'node:assert/strict';
const root=new URL('../',import.meta.url),specs=[],mods=[];
let seed=20261221;
const random=()=>{seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed/4294967296;};
const ctx=vm.createContext({window:{TRILHA_CONTEUDO:[]}});
const api={U:s=>{specs.push(s);return {id:s.id};},MOD:(ano,n,units,disc)=>mods.push({ano,n,units,disc}),
  pick:a=>a[Math.floor(random()*a.length)],rnd:(a,b)=>a+Math.floor(random()*(b-a+1)),
  shuffle:a=>{const b=[...a];for(let i=b.length-1;i>0;i--){const j=Math.floor(random()*(i+1));[b[i],b[j]]=[b[j],b[i]];}return b;},mascot:()=>'<svg></svg>'};
for(const name of ['desenhos','figuras','comum','cie5'])vm.runInContext(fs.readFileSync(new URL(`conteudo/${name}.js`,root),'utf8'),ctx);
for(const fn of ctx.window.TRILHA_CONTEUDO)fn(api);
const ids='pro5c cnd5c ima5c fla5c agu5c veg5c eco5c cur5c rrr5c sep5c sol5c ele5c org5c sis5c cir5c car5c dis5c med5c fum5c soc5c ner5c ado5c rep5c psn5c cst5c rot5c fas5c ins5c atm5c pre5c est5c bus5c dan5c cpa5c cad5c pla5c'.split(' ');
assert.deepEqual(specs.map(s=>s.id),ids,'IDs e ordem do plano');assert.equal(mods.length,9);
for(let i=0;i<9;i++){const m=mods[i];assert.equal(m.ano,5);assert.equal(m.disc,'cie');assert.ok(m.n.startsWith(`Módulo ${i+1} · `));assert.equal(m.units.length,4);assert.deepEqual(Array.from(m.units,u=>u.id),ids.slice(i*4,i*4+4));}
let n=0;
for(const u of specs){
  assert.ok(u.intro.length>=2&&u.intro.length<=4,u.id);
  for(const s of u.intro){assert.equal(s.p,s.s,`${u.id} introdução`);assert.ok(!/undefined|NaN/.test(s.html),u.id);}
  for(let l=1;l<=4;l++)for(let i=0;i<200;i++){
    const q=u.gen(l);n++;assert.equal(q.p,q.s,`${u.id} fala`);assert.ok(q.dica&&q.ok,u.id);assert.ok(!/undefined|NaN/.test(JSON.stringify(q)),u.id);
    if(q.t==='conta'){assert.ok(Number.isInteger(q.ans)&&q.ans>=0,u.id);assert.ok(q.eq.includes('{?}'));continue;}
    assert.equal(q.t,'opc');
    if(q.opts){assert.ok(q.opts.length>=2&&q.opts.length<=5,u.id);assert.equal(q.opts.filter(o=>String(o.v)===String(q.ans)).length,1,u.id);assert.equal(new Set(q.opts.map(o=>o.v)).size,q.opts.length);}
    else assert.ok(q.pic?.includes('<button')&&q.pic.includes(`data-v="${q.ans}"`),u.id);
  }
}
for(const fig of ['cicloAgua','corpo','circuito']){const h=api.D[fig]();assert.ok(h.includes('<button data-v=')||h.includes('<button class="gopt" data-v='),fig);assert.ok(!/<svg[^>]*data-v=/.test(h),fig);}
console.log(`Ciências 5º ano: ${mods.length} módulos, ${specs.length} unidades, ${mods.length*20} fases; ${n} questões conferidas.`);

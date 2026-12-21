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
for(const name of ['desenhos','figuras','comum','cie3','cie4'])vm.runInContext(fs.readFileSync(new URL(`conteudo/${name}.js`,root),'utf8'),ctx);
for(const fn of ctx.window.TRILHA_CONTEUDO)fn(api);
const ids={
  3:'vib3c alt3c fon3c ouv3c tra3c esp3c vis3c som3c ani3c inv3c aqt3c utn3c cic3c des3c equ3c car3c par3c rep3c fot3c uso3c for3c ceu3c lua3c ori3c tso3c uss3c rec3c hum3c crp3c res3c dig3c ali3c hig3c ver3c san3c agf3c'.split(' '),
  4:'mis4c aqr4c rev4c est4c cic4c mud4c atm4c ven4c cad4c pcd4c dec4c nut4c mic4c mdo4c pre4c con4c ndu4c pec4c cpt4c uti4c dig4c cir4c res4c uri4c fun4c vit4c org4c sau4c gno4c bus4c lua4c cal4c sol4c slz4c cmb4c ene4c'.split(' ')
};
assert.deepEqual(specs.map(s=>s.id),[...ids[3],...ids[4]],'IDs e ordem do plano');
assert.equal(mods.length,18);
for(const ano of [3,4])for(let i=0;i<9;i++){
  const m=mods[(ano-3)*9+i];assert.equal(m.ano,ano);assert.equal(m.disc,'cie');
  assert.ok(m.n.startsWith(`Módulo ${i+1} · `));assert.equal(m.units.length,4);
  assert.deepEqual(Array.from(m.units,u=>u.id),ids[ano].slice(i*4,i*4+4));
}
let n=0;
for(const u of specs){
  assert.ok(u.intro.length>=2&&u.intro.length<=4,u.id);
  for(const s of u.intro){assert.equal(s.p,s.s,`${u.id} introdução`);assert.ok(!/undefined|NaN/.test(s.html),u.id);}
  for(let l=1;l<=4;l++)for(let i=0;i<200;i++){
    const q=u.gen(l);n++;assert.equal(q.p,q.s,`${u.id} fala`);
    assert.ok(!/undefined|NaN/.test(JSON.stringify(q)),u.id);assert.ok(q.dica&&q.ok,u.id);
    if(q.t==='conta'){assert.ok(Number.isInteger(q.ans));continue;}
    assert.equal(q.t,'opc');
    if(q.opts){assert.ok(q.opts.length>=2&&q.opts.length<=5,u.id);assert.equal(q.opts.filter(o=>String(o.v)===String(q.ans)).length,1,u.id);assert.equal(new Set(q.opts.map(o=>o.v)).size,q.opts.length);}
    else {assert.ok(q.pic?.includes('<button')&&q.pic.includes(`data-v="${q.ans}"`),u.id);}
  }
}
console.log(`Ciências 3º e 4º anos: ${mods.length} módulos, ${specs.length} unidades, ${mods.length*20} fases; ${n} questões conferidas.`);

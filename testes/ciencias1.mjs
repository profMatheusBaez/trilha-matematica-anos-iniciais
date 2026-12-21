// Contrato curricular e acessibilidade sem som, além do fuzz geral do motor.
// Executar: node testes/portugues.mjs (não precisa de navegador).
import fs from 'node:fs';
import vm from 'node:vm';
import assert from 'node:assert/strict';
const root = new URL('../',import.meta.url);
const specs=[], mods=[];
let seed=20261220;
const random=()=>{seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed/4294967296;};
const ctx=vm.createContext({window:{TRILHA_CONTEUDO:[]}});
const api={U:s=>{specs.push(s);return s;},MOD:(ano,n,units,disc)=>mods.push({ano,n,units,disc}),
  pick:a=>a[Math.floor(random()*a.length)],rnd:(a,b)=>a+Math.floor(random()*(b-a+1)),
  shuffle:a=>{const b=[...a];for(let i=b.length-1;i>0;i--){const j=Math.floor(random()*(i+1));[b[i],b[j]]=[b[j],b[i]];}return b;},mascot:()=>'<svg></svg>'};
for(const name of ['desenhos','figuras','comum','cie1']) vm.runInContext(fs.readFileSync(new URL(`conteudo/${name}.js`,root),'utf8'),ctx);
for(const fn of ctx.window.TRILHA_CONTEUDO) fn(api);
const ids='viv1c nat1c pla1c ond1c cob1c nas1c dom1c uti1c cor1c sen1c qua1c dif1c hig1c mao1c den1c sau1c fru1c sad1c veg1c lav1c mat1c pro1c lix1c reu1c agu1c eco1c sol1c ar1c dno1c per1c rot1c ceu1c sem1c mes1c est1c ont1c'.split(' ');
assert.deepEqual(specs.map(s=>s.id),ids,'IDs/ordem do plano');
assert.equal(mods.length,9);
for(const [i,m] of mods.entries()){
  assert.equal(m.ano,1);assert.equal(m.disc,'cie');assert.equal(m.units.length,4);
  assert.ok(m.n.startsWith(`Módulo ${i+1} · `));
  assert.deepEqual(Array.from(m.units,u=>u.id),ids.slice(i*4,i*4+4));
}
assert.ok(api.D.figNomes.length>=80);
for(const nome of api.D.figNomes){const html=api.D.fig(nome);assert.ok(html.includes('<svg'));assert.ok(!/undefined|NaN/.test(html),nome);}
assert.throws(()=>api.D.fig('figura inexistente'),/Figura ausente/);
let n=0;
for(const u of specs){
  assert.ok(u.intro.length>=2&&u.intro.length<=4,u.id);
  for(const s of u.intro){assert.equal(s.p,s.s,`${u.id}: introdução sem som`);assert.ok(!/undefined|NaN/.test(s.html));}
  for(let l=1;l<=4;l++)for(let i=0;i<200;i++){
    const q=u.gen(l);n++;
    assert.equal(q.p,q.s,`${u.id}: fala sem texto`);
    assert.ok(!/undefined|NaN/.test(JSON.stringify(q)),u.id);
    assert.ok(q.dica&&q.ok,`${u.id}: feedback/ajuda`);
    if(q.t==='conta') {assert.ok(Number.isInteger(q.ans)&&q.ans>=0);assert.ok(q.eq.includes('{?}'));}
    else {
      assert.equal(q.t,'opc');
      if(q.opts){assert.ok(q.opts.length>=2&&q.opts.length<=5);assert.equal(q.opts.filter(o=>String(o.v)===String(q.ans)).length,1);assert.equal(new Set(q.opts.map(o=>o.v)).size,q.opts.length);for(const o of q.opts){assert.ok(o.h);assert.ok(!/<svg[^>]*data-v=/.test(o.h));}}
      else {assert.ok(q.pic?.includes('<button')&&q.pic.includes('data-v'),u.id);assert.ok(q.pic.includes(`data-v=\"${q.ans}\"`),u.id);}
    }
  }
}
console.log(`Ciências 1º ano: 9 módulos, 36 unidades, 180 fases; ${api.D.figNomes.length} figuras; ${n} questões e introduções conferidas.`);

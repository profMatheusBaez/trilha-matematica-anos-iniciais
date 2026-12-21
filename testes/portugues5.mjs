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
for(const name of ['desenhos','figuras','por5']) vm.runInContext(fs.readFileSync(new URL(`conteudo/${name}.js`,root),'utf8'),ctx);
for(const fn of ctx.window.TRILHA_CONTEUDO) fn(api);
const ids='dit5p hia5p dig5p gue5p ton5p ace5p art5p ha5p pon5p sin5p hom5p gjh5p tip5p col5p xch5p sx5p gen5p num5p gra5p sc5p adj5p pat5p gad5p nml5p pes5p pos5p dem5p sob5p mod5p reg5p irr5p ger5p suj5p adv5p prp5p pqe5p'.split(' ');
assert.deepEqual(specs.map(s=>s.id),ids,'IDs/ordem do plano');
assert.equal(mods.length,9);
for(const [i,m] of mods.entries()){
  assert.equal(m.ano,5);assert.equal(m.disc,'por');assert.equal(m.units.length,4);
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
      assert.equal(q.t,'opc');assert.ok(q.opts.length>=2&&q.opts.length<=5);
      assert.equal(q.opts.filter(o=>String(o.v)===String(q.ans)).length,1);
      assert.equal(new Set(q.opts.map(o=>o.v)).size,q.opts.length);
      for(const o of q.opts){assert.ok(o.h);assert.ok(!/<svg[^>]*data-v=/.test(o.h));}
    }
  }
}
console.log(`Português 5º ano: 9 módulos, 36 unidades, 180 fases; ${api.D.figNomes.length} figuras; ${n} questões e introduções conferidas.`);

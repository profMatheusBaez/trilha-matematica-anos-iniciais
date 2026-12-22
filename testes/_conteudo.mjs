// Carrega o conteúdo sem navegador e confere o que vale para qualquer unidade de Português e Ciências.
import fs from 'node:fs';
import vm from 'node:vm';
import assert from 'node:assert/strict';
const root = new URL('../',import.meta.url);
export function carregar(arquivos, semente=20261220) {
  const specs=[], mods=[]; let seed=semente;
  const random=()=>{seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed/4294967296;};
  const ctx=vm.createContext({window:{TRILHA_CONTEUDO:[]},console}); vm.runInContext('Math',ctx).random=random;
  const api={U:s=>{specs.push(s);return s;},MOD:(ano,n,units,disc)=>mods.push({ano,n,units,disc}),
    pick:a=>a[Math.floor(random()*a.length)],rnd:(a,b)=>a+Math.floor(random()*(b-a+1)),
    shuffle:a=>{const b=[...a];for(let i=b.length-1;i>0;i--){const j=Math.floor(random()*(i+1));[b[i],b[j]]=[b[j],b[i]];}return b;},mascot:()=>'<svg></svg>'};
  for (const nome of ['desenhos','tracos','figuras','materiais','cenas','ciencias','epocas','mapas','lugares','comum','letras','hg-comum',...arquivos]) vm.runInContext(fs.readFileSync(new URL(`conteudo/${nome}.js`,root),'utf8'),ctx,{filename:nome+'.js'});
  for (const fn of ctx.window.TRILHA_CONTEUDO) fn(api);
  return {api,specs,mods};
}
const visivel = h => String(h).replace(/<svg[\s\S]*?<\/svg>/g,'').replace(/<[^>]+>/g,' ');
const palavras = t => t.toLowerCase().match(/[\p{L}\d]+/gu)||[];
export function conferir({api,specs,mods}, disc, anos, ids, rodadas=200) {
  assert.deepEqual(specs.map(s=>s.id),anos.flatMap(a=>ids[a]),'IDs e ordem do plano');
  assert.equal(mods.length,9*anos.length);
  anos.forEach((ano,k)=>{ for(let i=0;i<9;i++){ const m=mods[k*9+i]; assert.equal(m.ano,ano); assert.equal(m.disc,disc);
    assert.ok(m.n.startsWith(`Módulo ${i+1} · `)); assert.deepEqual(Array.from(m.units,u=>u.id||u),ids[ano].slice(i*4,i*4+4)); } });
  let n=0; const poucos=[];
  for (const u of specs) {
    assert.ok(u.intro.length>=2&&u.intro.length<=4,`${u.id}: ${u.intro.length} telas no Conheça`);
    for (const s of u.intro) { assert.ok(s.p&&s.s,`${u.id}: Conheça sem texto`); assert.ok(s.html&&!/undefined|NaN/.test(s.html+s.p+s.s),u.id); }
    for (let l=1;l<=4;l++) { const vistos=new Set();
      for (let i=0;i<rodadas;i++) {
        const q=u.gen(l), onde=`${u.id} N${l}: ${q.p}`; n++; vistos.add(q.p+'|'+q.ans+'|'+(q.pic||'').length);
        const tela=(q.p+' '+visivel(q.pic||'')+' '+(q.opts||[]).map(o=>visivel(o.h)).join(' ')).toLowerCase();
        assert.ok(q.s.startsWith(q.p)&&palavras(q.s).every(w=>palavras(tela).includes(w)),`${onde}: a fala diz algo que não está na tela`);
        assert.ok(!/undefined|NaN|\{\w*\}/.test(JSON.stringify({...q,eq:''})),onde);
        assert.ok(q.ok&&q.dica,`${onde}: falta explicação`);
        assert.ok(/^[«“"'(\p{Lu}\d_—–]/u.test(q.p),`${onde}: começa com minúscula`); assert.ok(/[.!?:…”»"]$/.test(q.p.trim()),`${onde}: falta pontuação`);
        assert.ok(!/ {2}|(?<!\.)\.\.(?!\.)|\?\.|\.\?| [,.;?!]/.test(q.p+q.ok+q.dica),`${onde}: pontuação | ${q.ok} | ${q.dica}`);
        assert.ok(q.p.length<=190,`${onde}: enunciado longo (${q.p.length})`);
        assert.ok(/<svg|<img|class="calend"/.test((q.pic||'')+(q.opts||[]).map(o=>o.h).join('')),`${onde}: sem desenho`);
        if (q.t==='conta') { assert.ok(Number.isInteger(q.ans)&&q.ans>=0,onde); assert.ok(q.eq.includes('{?}'),onde); continue; }
        assert.equal(q.t,'opc',onde);
        if (q.opts) { assert.ok(q.opts.length>=2&&q.opts.length<=(q.cls==='palavras'?9:5),`${onde}: ${q.opts.length} opções`);
          assert.equal(q.opts.filter(o=>String(o.v)===String(q.ans)).length,1,`${onde}: resposta ${q.ans}`);
          assert.equal(new Set(q.opts.map(o=>String(o.v))).size,q.opts.length,`${onde}: opções repetidas ${q.opts.map(o=>o.v)}`);
          for (const o of q.opts) { assert.ok(o.h!==undefined||o.v,onde); assert.ok(!/<svg[^>]*data-v=/.test(o.h),onde); assert.ok(!/["<>]/.test(String(o.v)),`${onde}: valor com aspas`); }
        } else assert.ok(q.pic?.includes('<button')&&q.pic.includes(`data-v="${q.ans}"`),onde);
      }
      if (vistos.size<3) poucos.push(`${u.id} N${l}: ${vistos.size}`);
    }
  }
  assert.deepEqual(poucos,[],'níveis com menos de 3 questões diferentes');
  return n;
}
export {visivel};

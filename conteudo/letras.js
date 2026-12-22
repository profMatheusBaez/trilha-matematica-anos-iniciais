/* Padrões de questão de Português (api.POR). Carregar depois de comum.js.
   Toda questão tem figura, um pedido só e uma resposta. Nas frases: *palavra* = destaque; ___ = espaço vazio.
   A primeira coluna das linhas é a figura (qualquer nome de api.F). Nome de personagem (Bia, Léo, Ana, Davi, Nina, Caio) vira balão de fala.
   Os quatro níveis pedem coisas diferentes: reconhecer com ajuda, usar, avaliar a frase inteira e corrigir ou comparar. */
window.TRILHA_CONTEUDO.push(api => {
  const {pick,shuffle,rnd,D,CIE} = api;
  let U = api.U;
  const cores = CIE.cores, Cap = D.Cap;
  const esc = s => String(s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/"/g,'&quot;');
  const limpa = s => s.replace(/\*/g,'');
  const marca = s => esc(s).replace(/\*([^*]+)\*/g,'<mark>$1</mark>').replace(/___([.,!?…]?)/g,(_,s)=>s?`<span class="nq"><b class="vz"></b>${s}</span>`:'<b class="vz"></b>').replace(/\n/g,'<br>');
  // 'planta' vira 'a planta', mesmo que em Ciências o nome completo seja 'a planta adulta'
  const item = t => { const x=D.item(t); return !t.includes(':')&&x.b.startsWith(t+' ') ? {...x,b:t,n:x.n.replace(x.b,t)} : x; };
  const pessoa = f => !!(f && api.TURMA[f]);
  const cara = q => `<svg class="dsn" viewBox="-27 -30 54 58" role="img" aria-label="${q}">${api.cabeca(q)}</svg>`;
  /* quadro com a figura e o texto, ou personagem com balão */
  const texto = (f,t,tam=120) => pessoa(f)
    ? `<div class="por fala"><div class="cara">${cara(f)}<small>${f}</small></div><div class="cx bal">${marca(t)}</div></div>`
    : `<div class="por">${f?D.cie(f,tam):''}${t?`<div class="cx">${marca(t)}</div>`:''}</div>`;
  const so = (f,tam=150) => `<div class="por">${D.cie(f,tam)}</div>`;
  /* palavra em pedaços: sil(['ca','sa'],0) destaca o primeiro; vazio = índice do espaço */
  const sil = (partes,hi=-1,vazio=-1) => `<div class="sil">${partes.map((s,i)=>`<span class="${i===vazio?'vz2':i===hi?'hi':''}">${i===vazio?'?':esc(s)}</span>`).join('')}</div>`;
  const visual = v => Array.isArray(v) ? (v.length===2&&(!v[0]||v[1].includes(' ')&&!v[1].includes(':')||pessoa(v[0])) ? texto(v[0],v[1]) : D.faixa(v,true,'')) : v.startsWith('<') ? v : texto('',v);
  const intro = regras => regras.map(([p,s,v]) => ({p,s,html:visual(v)}));
  const lido = t => limpa(t).replace(/___/g,'…').replace(/\n/g,' ');
  const q = (p,o,t) => ({t:'opc',p,s:t?`${p} ${lido(t)}`:p,...o});
  const OT = v => ({v,h:esc(v),a:v});
  const OL = (v,f) => ({v,h:`${pessoa(f)?`<i class="op-c">${cara(f)}</i>`:D.cie(f,56)}<span>${marca(v)}</span>`,a:limpa(v)});
  const tres = (c,err,n) => shuffle([c,...shuffle([...new Set(err)].filter(x=>x!==c)).slice(0,n-1)]);
  const cls = l => Math.max(...l.map(x=>String(x).length))>11 ? 'txt cie-txt' : 'txt';
  const sinais = {'.':'ponto final','?':'interrogação','!':'exclamação',',':'vírgula',':':'dois-pontos','—':'travessão','…':'reticências',';':'ponto e vírgula','“ ”':'aspas','( )':'parênteses'};
  const OS = v => sinais[v] ? {v,h:`<b class="sinal">${v}</b><small>${Cap(sinais[v])}</small>`,a:sinais[v]} : OT(v);
  const clsS = l => l.every(v=>sinais[v]) ? 'sinais' : cls(l);
  const junta = (t,c) => /^[.,?!:;…]$/.test(c) ? t.replace(/ ?___/,c) : t.replace('___',c);

  /* Frase com espaço. linhas = [figura, 'Frase com ___.', certa, [erradas], explicação] */
  function lacuna(ano,m,id,title,bncc,regras,linhas,o={}) {
    return U({ano,id,title,bncc,color:cores[m-1],intro:intro(regras),gen(l){
      const [f,t,c,err,por]=pick(linhas), cheia=limpa(junta(t,c)), ok=`${/[.!?…”]$/.test(cheia)?cheia:cheia+'.'} ${por}`;
      if (l<=2) { const ops=tres(c,err,l+1); return q(o.q||'O que completa a frase?',{pic:texto(f,t),opts:ops.map(OS),ans:c,cls:clsS(ops),ok,dica:por,ajuda:l===1?por:''},t); }
      if (l===3) { const ops=tres(c,err,3).map(x=>limpa(junta(t,x)));
        return q(o.q3||'Qual frase está certa?',{pic:so(f,pessoa(f)?130:120),opts:ops.map(OT),ans:cheia,cls:'txt cie-txt frases',ok,dica:por}); }
      const e=pick(err), ops=tres(c,err,3), tx=/^[.,?!:;…]$/.test(e)?t.replace(/ ?___/,` *${e}*`):t.replace('___',`*${e}*`);
      return q(o.q4||'A parte destacada está errada. O que fica certo no lugar dela?',{pic:texto(f,tx),opts:ops.map(OS),ans:c,cls:clsS(ops),ok,dica:por},tx);
    }});
  }
  /* Ortografia. linhas = ['fig:o nome', trecho, [trechos errados], 'Frase com ___.' (opcional)] */
  function grafia(ano,m,id,title,bncc,regras,linhas,o={}) {
    const B=linhas.map(([t,alvo,err,frase])=>{ const x=item(t), i=o.fim?x.b.lastIndexOf(alvo):x.b.indexOf(alvo); if(i<0) throw new Error(`${id}: ${x.b} não tem ${alvo}`);
      const a=x.b.slice(0,i), b=x.b.slice(i+alvo.length); return {...x,alvo,err,a,z:b,frase:frase||`${pick(['Bia','Léo','Ana','Davi','Nina','Caio'])} desenhou ${x.n.replace(x.b,'___')}.`,erros:err.map(e=>a+e+b)}; });
    const dica=w=>`${Cap(w.b)} se escreve com ${w.alvo.toUpperCase()}.`;
    const comp=B.map(w=>({w,fora:B.filter(y=>!y.b.includes(w.alvo)&&y.alvo!==w.alvo)})).filter(x=>x.fora.length>=2);
    return U({ano,id,title,bncc,color:cores[m-1],intro:intro(regras),gen(l){
      const w=pick(B), ok=dica(w);
      if (l===1||(l===2&&(!comp.length||rnd(0,2)===0))) { const ops=tres(w.alvo,w.err,l+1);
        return q('Complete o nome da figura.',{pic:D.cie(w.f,140)+sil([w.a,'?',w.z].filter(Boolean),-1,w.a?1:0),opts:ops.map(OT),ans:w.alvo,cls:'txt curto',ok,dica:ok,ajuda:l===1?`Escrevemos ${w.b}.`:''}); }
      if (l===2) { const {w:y,fora}=pick(comp), ops=shuffle([y,...shuffle(fora).slice(0,2)]);
        return q(`Qual destas figuras tem o nome escrito com ${y.alvo.toUpperCase()}?`,{opts:ops.map(z=>({v:z.b,h:D.cie(z.f,150),a:z.b})),ans:y.b,cls:'figs',ok:dica(y),dica:`Os nomes são: ${ops.map(z=>z.b).join(', ')}.`}); }
      if (l===3) return q('Qual é a escrita certa do nome da figura?',{pic:D.cie(w.f,150),opts:tres(w.b,w.erros,3).map(OT),ans:w.b,cls:cls([w.b]),ok,dica:ok});
      if (o.semErro||rnd(0,1)) return q('Qual palavra completa a frase?',{pic:texto(w.f,w.frase),opts:tres(w.b,w.erros,3).map(OT),ans:w.b,cls:cls([w.b]),ok:`${w.frase.replace('___',w.b)} ${ok}`,dica:ok},w.frase);
      const e=pick(w.erros.filter(x=>!B.some(y=>y.b===x))), certas=shuffle(B.filter(y=>y.b!==w.b)).slice(0,3), ops=shuffle([{b:e,f:w.f},...certas]);
      return q('Só uma palavra está escrita errado. Qual?',{opts:ops.map(z=>({v:z.b,h:`${D.cie(z.f,130)}<small>${z.b}</small>`,a:z.b})),ans:e,cls:'figs q4',ok:`O certo é ${w.b}. ${ok}`,dica:`Observe o nome desta figura: ${w.b}.`});
    }});
  }
  /* Par de palavras (feminino, plural, coletivo, sinônimo...). linhas = [figura, base, resposta, [erradas], 'Frase com ___.', pergunta própria?, figura da frase?]
     t = {q:'Qual é o feminino de {}?', inv:'... é o feminino de qual palavra?', ok:'O feminino de {a} é {b}.'} */
  function forma(ano,m,id,title,bncc,regras,t,linhas) {
    const exemplo=b=>{ const x=pick(linhas.filter(y=>y[2]!==b)); return `Veja outro: ${por(x[1],x[2]).replace(/^\p{Lu}(?=\p{Ll}* )/u,c=>c.toLowerCase())}`; };
    const por=(a,b)=>Cap(t.ok.replaceAll('{a}',a).replaceAll('{b}',b));
    return U({ano,id,title,bncc,color:cores[m-1],intro:intro(regras),gen(l){
      const [f,a,b,err,frase,q1,ff]=pick(linhas), ok=por(a,b);
      if (l<=2||(l===3&&t.direto)) { const ops=tres(b,err,Math.min(3,l+1)); return q((q1||t.q).replaceAll('{}',a),{pic:so(f),opts:ops.map(OT),ans:b,cls:cls(ops),ok,dica:ok,ajuda:l===1?(t.dica||exemplo(b)):''}); }
      if (l===3&&t.inv) { const ops=tres(a,linhas.filter(x=>x[2]!==b&&!(x[3]||[]).includes('#'+a)).map(x=>x[1]),3); return q(Cap(t.inv.replaceAll('{}',b)),{pic:so(f),opts:ops.map(OT),ans:a,cls:cls(ops),ok,dica:ok}); }
      const ops=tres(b,err.concat(t.base===false?[]:[a]),l===3?3:4).slice(0,4); if(!ops.includes(b)) ops[0]=b;
      return q(ops.some(x=>x.includes(' '))?'O que completa a frase?':'Qual palavra completa a frase?',{pic:texto(ff||f,frase),opts:ops.map(OT),ans:b,cls:cls(ops),ok:`${limpa(frase.replace('___',b))} ${ok}`,dica:ok},frase);
    }});
  }
  /* Classificar palavras ou frases. grupos = {nome:'explicação'}; linhas = [figura, 'texto com *destaque*', grupo]
     t = {q:'Que tipo de frase é esta?', g:'Qual frase é {}?', n:'Só uma não é {}. Qual?'}; o.pal = mostrar figura grande com a palavra embaixo */
  function classes(ano,m,id,title,bncc,grupos,linhas,t,o={}) {
    const gs=Object.keys(grupos), B=linhas.map(([f,x,g,nota])=>{ if(!grupos[g]) throw new Error(`${id}: grupo ${g}`); return {f,x,g,nota:nota?(o.nota||'{}').replace('{}',nota)+' ':''}; });
    const exp=g=>`${Cap(g)}: ${grupos[g]}.`;
    const op=y=>o.pal?{v:limpa(y.x),h:`${D.cie(y.f,130)}<small>${marca(y.x)}</small>`,a:limpa(y.x)}:{...OL(y.x,y.f),v:limpa(y.x)};
    const telas=gs.slice(0,4).map(g=>{ const e=B.filter(y=>y.g===g); return {p:Cap(g),s:`${Cap(grupos[g])}.`,html:o.pal?D.faixa(e.slice(0,3).map(y=>`${y.f}:${limpa(y.x)}`),true,''):`<div class="pilha">${e.slice(0,2).map(y=>texto(y.f,y.x,90)).join('')}</div>`}; });
    return U({ano,id,title,bncc,color:cores[m-1],intro:o.intro?intro(o.intro).concat(telas).slice(0,4):telas,gen(l){
      const y=pick(B), n=ops=>o.pal?'figs'+(ops.length>3?' q4':''):'txt cie-txt lin';
      if (l<=2) { const ops=tres(y.g,gs,l===1?2:4); return q(t.q.replaceAll('{}',t.q.startsWith('“{}')?Cap(limpa(y.x)):limpa(y.x)),{pic:texto(y.f,y.x),opts:ops.map(v=>({v,h:Cap(v),a:v})),ans:y.g,cls:cls(ops),ok:y.nota+exp(y.g),dica:exp(y.g),ajuda:l===1?exp(y.g):''},t.q.includes('{}')?'':y.x); }
      const gv=gs.filter(g=>l===3||B.filter(z=>z.g===g).length>=3), g=pick(gv), meus=shuffle(B.filter(z=>z.g===g)), fora=shuffle(B.filter(z=>z.g!==g));
      const c=l===3?meus[0]:fora[0], ops=shuffle(l===3?[c,...fora.slice(0,2)]:[c,...meus.slice(0,o.pal?3:2)]);
      return q(Cap((l===3?t.g:t.n).replaceAll('{}',g)),{opts:ops.map(op),ans:limpa(c.x),cls:n(ops),ok:c.nota+exp(c.g),dica:exp(g)});
    }});
  }
  /* Tocar na palavra da frase. linhas = [figura, 'O gato *curioso* dormiu.'] ; t = {alvo:'adjetivo', art:'o adjetivo', exp:'...', fora:[palavras que não são]} */
  function toca(ano,m,id,title,bncc,regras,t,linhas) {
    const B=linhas.map(([f,x])=>{ const ps=x.match(/\*[^*]+\*|[^\s]+/g).map(w=>({hi:w.startsWith('*'),w:limpa(w).replace(/[.,!?]$/,'')})), c=ps.findIndex(p=>p.hi); return {f,x,ps:ps.filter(p=>p.w&&p.w!=='—'),c:ps[c].w}; });
    const todas=[...new Set(B.map(b=>b.c.toLowerCase()))];
    return U({ano,id,title,bncc,color:cores[m-1],intro:intro(regras),gen(l){
      const b=pick(B), i=b.ps.findIndex(p=>p.hi), ok=t.ok.replaceAll('{}',b.c.toLowerCase());
      if (l<=2) { const curtas=B.filter(z=>z.ps.length<=4), z=l===1&&curtas.length>=4?pick(curtas):b, k=z.ps.findIndex(p=>p.hi), oz=Cap(t.ok.replaceAll('{}',z.c.toLowerCase()));
        return q(t.p,{pic:so(z.f),opts:z.ps.map((p,j)=>({v:String(j),h:esc(p.w),a:p.w})),ans:String(k),cls:'palavras',ok:oz,dica:t.exp,ajuda:l===1?t.exp:''},z.x); }
      const fora=b.ps.filter((p,j)=>j!==i&&p.w.length>2&&!todas.includes(p.w.toLowerCase())).map(p=>p.w.toLowerCase()).concat(t.fora||[]);
      if (l===3) { const ops=tres(b.c.toLowerCase(),fora,3); return q(`Qual destas palavras é ${t.alvo}?`,{pic:so(b.f),opts:ops.map(OT),ans:b.c.toLowerCase(),cls:cls(ops),ok:Cap(ok),dica:t.exp}); }
      const outras=B.filter(z=>z!==b), certa=limpa(b.x), pares=shuffle(outras).slice(0,2);
      const tx=b.x.replace(/\*[^*]+\*/,'___');
      return q(`Que palavra completa a frase com ${t.um}?`,{pic:texto(b.f,tx),opts:tres(b.c,(t.fora||[]).concat(fora),3).map(OT),ans:b.c,cls:'txt',ok:`${certa} ${Cap(ok)}`,dica:t.exp},tx);
    }});
  }
  /* Ordem alfabética. grupos = listas de itens ('figura:o nome') que começam com a mesma letra; n = quantas letras comparar (1 ou 2) */
  function ordem(ano,m,id,title,bncc,regras,grupos,n=2) {
    const cmp=(a,b)=>a.b.localeCompare(b.b,'pt'), G=grupos.map(g=>g.map(item).sort(cmp)), T=G.flat().sort(cmp);
    const Of=x=>({v:x.b,h:`${D.cie(x.f,150)}<small>${x.b}</small>`,a:x.b});
    const varias=k=>shuffle(G).slice(0,k).map(g=>pick(g));
    const motivo=l=>`Em ordem alfabética: ${[...l].sort(cmp).map(x=>x.b).join(', ')}.`;
    const regra=n>1?'Se a primeira letra é igual, compare a segunda.':'Compare a primeira letra de cada nome.';
    return U({ano,id,title,bncc,color:cores[m-1],intro:intro(regras),gen(l){
      const mesma=n>1&&l>1, base=k=>mesma?shuffle(pick(G.filter(g=>g.length>=k))).slice(0,k):varias(k);
      if (l<=2) { const ops=base(l+1), ult=l===2&&rnd(0,2)===0, c=[...ops].sort(cmp).at(ult?-1:0);
        return q(`Qual palavra vem ${ult?'por último':'primeiro'} na ordem alfabética?`,{opts:ops.map(Of),ans:c.b,cls:'figs',ok:motivo(ops),dica:regra,ajuda:l===1?regra:''}); }
      if (l===3) { let t, fora; do { t=base(3).sort(cmp); fora=shuffle(T.filter(x=>cmp(x,t[0])<0||cmp(x,t[2])>0)).slice(0,2); } while (fora.length<2);
        return q(`No dicionário, qual destas palavras fica entre “${t[0].b}” e “${t[2].b}”?`,{opts:shuffle([t[1],...fora]).map(Of),ans:t[1].b,cls:'figs',ok:motivo(t),dica:regra}); }
      const t=base(3).sort(cmp), j=x=>x.map(y=>y.b).join(', '), certa=j(t);
      return q('Qual lista está em ordem alfabética?',{pic:`<div class="trio">${shuffle(t).map(x=>D.cie(x.f,84)).join('')}</div>`,opts:shuffle([certa,j([t[1],t[0],t[2]]),j([t[2],t[1],t[0]])]).map(OT),ans:certa,cls:'txt cie-txt',ok:motivo(t),dica:regra});
    }});
  }
  /* Junta dois padrões na mesma unidade: niveis diz qual deles faz cada nível (0, 1 ou 'x' = sorteia). */
  function mista(ano,m,id,title,bncc,regras,criar,niveis=[0,0,1,1]) {
    const real=U; U=x=>x; const p=criar(); U=real;
    return U({ano,id,title,bncc,color:cores[m-1],intro:intro(regras),gen:l=>{ const k=niveis[l-1]; return p[k==='x'?rnd(0,p.length-1):k].gen(l); }});
  }
  api.POR = {ordem,mista,lacuna,grafia,forma,classes,toca,texto,so,sil,intro,q,OT,OL,OS,tres,cls,marca,limpa,cara,cores};
});

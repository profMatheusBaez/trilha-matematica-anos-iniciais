/* Padrões de questão de Ciências (e de alguns módulos de Português). Toda questão tem desenho, uma ação e uma resposta.
   Item: 'gato' (usa D.comArt) ou 'figura:o nome que aparece'. {} nos modelos de frase recebe o nome; {em} e {de} contraem (na, do...).
   Os quatro níveis pedem coisas diferentes: reconhecer com ajuda, reconhecer, aplicar ao contrário e decidir entre mais opções. */
window.TRILHA_CONTEUDO.push(api => {
  const {MOD,pick,shuffle,rnd,D} = api;
  // CIE.conto(id, telas): telas do Conheça escritas à mão, usadas no lugar das automáticas
  const contos = {}, U = sp => api.U(contos[sp.id] ? {...sp,intro:contos[sp.id]} : sp);
  const conto = (id,telas) => { contos[id]=telas.map(([p,html,s])=>({p,s,html:Array.isArray(html)?D.faixa(html,true,''):html.startsWith('<')?html:D.faixa([html],true,'')})); };
  const cores = ['#1565c0','#2e7d32','#e65100','#6a1b9a','#c2185b','#00838f','#5d4037','#3949ab','#558b2f'];
  const it = D.item, Cap = D.Cap;
  const txt = (p,html,s=p) => ({p,s,html});
  const card = s => `<div class="eqbig" style="font-size:clamp(22px,3vw,42px)">${s}</div>`;
  const fig = (t,tam=150) => D.cie(it(t).f,tam);
  const Ofig = (t,nome=true) => { const x=it(t); return {v:x.b,h:`${D.cie(x.f,150)}${nome?`<small>${Cap(x.b)}</small>`:''}`,a:x.b}; };
  const Otxt = v => ({v,h:Cap(v),a:v});
  const clsF = n => 'figs'+(n>3?' q4':'');
  const ponto = s => /[.!?]$/.test(s) ? s : s+'.';
  const frase = (m,x) => Cap(m.replaceAll('{em}',D.em(x)).replaceAll('{de}',D.de(x)).replaceAll('{por}',D.em(x).replace(/^n/,'pel')).replaceAll('{}',x));
  const eh = n => /^(os|as) /.test(n) ? 'são' : 'é';
  const nomeFrase = t => { const x=it(t); return x.n===x.b ? ponto(Cap(x.n)) : `${Cap(eh(x.n))} ${x.n}!`; };
  const falso = (certo,todos,n) => shuffle([certo,...shuffle([...new Set(todos)].filter(x=>x!==certo)).slice(0,n-1)]);
  const q = o => ({t:'opc',...o,s:o.p});

  /* V: toque no que é / no que não é. nomes:false esconde o nome quando ele entrega a resposta. */
  function visual(ano,m,id,title,bncc,perg,inv,good,bad,why,o={}) {
    const lista = l => l.slice(0,3).map(t=>Cap(it(t).b)).join(', ')+'.';
    return U({ano,id,title,bncc,color:cores[m-1],intro:[
      txt(o.sim||title,D.faixa(good.slice(0,3),true,''),`${why}`),
      txt(o.nao||'E estes são diferentes',D.faixa(bad.slice(0,3),true,''),o.porque||lista(bad))
    ],gen(l){
      const invert = l===1 ? false : l===2 ? rnd(0,2)===0 : rnd(0,1)===1;
      const sim=invert?bad:good, nao=invert?good:bad, c=pick(sim), n=[2,3,4,4][l-1];
      const ops=shuffle([c,...shuffle(nao).slice(0,n-1)]);
      return q({p:invert?inv:perg,opts:ops.map(t=>Ofig(t,o.nomes!==false)),ans:it(c).b,cls:clsF(ops.length),ok:`${nomeFrase(c)} ${invert&&o.porque?o.porque:why}`,dica:invert&&o.porque?o.porque:why,ajuda:l===1?why:''});
    }});
  }
  /* Duas ou mais perguntas do tipo V na mesma unidade */
  function visualDuplo(ano,m,id,title,bncc,configs) {
    return U({ano,id,title,bncc,color:cores[m-1],intro:configs.map(([,,good,,why,t])=>txt(t||title,D.faixa(good.slice(0,3),true,''),why)),gen(l){
      const [perg,inv,good,bad,why]=pick(configs), invert=l>1&&rnd(0,1)===1, sim=invert?bad:good, nao=invert?good:bad;
      const c=pick(sim), ops=shuffle([c,...shuffle(nao).slice(0,[1,2,3,3][l-1])]);
      return q({p:invert?inv:perg,opts:ops.map(t=>Ofig(t)),ans:it(c).b,cls:clsF(ops.length),ok:`${nomeFrase(c)} ${why}`,dica:why,ajuda:l===1?why:''});
    }});
  }
  /* S: o que vem depois / antes / o que falta / o que vem primeiro. seqs = uma lista de passos ou várias. */
  function sequencia(ano,m,id,title,bncc,seqs,why,o={}) {
    const S = Array.isArray(seqs[0]) ? seqs : [seqs], ciclo=!!o.ciclo;
    const introS = S.length>1 ? S.slice(0,3) : S[0].length>4 ? [S[0].slice(0,4),S[0].slice(4,8),S[0].slice(8)].filter(x=>x.length) : [S[0]];
    const intro = introS.map((x,i)=>txt(i&&S.length===1?'E continua assim':title,D.faixa(x),i===0||S.length>1?why:x.map(t=>Cap(it(t).b)).join(', ')+'.'));
    if (intro.length<2) intro.push(txt(o.t2||'Uma coisa de cada vez',D.faixa(S[0].slice(0,2)),`Depois ${D.de(it(S[0][0]).n)} vem ${it(S[0][1]).n}.`));
    return U({ano,id,title,bncc,color:cores[m-1],intro,gen(l){
      const s=pick(S), L=s.length, no=i=>s[(i+L)%L];
      const outros=(c,n)=>shuffle([c,...shuffle(s.filter(x=>x!==c)).slice(0,n-1)]);
      if (l<=2) {
        const antes=l===2, i=ciclo?rnd(0,L-1):antes?rnd(1,L-1):rnd(0,L-2), c=no(i+(antes?-1:1));
        const ref=it(no(i)), ops=shuffle([c,...shuffle(s.filter(x=>x!==c&&x!==no(i))).slice(0,l)]);
        return q({p:o.dep?frase(antes?o.ant:o.dep,ref.n):`O que vem ${antes?'antes':'depois'} ${D.de(ref.n)}?`,pic:D.faixa(antes?['?',no(i)]:[no(i),'?']),opts:ops.map(t=>Ofig(t)),ans:it(c).b,cls:clsF(ops.length),
          ok:o.elo?o.elo(antes?it(c).n:ref.n,antes?ref.n:it(c).n):`${Cap(it(c).n)} vem ${antes?'antes':'depois'} ${D.de(ref.n)}.`,dica:why,ajuda:l===1?why:''});
      }
      if (l===3||ciclo) {
        const w=Math.min(L,l===3?3:4), i0=ciclo?rnd(0,L-1):rnd(0,L-w), g=rnd(0,w-1), jan=Array.from({length:w},(_,k)=>no(i0+k)), c=jan[g];
        const cand=s.filter(x=>x!==c&&!jan.includes(x)), ops=shuffle([c,...shuffle(cand.length>=2?cand:s.filter(x=>x!==c)).slice(0,2)]);
        return q({p:'Qual figura falta na sequência?',pic:D.faixa(jan.map((x,k)=>k===g?'?':x)),opts:ops.map(t=>Ofig(t)),ans:it(c).b,cls:clsF(ops.length),ok:`A sequência é: ${jan.map(t=>it(t).b).join(', ')}.`,dica:why});
      }
      const ult=rnd(0,1)===1, idx=shuffle([...s.keys()]).slice(0,3).sort((a,b)=>a-b), c=s[ult?idx[idx.length-1]:idx[0]];
      return q({p:`Qual destas figuras vem ${ult?'por último':'primeiro'}?`,opts:shuffle(idx).map(i=>Ofig(s[i])),ans:it(c).b,cls:'figs',ok:`A ordem é: ${idx.map(i=>it(s[i]).b).join(', ')}.`,dica:why});
    }});
  }
  /* K: qual é o grupo / quem é deste grupo / quem não é. groups = {nome:'explicação'} ou {nome:['explicação','figura']}. */
  function classifica(ano,m,id,title,bncc,groups,bank,o={}) {
    const gs=Object.keys(groups), def=g=>Array.isArray(groups[g])?groups[g][0]:groups[g], gfig=g=>Array.isArray(groups[g])?groups[g][1]:null;
    const B=bank.map(([t,g])=>({t,g,...it(t)})), dG=g=>B.filter(x=>x.g===g);
    const Q=o.q||'Em qual grupo fica {}?', G=o.g||'Toque no que é {}.', N=o.n||'Só um não combina com "{}". Qual?';
    const figs=ano<=2&&gs.every(gfig);
    const Og=g=>figs?{v:g,h:`${D.cie(gfig(g),150)}<small>${Cap(g)}</small>`,a:g}:Otxt(g);
    const expl=x=>`${Cap(x.n)}: ${x.g}. ${ponto(Cap(def(x.g)))}`;
    return U({ano,id,title,bncc,color:cores[m-1],intro:gs.slice(0,4).map(g=>txt(Cap(g),D.faixa(dG(g).slice(0,3).map(x=>x.t),true,''),ponto(Cap(def(g))))).concat(gs.length<2?[txt(title,card(title))]:[]),gen(l){
      const livres=figs?B.filter(y=>!gs.some(g=>it(gfig(g)).f===y.f)):B, x=pick(l<=2&&livres.length>=4?livres:B);   // a figura da pergunta não repete a do grupo
      if (l<=2) { const ops=falso(x.g,gs,l===1?2:Math.min(4,gs.length));
        return q({p:frase(Q,x.n),pic:D.cie(x.f,figs?130:160),opts:ops.map(Og),ans:x.g,cls:figs?clsF(ops.length):'txt cie-txt',ok:expl(x),dica:ponto(Cap(def(x.g))),ajuda:l===1?`${Cap(x.g)}: ${def(x.g)}.`:''}); }
      const g=pick(gs), meus=shuffle(dG(g)), fora=shuffle(B.filter(y=>y.g!==g));
      if (l===4&&meus.length>=2) { const c=fora[0], ops=shuffle([c,...meus.slice(0,3)]);
        return q({p:frase(N,g),opts:ops.map(y=>Ofig(y.t)),ans:c.b,cls:clsF(ops.length),ok:expl(c),dica:`${Cap(g)}: ${def(g)}.`}); }
      const c=meus[0], ops=shuffle([c,...fora.slice(0,l===3?2:3)]);
      return q({p:frase(G,g),opts:ops.map(y=>Ofig(y.t)),ans:c.b,cls:clsF(ops.length),ok:expl(c),dica:`${Cap(g)}: ${def(g)}.`});
    }});
  }
  const classificaVisual = classifica;
  /* T: tocar na parte certa do desenho */
  function toque(ano,m,id,title,bncc,figura,partes,why,o={}) {
    const sing=s=>s.replace(/^(\p{L}+?)(zem|em|am) /u,(_,a,b)=>a+{zem:'z',em:'e',am:'a'}[b]+' ');   // recebem -> recebe
    const parte=o.parte||'parte', ks=Object.keys(partes), D2=(r)=>D[figura](...(o.arg?[o.arg]:[]),r);
    return U({ano,id,title,bncc,color:cores[m-1],intro:[
      txt(title,D2(true),why),
      ...[ks.slice(0,3),ks.slice(3,6)].filter(x=>x.length>1).map((l,i)=>txt(i?'E mais estas':'Para que serve',D.faixa(l,true,''),l.map(k=>`${Cap(D.cieNome(k))}: ${partes[k]}.`).join(' ')))
    ],gen(l){
      const c=pick(ks), n=D.comArt(c), ok=`${Cap(n)} ${partes[c]}.`;
      if (l===4) { const ops=falso(c,ks,Math.min(4,ks.length)); return q({p:`Qual destas ${parte}s ${sing(partes[c])}?`,opts:ops.map(t=>Ofig(t)),ans:D.cieNome(c),cls:clsF(ops.length),ok,dica:ok}); }
      const dicaFig=ano<=2&&l<=2?`<div class="esq-cue">${D.cie(c,56)}</div>`:'';
      return q({p:l<=2?`Toque ${D.em(n)}.`:`Toque na ${parte} que ${sing(partes[c])}.`,pic:`<div class="esq-w">${D2(false)}${dicaFig}</div>`,ans:c,ok,dica:ok,ajuda:l===1?ok:''});
    }});
  }
  const PESSOA = /^(o|a|os|as|um|uma) (?:primeir[oa]s? |últim[oa]s? )?(pessoas?|comandante|autora?|príncipe|princesa|rei|rainha|imperador|imperatriz|navegador|marechal|baiana|baiano|líder|chefe|padres?|advogado|presidente|mulher|homem|homens|mulheres|moradores|primeiros moradores|primeiros habitantes|filhos|irmão|irmã|mãe|pai|trabalhador(a|es)?|povos?|menino|menina|profissional|servidora?|personagem|protetora?|dono|dona|bandeirantes?|governador-geral|governador|ministro|cientista|astronauta|médico|professora?) /;
  /* C: conceito. linhas = [item, definição com artigo, pista que não diz o nome] */
  function conceitos(ano,m,id,title,bncc,bank,o={}) {
    const B=bank.map(([t,d,e,quem])=>({t,d,e,quem,...it(t)}));
    const dia=x=>/^o dia \d/.test(x.n), gente=x=>x.quem??PESSOA.test(x.d), tipo=x=>dia(x)?'dia':gente(x)?'quem':'coisa';   // datas e pessoas pedem outra pergunta
    const era=x=>/ de \d{4}$/.test(x.n)?'foi':'é';
    const diz=(x,y)=>dia(x)?`${Cap(y.d)} ${era(x)} no ${x.n.slice(2)}.`:`${Cap(x.n)} ${eh(x.n)} ${y.d}.`, def=x=>diz(x,x);
    const pede=x=>dia(x)?`Quando ${era(x)} ${x.d}?`:gente(x)?`Quem ${eh(x.n)} ${x.d}?`:`Que nome ${/^(os|as) /.test(x.d)?'têm':'tem'} ${x.d}?`;
    const fala=x=>dia(x)?'Que dia é?':gente(x)?'De quem estamos falando?':'De que estamos falando?';
    const outros=(x,n)=>{ if (dia(x)) { const ds=B.filter(y=>dia(y)).map(y=>y.b); return falso(x.b,ds.length>=n?ds:[...ds,...['dia 25 de dezembro','dia 7 de setembro','dia 12 de outubro'].filter(d=>!ds.some(e=>e.startsWith(d)))],n).map(b=>({b})); } const r=shuffle(B.filter(y=>y.b!==x.b)); return shuffle([x,...r.filter(y=>tipo(y)===tipo(x)),...r.filter(y=>tipo(y)!==tipo(x))].slice(0,n)); };   // alternativas do mesmo tipo primeiro
    const trocas=x=>B.filter(y=>y!==x&&tipo(y)===tipo(x)&&eh(y.n)===eh(x.n)), comTroca=B.filter(x=>trocas(x).length);
    const pag=[B.slice(0,2),B.slice(2,4),B.slice(4,6)].filter(x=>x.length);
    return U({ano,id,title,bncc,color:cores[m-1],intro:pag.map((p,i)=>txt(i?'E tem mais':title,D.faixa(p.map(x=>x.t),true,''),p.map(def).join(' '))),gen(l){
      if (o.mais&&rnd(0,2)===0) return o.mais(l);   // o.mais: outro gerador misturado (mapa, linha do tempo...)
      let x=pick(B);
      if (l===1) return q({p:pede(x),pic:fig(x.t),opts:outros(x,2).map(y=>Otxt(y.b)),ans:x.b,cls:'txt cie-txt',ok:def(x),dica:def(x),ajuda:x.e});
      if (l===2&&/\d[hg]$/.test(id)) { const ops=falso(x.t,B.map(y=>y.t),3); return q({p:pede(x),opts:ops.map(t=>Ofig(t)),ans:x.b,cls:'figs',ok:def(x),dica:def(x)}); }   // História e Geografia: ideias não se reconhecem só pelo desenho
      if (l===2) { const ops=falso(x.t,B.map(y=>y.t),3); return q({p:`Qual figura mostra ${x.n}?`,opts:ops.map(t=>Ofig(t,false)),ans:x.b,cls:'figs',ok:def(x),dica:def(x)}); }
      if (l===3) { const v=rnd(0,1)===1; if (comTroca.length) x=pick(comTroca); const y=v?x:pick(comTroca.length?trocas(x):B.filter(z=>z!==x)); return q({p:`${diz(x,y)} Verdadeiro ou falso?`,pic:fig(x.t),opts:[Otxt('Verdadeiro'),Otxt('Falso')],ans:v?'Verdadeiro':'Falso',cls:'txt cie-txt',ok:def(x),dica:def(x)}); }
      return q({p:`${x.e} ${fala(x)}`,pic:fig(x.t),opts:outros(x,3).map(y=>Otxt(y.b)),ans:x.b,cls:'txt cie-txt',ok:def(x),dica:def(x)});
    }});
  }
  /* P: previsão. casos = [item, situação, resultado, [errados], porquê, pergunta?] */
  function preve(ano,m,id,title,bncc,casos) {
    return U({ano,id,title,bncc,color:cores[m-1],intro:casos.slice(0,3).map(([t,sit,res,,por])=>txt(res,fig(t,190),`${sit} ${por}`)),gen(l){
      const [t,sit,res,err,por,perg='O que acontece?']=pick(casos);
      if (l>=3&&perg==='O que acontece?'&&rnd(0,l===3?1:2)>0) return q({p:`${sit} ${ponto(res)} Por quê?`,pic:fig(t),opts:falso(por,casos.map(c=>c[4]),l===3?2:3).map(Otxt),ans:por,cls:'txt cie-txt',ok:por,dica:por});
      return q({p:`${sit} ${perg}`,pic:fig(t),opts:shuffle([res,...shuffle(err).slice(0,l===1?1:2)]).map(Otxt),ans:res,cls:'txt cie-txt',ok:`${ponto(res)} ${por}`,dica:por,ajuda:l===1?por:''});
    }});
  }
  /* Banco escrito à mão, por nível: niveis = [[ [item|html, pergunta, certa, [erradas], explicação], ... ] x4] */
  function banco(ano,m,id,title,bncc,intro,niveis,o={}) {
    return U({ano,id,title,bncc,color:o.cor||cores[m-1],intro,gen(l){
      const [t,p,c,err,por]=pick(niveis[l-1]);
      return q({p,pic:t.startsWith('<')?t:fig(t),opts:shuffle([c,...shuffle(err).slice(0,l===1?1:3)]).map(Otxt),ans:c,cls:'txt'+(Math.max(c.length,...err.map(x=>x.length))>11?' cie-txt':''),ok:por,dica:por,ajuda:l===1?por:''});
    }});
  }
  api.CIE = {U,conto,visual,visualDuplo,sequencia,classifica,classificaVisual,toque,conceitos,preve,banco,cores,txt,card,fig,Ofig,Otxt,clsF,falso,frase,q};
});

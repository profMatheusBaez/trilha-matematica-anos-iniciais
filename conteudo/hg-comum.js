/* Padrões de História e Geografia: linha do tempo, pares, achar no desenho, rosa dos ventos, quadra e mapas.
   Os outros padrões (conceitos, classifica, visual, sequência, banco) vêm de comum.js. Item: 'figura:o nome'. */
window.TRILHA_CONTEUDO.push(api => {
  const {pick,shuffle,rnd,D,CIE,esquema,tela,T,F} = api;
  const {U,q,Ofig,Otxt,clsF,falso,cores,txt} = CIE, it = D.item, Cap = D.Cap;
  const {r0,p0,c0,lin,tubo,path,circle,em,rect} = T;
  const cor = m => cores[m-1], fecha = s => /[.!?]$/.test(s)?s:s+'.';

  /* ---------- Linha do tempo: marcos = [ano ou etapa, 'fato', figura] (até 4) ---------- */
  D.tempo = (marcos) => `<div class="tempo">${marcos.map(([a,t,f])=>`<div>${D.cie(f,110)}<span><b>${a}</b></span><small>${Cap(it('x:'+t).b)}</small></div>`).join('')}</div>`;
  const ROM = ['','I','II','III','IV','V','VI','VII','VIII','IX','X','XI','XII','XIII','XIV','XV','XVI','XVII','XVIII','XIX','XX','XXI'];
  const seculo = a => Math.ceil(a/100);
  /* T: evs = [[ano,'o fato',figura,'uma frase que explica'],...]
     1 o que veio primeiro (com a linha) · 2 em que ano · 3 quantos anos se passaram ou em que século · 4 ordem sem a linha */
  function tempo(ano,m,id,title,bncc,evs,o={}) {
    const E=[...evs].sort((a,b)=>a[0]-b[0]), por=e=>`${e[0]}: ${e[1]}. ${e[3]||''}`.trim(), Of=e=>({v:it('x:'+e[1]).b,h:`${D.cie(e[2],150)}<small>${Cap(it('x:'+e[1]).b)}</small>`,a:e[1]}), val=e=>it('x:'+e[1]).b;
    const pag=E.length>4?[E.slice(0,Math.ceil(E.length/2)),E.slice(Math.ceil(E.length/2))]:[E,E.slice(0,2)];
    return U({ano,id,title,bncc,color:cor(m),intro:pag.map((p,i)=>txt(i?(E.length>4?'E depois...':'Quem está à esquerda veio antes'):title,D.tempo(p),p.map(por).join(' '))),gen(l){
      if (o.mais&&rnd(0,2)===0) return o.mais(l);
      if (l===2) { const e=pick(E), out=shuffle([...new Set(E.map(x=>x[0]))].filter(a=>a!==e[0])).slice(0,2);
        return q({p:`Em que ano: ${e[1]}?`,pic:D.cie(e[2],170),opts:[e[0],...out].sort((a,b)=>a-b).map(a=>Otxt(String(a))),ans:String(e[0]),cls:'txt',ok:por(e),dica:`Foi no ano de ${e[0]}.`}); }
      if (l===3&&!o.semConta) {
        if (ano===5&&rnd(0,1)) { const e=pick(E), s=seculo(e[0]), op=[s-1,s,s+1].filter(x=>x<=21); if (op.length<3) op.unshift(s-2);
          return q({p:`O ano de ${e[0]} fica em que século?`,pic:D.tempo([e]),opts:op.map(x=>Otxt('Século '+ROM[x])),ans:'Século '+ROM[s],cls:'txt',ok:`${e[0]}: século ${ROM[s]}.`,dica:`O século ${ROM[s]} vai de ${s*100-99} a ${s*100}.`}); }
        let i=rnd(0,E.length-2), j=rnd(i+1,E.length-1); const a=E[i], b=E[j];
        if (a[0]!==b[0]) { const p=`De ${a[0]} a ${b[0]}, quantos anos se passaram?`; return {t:'conta',pic:D.tempo([a,b]),p,s:p,eq:`${b[0]} − ${a[0]} = {?}`,ans:b[0]-a[0],ok:b[0]-a[0]>1?`Passaram ${b[0]-a[0]} anos.`:'Passou 1 ano.',dica:`Do ano maior, tire o menor: ${b[0]} − ${a[0]}.`}; }
      }
      const ult=l>1&&rnd(0,1)===1, n=l===1?2:3, ix=shuffle([...E.keys()]).slice(0,n).sort((a,b)=>a-b).filter((x,k,L)=>!k||E[x][0]!==E[L[k-1]][0]), sel=ix.map(i=>E[i]), c=ult?sel[sel.length-1]:sel[0];
      return q({p:`O que aconteceu ${ult?'por último':'primeiro'}?`,pic:l===1?D.tempo(sel):'',opts:shuffle(sel).map(Of),ans:val(c),cls:'figs',ok:`A ordem é: ${sel.map(e=>`${e[1]} (${e[0]})`).join(', ')}.`,dica:l===1?'Na linha do tempo, o que veio antes fica à esquerda.':sel.map(por).join(' '),ajuda:l===1?'O ano menor vem primeiro.':''});
    }});
  }
  /* A: achar. itens = [[item,'Pista sem o nome.'],...] · 1 e 2 pelo nome, 3 e 4 pela pista */
  function acha(ano,m,id,title,bncc,itens,o={}) {
    const quem=o.quem||'Quem é?', por=x=>`${Cap(it(x[0]).n)}: ${x[1][0].toLowerCase()+x[1].slice(1)}`;
    const pag=[itens.slice(0,3),itens.slice(3,6)].filter(x=>x.length>1); if (pag.length<2) pag.push(itens.slice(-2));
    return U({ano,id,title,bncc,color:cor(m),intro:pag.map((l,i)=>txt(i?'E tem mais':title,D.faixa(l.map(x=>x[0]),true,''),l.map(por).join(' '))),gen(l){
      const x=pick(itens), n=[2,3,3,4][l-1], ops=falso(x[0],itens.map(y=>y[0]),Math.min(n,itens.length)), nome=it(x[0]).n;
      return q({p:l<=2?(o.p?o.p.replaceAll('{em}',D.em(nome)).replaceAll('{}',nome):`Toque ${D.em(nome)}.`):`${x[1]} ${quem}`,opts:ops.map(t=>Ofig(t,l!==2)),ans:it(x[0]).b,cls:clsF(ops.length),ok:por(x),dica:por(x),ajuda:l===1?x[1]:''});
    }});
  }
  /* R: pares que combinam. o = {ab:'{} usa o quê?', ba:'Quem usa {}?', par:'{a} usa {b}?'}; pares = [[itemA,itemB,'porquê']] */
  function pares(ano,m,id,title,bncc,o,P) {
    const S=(s,a,b)=>Cap(s.replaceAll('{a}',a).replaceAll('{b}',b).replaceAll('{de}',D.de(a)).replaceAll('{em}',D.em(a)).replaceAll('{por}',D.em(a).replace(/^n/,'pel')).replaceAll('{de_b}',b?D.de(b):'').replaceAll('{em_b}',b?D.em(b):'').replaceAll('{}',a));
    const pag=[P.slice(0,2),P.slice(2,4)].filter(x=>x.length);
    return U({ano,id,title,bncc,color:cor(m),intro:pag.map((l,i)=>txt(i?'E tem mais':title,`<div class="pares">${l.map(([a,b])=>D.faixa([a,b],true,o.sep||'→')).join('')}</div>`,l.map(x=>x[2]).join(' '))),gen(l){
      const x=pick(P), [a,b,por]=x;
      if (l===3) { const v=rnd(0,1)===1, outros=P.filter(y=>it(y[1]).b!==it(b).b), y=v?x:pick(outros); if (!v&&P.some(z=>it(z[0]).b===it(a).b&&it(z[1]).b===it(y[1]).b)) return this.gen(2);
        return q({p:S(o.par,it(a).n,it(y[1]).n),pic:D.faixa([a,y[1]],true,''),opts:[Otxt('Sim'),Otxt('Não')],ans:v?'Sim':'Não',cls:'txt',ok:v?por:`O par certo: ${it(a).n} e ${it(b).n}. ${por}`,dica:por}); }
      const volta=l===2||(l===4&&rnd(0,1)===1), i=volta?0:1, c=x[i], ref=x[1-i];
      const ruim=new Set(P.filter(y=>it(y[1-i]).b===it(ref).b).map(y=>it(y[i]).b)), cand=[...new Map(P.filter(y=>!ruim.has(it(y[i]).b)).map(y=>[it(y[i]).b,y[i]])).values()];
      const ops=shuffle([c,...shuffle(cand).slice(0,[1,2,2,3][l-1])]);
      return q({p:S(volta?o.ba:o.ab,it(ref).n),pic:D.cie(it(ref).f,130),opts:ops.map(t=>Ofig(t)),ans:it(c).b,cls:clsF(ops.length),ok:por,dica:por,ajuda:l===1?por:''});
    }});
  }
  /* Certo ou errado: casos = [[figura,'Frase da ação.',true|false,'porquê']] */
  function certo(ano,m,id,title,bncc,casos,o={}) {
    casos=casos.map(c=>[it(c[0]).f,...c.slice(1)]); const sim=casos.filter(c=>c[2]), nao=casos.filter(c=>!c[2]), [A,B]=o.nomes||['Certo','Errado'];
    const intro=[[A,sim],[B,nao]].map(([t,l])=>txt(o['t'+t]||(t==='Certo'?'Estas atitudes são certas':t==='Errado'?'Estas atitudes são erradas':t),D.faixa(l.slice(0,2).map(c=>c[0]+':'+c[1].replace(/\.$/,'')),true,''),l.slice(0,2).map(c=>`${c[1]} ${c[3]}`).join(' ')));
    return U({ano,id,title,bncc,color:cor(m),intro,gen(l){
      if (l===3||l===4) { const bom=l===3?true:rnd(0,1)===1, s=bom?sim:nao, r=bom?nao:sim, c=pick(s), ops=shuffle([c,...shuffle(r).slice(0,l===3?1:2)]);
        const O=x=>({v:x[1].replace(/\.$/,''),h:`${D.cie(x[0],150)}<small>${x[1].replace(/\.$/,'')}</small>`,a:x[1]});
        return q({p:bom?(o.qb||'Qual atitude está certa?'):(o.qr||'Qual atitude está errada?'),opts:ops.map(O),ans:c[1].replace(/\.$/,''),cls:clsF(ops.length),ok:c[3],dica:c[3]}); }
      const c=pick(casos);
      return q({p:`${c[1]} ${o.q||'Certo ou errado?'}`,pic:D.cie(c[0],180),opts:[Otxt(A),Otxt(B)],ans:c[2]?A:B,cls:'txt',ok:c[3],dica:c[3],ajuda:l===1?c[3]:''});
    }});
  }

  /* M: mapa do Brasil. casos = [[sigla, 'Pergunta sobre o fato?', 'Frase que explica.'],...] · 1 e 2 pelo nome, 3 e 4 pelo fato */
  function noMapa(casos,o={}) {   // só o gerador, para misturar em outra unidade com {mais:noMapa([...])}
    const nome=s=>D.estado(s), todas=o.so||Object.keys(D.EST), dica=(s,por)=>`${por} A sigla é ${s}.`;
    return l => {
      const [s,perg,por]=pick(casos), n=l===1?2:3, ops=D.longe(s,[...new Set([...casos.map(c=>c[0]),...todas])],n,'uf');
      if (l===4&&rnd(0,1)) return q({p:perg,pic:D.brasil({pinta:{[s]:'#ffb300'},marca:s,tam:250}),opts:falso(s,casos.map(c=>c[0]).concat(['AM','RS','CE','GO']),3).map(x=>({v:x,h:Cap(nome(x).replace(/^(o|a) /,'')),a:nome(x)})),ans:s,cls:'txt cie-txt',ok:por,dica:dica(s,por)});
      return q({p:l<=2?`Toque ${D.em(nome(s))}. A sigla é ${s}.`:perg,pic:D.brasil({toca:ops,letra:'sigla',tam:270}),ans:s,ok:por,dica:l<=2?`Procure a sigla ${s}.`:dica(s,por),ajuda:l===1?por:''});
    };
  }
  const mapa = (ano,m,id,title,bncc,intro,casos,o={}) => U({ano,id,title,bncc,color:cor(m),intro,gen:noMapa(casos,o)});

  /* ---------- Rosa dos ventos e quadra ---------- */
  const PONTOS = { N:'Norte', S:'Sul', L:'Leste', O:'Oeste', NE:'Nordeste', NO:'Noroeste', SE:'Sudeste', SO:'Sudoeste' };
  const POS = { N:[50,7], S:[50,93], L:[93,50], O:[7,50], NE:[82,18], NO:[18,18], SE:[82,82], SO:[18,82] };
  D.PONTOS = PONTOS;
  D.rosa = (toca=[],nomes=[],sol) => `<div class="esq rosa"><svg viewBox="0 0 200 200" aria-hidden="true">${`<circle cx="100" cy="100" r="96" fill="#fff8e1" stroke="#c9a45a" stroke-width="5"/>`}<g transform="rotate(45 100 100)"><path d="M100 34l14 52 52 14-52 14-14 52-14-52-52-14 52-14z" fill="#90caf9" stroke="#3f7fb8" stroke-width="3" stroke-linejoin="round"/></g><path d="M100 8l18 74 74 18-74 18-18 74-18-74-74-18 74-18z" fill="#fff" stroke="#8d6e63" stroke-width="4" stroke-linejoin="round"/><path d="M100 8l18 74-18 18z" fill="#e53935"/><path d="M100 8L82 82l18 18z" fill="#ef9a9a"/><path d="M100 192l-18-74 18-18zM192 100l-74 18-18-18zM8 100l74-18 18 18z" fill="#b0bec5"/><circle cx="100" cy="100" r="10" fill="#ffca28" stroke="#8d6e63" stroke-width="3"/></svg>${
    toca.map(k=>`<button class="gopt esq-b" data-v="${k}" aria-label="${PONTOS[k]}" style="left:${POS[k][0]}%;top:${POS[k][1]}%">${nomes.includes(k)?k:'?'}</button>`).join('')}${nomes.filter(k=>!toca.includes(k)).map(k=>`<span class="esq-n" style="left:${POS[k][0]}%;top:${POS[k][1]}%">${k}</span>`).join('')}</div>`;
  const CEL = { NO:[0,0], N:[0,1], NE:[0,2], O:[1,0], L:[1,2], SO:[2,0], S:[2,1], SE:[2,2] };
  // grade: linhas de itens ('figura:o nome'), null = vazio, '*item' = centro
  D.grade = (linhas,toca,semNome) => `<div class="grade${linhas.length>3?"":" g"+Math.min(5,Math.max(3,linhas[0].length))}" style="grid-template-columns:repeat(${linhas[0].length},auto)">${linhas.flat().map(t=>{ if (!t) return '<div class="cel-v"></div>'; if (/^[→←↑↓]$/.test(t)) return `<div class="cel-v seta">${t}</div>`; const centro=t[0]==='*', x=it(centro?t.slice(1):t), h=D.cie(x.f,80)+(semNome?'':`<span>${Cap(x.b)}</span>`); return toca&&!centro?`<button class="gopt" data-v="${x.b}" aria-label="${x.b}">${h}</button>`:`<div class="${centro?'centro':''}">${h}</div>`; }).join('')}</div>`;
  const LUG = ['escola','hospital','mercado','padaria','igreja','farmacia','praca','biblioteca','posto','loja'];
  const quadra = (onde,centro='casa',toca) => { const L=[[null,null,null],[null,'*'+centro,null],[null,null,null]]; for (const d in onde) L[CEL[d][0]][CEL[d][1]]=onde[d]; return `<div class="rosa-box">${D.grade(L,toca)}<div class="norte">N<br>▲</div></div>`; };
  const OPOSTO = { N:'S', S:'N', L:'O', O:'L', NE:'SO', SO:'NE', NO:'SE', SE:'NO' };
  /* W: rosa dos ventos. dirs = direções usadas; o.centro = lugar do meio */
  function rosaU(ano,m,id,title,bncc,o={}) {
    const dirs=o.dirs||['N','S','L','O'], c=o.centro||'casa', nc=it(c).n, car=['N','S','L','O'], dNome=d=>PONTOS[d].toLowerCase();
    const dica=d=>d.length===1?'Norte em cima, sul embaixo, leste à direita, oeste à esquerda.':`${PONTOS[d]} fica entre ${{NE:'o norte e o leste',NO:'o norte e o oeste',SE:'o sul e o leste',SO:'o sul e o oeste'}[d]}.`;
    const monta=()=>{ const l=shuffle(LUG.filter(x=>x!==c)).slice(0,dirs.length), on={}; dirs.forEach((d,i)=>on[d]=l[i]); return on; };
    return U({ano,id,title,bncc,color:cor(m),intro:o.intro||[txt('Os pontos cardeais',D.rosa([],car),'N é norte, S é sul, L é leste e O é oeste. O Sol aparece do lado leste.')].concat(dirs.length>4?[txt('Os pontos colaterais',D.rosa([],Object.keys(PONTOS)),'Entre norte e leste fica o nordeste. Entre norte e oeste, o noroeste. Entre sul e leste, o sudeste. Entre sul e oeste, o sudoeste.')]:[txt('No mapa, o norte fica em cima',quadra({N:'escola',S:'praca',L:'padaria',O:'mercado'}),'A escola fica ao norte da casa. A praça fica ao sul. A padaria fica a leste. O mercado fica a oeste.')]),gen(l){
      if (!o.soQuadra&&l<=2) { const usa=l===1?car:dirs, k=pick(l===1?car:dirs.length>4?dirs.filter(d=>d.length===2):car);
        return q({p:`Toque no ponto ${dNome(k)}.`,pic:D.rosa(usa,l===1?usa:usa.filter(d=>d!==k&&d.length===1&&rnd(0,1))),ans:k,ok:`${k}: ${PONTOS[k]}. ${dica(k)}`,dica:dica(k),ajuda:l===1?'N norte · S sul · L leste · O oeste':''}); }
      const on=monta(), d=pick(l>=4&&dirs.length>4?dirs.filter(x=>x.length===2):dirs), x=it(on[d]);
      const prep=d.length===1&&'NS'.includes(d)?'ao':'a';
      if (l===1||l===3) return q({p:`O que fica ${prep} ${dNome(d)} ${D.de(nc)}?`,pic:quadra(on,c,true),ans:x.b,ok:`${Cap(x.n)} fica ${prep} ${dNome(d)} ${D.de(nc)}.`,dica:dica(d),ajuda:l===1?dica(d):''});
      return q({p:`${Cap(x.n)} fica em que direção ${D.de(nc)}?`,pic:quadra(on,c),opts:falso(d,shuffle(dirs),3).map(k=>({v:k,h:PONTOS[k],a:PONTOS[k]})),ans:d,cls:'txt',ok:`${Cap(x.n)} fica ${prep} ${dNome(d)} ${D.de(nc)}.`,dica:dica(d)});
    }});
  }

  /* ---------- Criança de costas ou de frente ---------- */
  const corpoC = (frente,ergue) => { const b=ergue==='E'?[[-20,14],[-24,-4]]:[[-20,36],[-22,48]], d=ergue==='D'?[[20,14],[24,-4]]:[[20,36],[22,48]];   // lados da TELA
    const f=api.gente('Nina',{x:60,y:28,s:1.05,b1:b,b2:d,depois:frente?'':path('M-18 14Q-21 -20 0 -20T18 14Q0 20 -18 14z','#241d1b')}); return f; };
  F.nina_costas=corpoC(false); F.nina_costas_dir=corpoC(false,'D'); F.nina_costas_esq=corpoC(false,'E'); F.nina_frente=corpoC(true); F.nina_frente_dir=corpoC(true,'E'); F.nina_frente_esq=corpoC(true,'D');
  D.nomear('nina_costas','a Nina de costas'); D.nomear('nina_frente','a Nina de frente');
  for (const k of ['nina_costas_dir','nina_costas_esq','nina_frente_dir','nina_frente_esq']) D.nomear(k,'a Nina');

  /* ---------- Desenhos de tocar ---------- */
  const arv=(x,y)=>rect(x-5,y,10,24,'#8d6e63',2)+circle(x,y-12,20,'#66bb6a');
  D.rio = (rot=false) => esquema(tela('360 260',r0(0,0,360,260,'#e3f4ff',22)+p0('M0 90l60-60 46 44 34-26 60 54H0z','#94a89a')+p0('M60 30l16 16-14 6-14-8z','#fff')+p0('M0 88q180-20 360 10v140q0 22-22 22H22Q0 260 0 238z','#aedb8c')
    +path('M70 82q30 24 70 26 70 6 90 44 14 40 60 60l70 6v24h-90q-60-20-74-62-10-34-60-40-60-8-76-54z','#4fc3f7')+path('M252 92q-14 34-34 48l10 14q26-22 36-58z','#4fc3f7')+p0('M286 206q40 6 74-6v38q0 22-22 22h-90q30-20 38-54z','#29a3dd')+arv(60,170)+arv(120,200)+arv(310,130)+lin('M150 122q20 2 34 12M230 196q10 14 26 22','#e1f5fe',4)),
    [['nasce_rio',22,33],['afluente',68,45],['curso',47,60],['margem',36,82],['foz',84,88]],rot,360,260);
  D.nomear('nasce_rio','a nascente'); D.nomear('curso','o curso do rio'); D.nomear('margem','a margem');
  F.curso=F.rio_via; F.margem=r0(1,1,118,118,'#4fc3f7',18)+p0('M1 1h50q-20 50 10 117H19Q1 119 1 101z','#aedb8c')+em(6,34,.42,F['árvore'])+lin('M74 30q6-5 12 0t12 0M70 60q6-5 12 0t12 0M78 92q6-5 12 0t12 0','#e1f5fe',3)+lin('M52 8q-18 46 9 104','#8d6e63',5);
  D.relevo = (rot=false) => esquema(tela('380 230',r0(0,0,380,230,'#e3f4ff',22)+p0('M0 150L60 34l58 90h84q6-52 14-52h66q8 0 16 66h82v70q0 22-22 22H22Q0 230 0 208z','#c9945a')+p0('M60 34l24 37-14 7-12-9-14 8z','#fff')+p0('M118 124h84l-2 9h-76zM216 72h66l2 9h-70zM298 138h82v9H299z','#8bc34a')+p0('M0 150L20 111l10 20-30 40z','#8bc34a')+lin('M20 200q160-20 340 0','#a9764d',4)),
    [['montanha',16,42],['vale',42,66],['planalto',65,46],['planicie',90,74]],rot,380,230);
  /* gráfico de barras deitadas: dados = [[item,valor]] */
  D.placar = (dados,max) => { const M=max||Math.max(...dados.map(d=>d[1])), C=['#ef6c57','#42a5f5','#43a047','#ab47bc','#ff9f43']; return `<div class="placar">${dados.map(([t,v],i)=>`<div>${D.cie(it(t).f,60)}<span>${Cap(it(t).b)}<i style="width:${Math.max(12,v/M*100)}%;background:${C[i%5]}">${v}</i></span></div>`).join('')}</div>`; };

  // atalhos por ano: const {C,K,...} = api.HG.ano(4)
  const ano = a => { const f=fn=>(...x)=>fn(a,...x); return {C:f(CIE.conceitos),K:f(CIE.classifica),V:f(CIE.visual),W2:f(CIE.visualDuplo),S:f(CIE.sequencia),P:f(CIE.preve),B:f(CIE.banco),TQ:f(CIE.toque),T:f(tempo),A:f(acha),R:f(pares),E:f(certo),ROSA:f(rosaU),M:f(mapa),conto:CIE.conto,
    G:(m,id,title,bncc,intro,gen)=>U({ano:a,id,title,bncc,color:cor(m),intro,gen})}; };
  api.HG = {ano,noMapa,tempo,acha,pares,certo,rosaU,quadra,PONTOS,OPOSTO,ROM,seculo,fecha,LUG};
});

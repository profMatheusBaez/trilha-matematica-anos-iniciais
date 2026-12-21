/* Padrões curriculares compartilhados. Cada questão tem uma ação e uma resposta. */
window.TRILHA_CONTEUDO.push(api => {
  const {U,MOD,pick,shuffle,rnd,D}=api;
  const O=(v,h,a)=>({v,h,a});
  const txt=(p,html)=>({p,s:p,html});
  const sortear=(c,outras,n)=>shuffle([c,...shuffle([...new Set(outras)].filter(x=>x!==c)).slice(0,n-1)]);
  const cores=['#1565c0','#2e7d32','#e65100','#6a1b9a','#c2185b','#00838f','#5d4037','#3949ab','#558b2f'];
  const card=s=>`<div class="eqbig" style="font-size:clamp(22px,3vw,42px)">${s}</div>`;
  const I=(k,tam=105)=>D.cie(k,tam);
  const Iop=k=>O(k,`<span class="cie-op">${I(k,95)}</span>`,D.cieNome(k));
  function visual(ano,m,id,title,bncc,question,inverse,good,bad,why){
    const a=good[0],b=bad[0];
    return U({ano,id,title,bncc,color:cores[m-1],intro:[
      txt(`${D.cieNome(a)}: ${why}`,I(a,135)),
      txt(`${D.cieNome(b)} não é exemplo. ${why}`,I(b,135))
    ],gen(l){
      const invert=l===2||(l===4&&rnd(0,1)===1),yes=invert?bad:good,no=invert?good:bad;
      const c=pick(yes),dist=shuffle(no).slice(0,l<=2?1:2),p=invert?inverse:question;
      return {t:'opc',p,s:p,opts:shuffle([c,...dist]).map(Iop),ans:c,cls:'cenas',
        ok:`${D.cieNome(c)}. ${why}`,dica:why,ajuda:l===1?why:''};
    }});
  }
  function visualDuplo(ano,m,id,title,bncc,configs){
    return U({ano,id,title,bncc,color:cores[m-1],intro:configs.map(([q,,good,,why])=>txt(`${D.cieNome(good[0])}. ${why}`,I(good[0],135))),gen(l){
      const [q,inv,good,bad,why]=pick(configs),invert=l===2||(l===4&&rnd(0,1)===1),yes=invert?bad:good,no=invert?good:bad;
      const c=pick(yes),dist=shuffle(no).slice(0,l<=2?1:2),p=invert?inv:q;
      return {t:'opc',p,s:p,opts:shuffle([c,...dist]).map(Iop),ans:c,cls:'cenas',ok:`${D.cieNome(c)}. ${why}`,dica:why,ajuda:l===1?why:''};
    }});
  }
  function sequencia(ano,m,id,title,bncc,steps,why){
    const nome=k=>D.cieNome(k);
    return U({ano,id,title,bncc,color:cores[m-1],intro:[
      txt(`${nome(steps[0])}. Depois, ${nome(steps[1])}.`,I(steps[0],135)),
      txt(why,card(steps.map(nome).join(' → ')))
    ],gen(l){
      const before=l===2||(l===4&&rnd(0,1)===1),i=rnd(before?1:0,before?steps.length-1:steps.length-2);
      const c=steps[i+(before?-1:1)],p=`Olhe ${nome(steps[i])}. O que vem ${before?'antes':'depois'}?`;
      const op=sortear(c,steps,l<=2?2:3);
      return {t:'opc',p,s:p,pic:I(steps[i],110),opts:op.map(Iop),ans:c,cls:'cenas',ok:`${nome(c)} vem ${before?'antes':'depois'} de ${nome(steps[i])}.`,dica:why,ajuda:l===1?why:''};
    }});
  }
  function classificaVisual(ano,m,id,title,bncc,groups,bank,why){
    const gs=Object.keys(groups),B=bank.map(([item,g])=>({item,g}));
    const exemplos=gs.slice(0,4).map(g=>B.find(x=>x.g===g)).filter(Boolean);
    return U({ano,id,title,bncc,color:cores[m-1],intro:exemplos.map(x=>txt(`${D.cieNome(x.item)}: ${x.g}. ${why}`,I(x.item,135))),gen(l){
      const x=pick(B);let p,opts,ans,pic='';
      if(l<=2){p=`Qual grupo combina com ${D.cieNome(x.item)}? Toque no desenho.`;ans=x.g;pic=I(x.item,110);opts=sortear(ans,gs,l===1?2:3).map(g=>Iop(groups[g]));ans=groups[ans];}
      else {const alvo=pick(gs), candidatos=B.filter(y=>y.g===alvo), outros=B.filter(y=>y.g!==alvo);const certo=pick(candidatos);ans=certo.item;opts=shuffle([ans,...shuffle(outros.map(y=>y.item)).slice(0,2)]).map(Iop);p=`Toque no que pertence ao grupo: ${alvo}.`;pic=I(groups[alvo],95);}
      return {t:'opc',p,s:p,pic,opts,ans,cls:'cenas',ok:`${D.cieNome(x.item)}: ${x.g}.`,dica:why,ajuda:l===1?why:''};
    }});
  }
  function toque(ano,m,id,title,bncc,figura,partes,why){
    const keys=Object.keys(partes);
    return U({ano,id,title,bncc,color:cores[m-1],intro:[
      txt(`${D.cieNome(keys[0])} ${partes[keys[0]]}. ${why}`,D[figura](true)),
      txt(`${D.cieNome(keys[1])} ${partes[keys[1]]}. ${why}`,D[figura](true))
    ],gen(l){
      const c=pick(keys),p=l===4?`Qual parte ${partes[c]}?`:`Toque em ${D.cieNome(c)}.`;
      if(l===4)return {t:'opc',p,s:p,opts:sortear(c,keys,3).map(Iop),ans:c,cls:'cenas',ok:`${D.cieNome(c)} ${partes[c]}.`,dica:why};
      const cue=ano<=2&&figura!=='sombra'?`<div style="position:absolute;right:2px;top:2px;width:56px;height:56px;display:grid;place-items:center;background:#fff;border:2px solid #c5dce8;border-radius:14px;padding:2px">${I(c,48)}</div>`:'';
      return {t:'opc',p,s:p,pic:`<div style="position:relative">${D[figura](false)}${cue}</div>`,ans:c,ok:`${D.cieNome(c)} ${partes[c]}.`,dica:why,ajuda:l===1?partes[c]:''};
    }});
  }
  function conceitos(ano,m,id,title,bncc,bank,extra=null){
    const B=bank.map(([k,d,e])=>({k,d,e}));
    return U({ano,id,title,bncc,color:cores[m-1],intro:[
      txt(`${B[0].e} ${B[0].k}: ${B[0].d}.`,card(B[0].k)),
      txt(`${B[1].e} ${B[1].k}: ${B[1].d}.`,card(B[1].k)),
      ...(extra?[txt(extra[0],extra[1])]:[])
    ],gen(l){
      const x=pick(B);let p,ans,opts;
      if(l===1){p=`${x.d}: que nome tem?`;ans=x.k;opts=sortear(ans,B.map(y=>y.k),2);}
      else if(l===2){const ver=rnd(0,1)===1,d=ver?x.d:pick(B.filter(y=>y.k!==x.k)).d;p=`Verdadeiro ou falso? ${x.k}: ${d}.`;ans=ver?'V':'F';opts=['V','F'];}
      else if(l===3){p=`${x.k}: o que é?`;ans=x.d;opts=sortear(ans,B.map(y=>y.d),3);}
      else {p=`${x.e} Que conceito explica isso?`;ans=x.k;opts=sortear(ans,B.map(y=>y.k),3);}
      return {t:'opc',p,s:p,opts:opts.map(v=>O(v,v==='V'?'Verdadeiro':v==='F'?'Falso':v)),ans,cls:'txt cie-txt',ok:`${x.k}: ${x.d}.`,dica:`${x.e} ${x.k}: ${x.d}.`,ajuda:l===1?x.e:''};
    }});
  }
  function classifica(ano,m,id,title,bncc,groups,bank,extra=''){
    const gs=Object.keys(groups),B=bank.map(([item,g,ex])=>({item,g,ex}));
    const exemplos=gs.slice(0,extra?3:4).map(g=>B.find(x=>x.g===g)).filter(Boolean);
    return U({ano,id,title,bncc,color:cores[m-1],intro:[
      ...exemplos.map(x=>txt(`${x.item}: ${x.g} (${groups[x.g]}).`,card(x.item))),
      ...(extra?[txt(`Observe: ${title.toLowerCase()}.`,extra)]:[])
    ],gen(l){
      const x=pick(B);let p,ans,opts;
      if(l<=2){p=`${x.item}: em que grupo fica?`;ans=x.g;opts=sortear(ans,gs,l===1?2:3);}
      else if(l===3){p=`Qual exemplo pertence ao grupo ${x.g}?`;ans=x.item;opts=sortear(ans,B.filter(y=>y.g!==x.g).map(y=>y.item),3);}
      else {const ver=rnd(0,1)===1,g=ver?x.g:pick(gs.filter(y=>y!==x.g));p=`Verdadeiro ou falso? ${x.item} pertence ao grupo ${g}.`;ans=ver?'V':'F';opts=['V','F'];}
      return {t:'opc',p,s:p,opts:opts.map(v=>O(v,v==='V'?'Verdadeiro':v==='F'?'Falso':v)),ans,cls:'txt cie-txt',ok:`${x.item}: ${x.g}. ${groups[x.g]}.`,dica:`${groups[x.g]}.`,ajuda:l===1?groups[x.g]:''};
    }});
  }
  function ordem(ano,m,id,title,bncc,steps,why,pic=''){
    return U({ano,id,title,bncc,color:cores[m-1],intro:[
      txt(steps.slice(0,2).join(' → '),pic||card(steps.slice(0,2).join(' → '))),
      txt(`${steps.join(' → ')}. ${why}`,card(steps.join(' → ')))
    ],gen(l){
      const antes=l===2||(l===4&&rnd(0,1)===1),i=rnd(antes?1:0,antes?steps.length-1:steps.length-2);
      const ans=steps[i+(antes?-1:1)],p=`Na sequência ${title.toLowerCase()}, o que vem ${antes?'antes':'depois'} de ${steps[i]}?`;
      return {t:'opc',p,s:p,pic:l===1?pic:'',opts:sortear(ans,steps,l<=2?2:3).map(v=>O(v,v)),ans,cls:'txt cie-txt',ok:`${steps[i]} → ${ans}.`,dica:why,ajuda:l===1?steps.join(' → '):''};
    }});
  }
  function preve(ano,m,id,title,bncc,cases){
    return U({ano,id,title,bncc,color:cores[m-1],intro:cases.slice(0,2).map(([sit,resultado,,por])=>txt(`${sit} ${resultado}. ${por}`,card(resultado))),gen(l){
      const [sit,resultado,erros,por]=pick(cases),p=`${sit} O que acontece?`;
      return {t:'opc',p,s:p,opts:shuffle([resultado,...shuffle(erros).slice(0,l<=2?1:2)]).map(v=>O(v,v)),ans:resultado,cls:'txt cie-txt',ok:`${resultado}. ${por}`,dica:por,ajuda:l===1?por:''};
    }});
  }
  api.CIE={visual,visualDuplo,sequencia,classificaVisual,toque,conceitos,classifica,ordem,preve,cores};
});

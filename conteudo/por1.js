/* LÍNGUA PORTUGUESA · 1º ano · docs/PLANO-PORTUGUES.md, seção 3.
   Conteúdo próprio; referências de páginas indicam o tipo de atividade.
   U() cria Conheça → Faça igual → Varie → Sem ajuda → Desafio.
   Exceções de letras/sílabas/contagens aprovadas pelo professor na conversa.
   Não há mecânica nova nem dependência de áudio para responder. */
window.TRILHA_CONTEUDO.push(api => {
  const { U, MOD, pick, shuffle, D } = api;
  const ano = 1;
  const CORES = ['#1565c0','#2e7d32','#e65100','#6a1b9a','#c2185b','#00838f','#5d4037','#3949ab','#558b2f'];
  const O = (v,h=v,a=v) => ({v,h,a});
  const passo = (p,html) => ({p,s:p,html});
  const ficha = sil => ({nome:sil.replaceAll('-',''),sil:sil.split('-')});
  const BANCO = ['bo-la','bo-ne-ca','ba-na-na','bu-le','ca-sa','co-po','cu-bo','da-do','de-do','do-mi-nó','fa-ca','fo-ca','fi-ta','fo-go','ga-to','go-ta','ga-lo','ja-ne-la','ji-pe','ja-ca-ré','la-ta','le-ão','lu-pa','lu-a','ma-la','me-sa','mi-lho','mo-la','mu-ro','na-vi-o','nu-vem','na-riz','pa-to','pi-pa','pe-ra','po-te','ra-to','re-de','ro-da','rá-di-o','sa-po','si-no','so-pa','se-lo','ta-tu','to-ma-te','va-ca','ve-la','tu-ca-no','xa-drez','xí-ca-ra','xa-ro-pe','ze-bra','zí-per','zan-gão','a-be-lha','e-le-fan-te','i-lha','o-vo','u-va','ur-so','he-li-cóp-te-ro','hi-po-pó-ta-mo','ce-nou-ra','ci-da-de','la-ço','po-ço','a-çú-car','qua-dro','quei-jo','qui-a-bo','a-quá-rio','ge-lo','gi-ra-fa','fo-gue-te','gui-tar-ra','car-ro','a-ra-ra','por-ta','ár-vo-re','pás-sa-ro','os-so','vas-sou-ra','ro-sa','cha-ve','chi-ne-lo','ni-nho','fo-lha','con-cha','lâm-pa-da','tam-pa','pen-te','tin-ta','pão','ma-çã','li-mão','a-vi-ão','co-ra-ção','mãe','a-nel','sol','fu-nil','pul-ga','tá-xi','e-xa-me','blu-sa','cli-pe','flor','glo-bo','plan-ta','pra-to','bró-co-lis','cra-vo','dra-gão','gri-lo','trem','li-vro','pa-lha-ço','ca-chor-ro','pei-xe','te-le-fo-ne'].map(ficha);
  const txt3 = (certa,erradas) => shuffle([certa,...shuffle([...new Set(erradas)].filter(x=>x!==certa)).slice(0,2)]).map(v=>O(v,v.toUpperCase()));
  const desenho = nome => O(nome,D.fig(nome,110),nome);
  const figuras = (nome,filtro=()=>true,preferidas=[]) => {
    const candidatas = [...new Set([...preferidas,...shuffle(BANCO.map(w=>w.nome))])].filter(n=>n!==nome&&filtro(n));
    return shuffle([nome,...candidatas.slice(0,2)]).map(desenho);
  };
  const questao = (p,resto) => ({t:'opc',p,s:p,...resto});
  const unidade = (id,title,bncc,mod,intro,gen) => U({ano,id,title,bncc,color:CORES[mod-1],intro,gen});
  const TODAS = ['ba','be','bi','bo','bu','ca','co','cu','da','de','di','do','du','fa','fe','fi','fo','fu','ga','go','gu','ja','je','ji','jo','ju','la','le','li','lo','lu','ma','me','mi','mo','mu','na','ne','ni','no','nu','pa','pe','pi','po','pu','ra','re','ri','ro','ru','sa','se','si','so','su','ta','te','ti','to','tu','va','ve','vi','vo','vu','xa','xe','xi','xo','xu','za','ze','zi','zo','zu'];
  function familia(id,titulo,mod,silabas,palavras,paginas){
    const banco = palavras.map(ficha), exemplo=banco[0], outro=banco[1];
    return unidade(id,titulo,'EF01LP05, EF01LP08, EF01LP09, EF12LP01',mod,[
      passo(`${exemplo.nome.toUpperCase()} começa com a letra ${exemplo.nome[0].toUpperCase()}.`,D.fig(exemplo.nome)+D.palavra(exemplo.sil,0)),
      passo('A consoante se junta às vogais e forma sílabas.',D.palavra(silabas)),
      passo('Observe a primeira sílaba de cada palavra.',`<div style="display:flex;gap:12px;align-items:center"><div>${D.fig(exemplo.nome,90)}${D.palavra(exemplo.sil,0)}</div><div>${D.fig(outro.nome,90)}${D.palavra(outro.sil,0)}</div></div>`)
    ],l=>{
      const w=pick(banco), inicial=w.sil[0];
      if(l===1) return questao('Qual nome começa com a sílaba destacada?',{pic:D.palavra([inicial],0),opts:figuras(w.nome,n=>!n.startsWith(inicial)),ans:w.nome,cls:'cenas',ajuda:D.palavra(w.sil,0),ok:`${w.nome.toUpperCase()}: ${w.sil.join(' · ').toUpperCase()}.`,dica:`A primeira sílaba de ${w.nome.toUpperCase()} é ${inicial.toUpperCase()}.`});
      if(l===2) return questao('Qual é a primeira sílaba do nome do desenho?',{pic:D.fig(w.nome,125),opts:txt3(inicial,silabas),ans:inicial,cls:'txt',ok:w.sil.join(' · ').toUpperCase(),dica:`Leia devagar: ${w.sil.join(' · ').toUpperCase()}.`,ajuda:D.palavra(w.sil,0)});
      if(l===3) return questao('Complete o nome do desenho.',{pic:D.fig(w.nome,110)+D.palavra(w.sil,-1,0),opts:txt3(inicial,TODAS),ans:inicial,cls:'txt',ok:w.nome.toUpperCase(),dica:`Falta ${inicial.toUpperCase()} em ${w.nome.toUpperCase()}.`,ajuda:D.palavra(w.sil,0)});
      return questao(`Toque no desenho de ${w.nome.toUpperCase()}.`,{opts:figuras(w.nome,()=>true,banco.filter(x=>x.nome!==w.nome).map(x=>x.nome)),ans:w.nome,cls:'cenas',ok:w.nome.toUpperCase(),dica:`Leia por partes: ${w.sil.join(' · ').toUpperCase()}.`,ajuda:D.palavra(w.sil,0)});
    });
  }
  // Linhas: palavra separada em sílabas, trecho estudado, dois distratores.
  // O desenho fixa o significado: não se pressupõe que todo distrator seja uma palavra inexistente.
  function ortografia(id,titulo,mod,linhas,explicacao){
    const banco=linhas.map(([sil,alvo,erradas])=>({...ficha(sil),alvo,erradas})), e=banco[0], f=banco[1];
    return unidade(id,titulo,'EF01LP05, EF01LP08, EF01LP13, EF12LP01',mod,[
      passo(explicacao,D.fig(e.nome)+D.palavra(e.sil)),
      passo(`Observe a escrita de ${e.nome.toUpperCase()} e ${f.nome.toUpperCase()}.`,D.leitura(`${e.nome.toUpperCase()} · ${f.nome.toUpperCase()}`))
    ],l=>{
      const w=pick(banco), i=w.nome.indexOf(w.alvo), a=w.nome.slice(0,i), b=w.nome.slice(i+w.alvo.length);
      if(l===1) return questao('Qual nome tem a parte destacada?',{pic:D.palavra([w.alvo],0),opts:figuras(w.nome,n=>!n.includes(w.alvo)),ans:w.nome,cls:'cenas',ajuda:w.nome.toUpperCase(),ok:w.nome.toUpperCase(),dica:`Procure ${w.alvo.toUpperCase()} em ${w.nome.toUpperCase()}.`});
      if(l===2) return questao('Complete o nome do desenho.',{pic:D.fig(w.nome,110)+D.leitura(`${a.toUpperCase()}__${b.toUpperCase()}`),opts:txt3(w.alvo,w.erradas),ans:w.alvo,cls:'txt',ok:w.nome.toUpperCase(),dica:`A escrita é ${w.nome.toUpperCase()}.`,ajuda:D.palavra(w.sil)});
      if(l===3) return questao('Qual é a escrita correta do nome do desenho?',{pic:D.fig(w.nome,120),opts:txt3(w.nome,w.erradas.map(x=>a+x+b)),ans:w.nome,cls:'txt',ok:w.nome.toUpperCase(),dica:`Compare as partes de ${w.sil.join(' · ').toUpperCase()}.`,ajuda:D.palavra(w.sil)});
      return questao(`Toque no desenho de ${w.nome.toUpperCase()}.`,{opts:figuras(w.nome,()=>true,banco.filter(x=>x.nome!==w.nome).map(x=>x.nome)),ans:w.nome,cls:'cenas',ok:w.nome.toUpperCase(),dica:`Leia por partes: ${w.sil.join(' · ').toUpperCase()}.`,ajuda:D.palavra(w.sil)});
    });
  }

  // UNIDADES: inseridas na ordem exata da seção 3 do plano.

  /* M1 · CFP1 B1 p.4–5: letras iniciais, maiúsculas e minúsculas. */
  const alf1p = unidade('alf1p','Alfabeto','EF01LP04, EF01LP07, EF01LP11',1,[
    passo('BOLA começa com B. B e b são a mesma letra.',D.fig('bola')+D.letras('BOLA',0)),
    passo('A letra pode ser maiúscula ou minúscula.',D.leitura('B b · D d · P p'))
  ],l=>{
    const w=pick(BANCO.filter(w=>['bola','dado','pato','gato','mala','sapo','lata','foca'].includes(w.nome))), c=w.nome[0];
    if(l===4) return questao('Qual nome começa com a letra destacada?',{pic:D.letras(c.toUpperCase(),0),opts:figuras(w.nome,n=>n[0]!==c),ans:w.nome,cls:'cenas',ok:w.nome.toUpperCase(),dica:`${w.nome.toUpperCase()} começa com ${c.toUpperCase()}.`,ajuda:D.letras(w.nome,0)});
    const p=l===2?'Qual é a maiúscula da letra destacada?':'Qual é a primeira letra do nome do desenho?';
    return questao(p,{pic:l===2?D.leitura(c):D.fig(w.nome)+(l===1?D.letras(w.nome,0):''),opts:txt3(c.toUpperCase(),['B','D','P','G','M','S','L','F']),ans:c.toUpperCase(),cls:'txt',ok:`${c.toUpperCase()} e ${c}: a mesma letra.`,dica:`${w.nome.toUpperCase()} começa com ${c.toUpperCase()}.`,ajuda:D.letras(w.nome,0)});
  });


  /* M1 · CFP1 B2 p.6–8. */
  const vog1p = unidade('vog1p','Vogais','EF01LP07, EF01LP08',1,[
    passo('UVA começa com U.',D.fig('uva')+D.letras('UVA',0)),
    passo('A, E, I, O e U são vogais.',D.palavra(['A','E','I','O','U']))
  ],l=>{
    const w=pick(BANCO.filter(w=>['abelha','elefante','ilha','ovo','uva','urso','anel'].includes(w.nome))), c=w.nome[0];
    if(l===4) return questao('Qual nome começa com a vogal destacada?',{pic:D.letras(c,0),opts:figuras(w.nome,n=>'aeiou'.includes(n[0])&&n[0]!==c),ans:w.nome,cls:'cenas',ok:w.nome.toUpperCase(),dica:`${w.nome.toUpperCase()} começa com ${c.toUpperCase()}.`,ajuda:D.letras(w.nome,0)});
    return questao(l===3?'Complete o nome com a primeira vogal.':'Qual é a primeira vogal do nome do desenho?',{pic:D.fig(w.nome)+(l===3?D.leitura('_'+w.nome.slice(1).toUpperCase()):''),opts:txt3(c,['a','e','i','o','u']),ans:c,cls:'txt',ok:w.nome.toUpperCase(),dica:`A primeira letra de ${w.nome.toUpperCase()} é ${c.toUpperCase()}.`,ajuda:D.letras(w.nome,0)});
  });


  /* M1 · CFP1 B2 p.7–8. Falas originais, nenhuma depende de ouvir. */
  const JUNCOES=[
    {v:'ai',frase:'AI! PISEI NO ESPINHO!',lacuna:'__! PISEI NO ESPINHO!'},
    {v:'ei',frase:'EI, TUCA! OLHE AQUI!',lacuna:'__, TUCA! OLHE AQUI!'},
    {v:'oi',frase:'OI, BIA! TUDO BEM?',lacuna:'__, BIA! TUDO BEM?'},
    {v:'au',frase:'AU! O CACHORRO LATIU.',lacuna:'__! O CACHORRO LATIU.'},
    {v:'eu',frase:'EU SOU TUCA.',lacuna:'__ SOU TUCA.'}
  ];
  const vjn1p = unidade('vjn1p','Junções de vogais','EF01LP05, EF01LP08',1,[
    passo('O e I juntos formam OI.',D.palavra(['O','I'])+D.balao('OI, BIA!')),
    passo('Observe estas vogais juntas.',D.palavra(['ai','ei','oi','au','eu']))
  ],l=>{
    const w=pick(JUNCOES), todas=JUNCOES.map(x=>x.v);
    if(l===3){
      const ans=w.v[1];
      return questao('Qual vogal completa a fala?',{pic:D.balao(w.frase.replace(w.v.toUpperCase(),w.v[0].toUpperCase()+'_')),opts:txt3(ans,['a','e','i','o','u']),ans,cls:'txt',ok:w.frase,dica:`As duas vogais são ${w.v[0].toUpperCase()} e ${w.v[1].toUpperCase()}.`,ajuda:D.palavra([...w.v])});
    }
    if(l===4){
      const outras=shuffle(JUNCOES.filter(x=>x.v!==w.v)).slice(0,2);
      return questao('Qual fala começa com a junção destacada?',{pic:D.palavra([w.v],0),opts:shuffle([w,...outras]).map(x=>O(x.v,x.frase)),ans:w.v,cls:'txt',ok:w.frase,dica:'Leia as duas primeiras letras de cada fala.',ajuda:D.palavra([...w.v])});
    }
    const p=l===1?'Qual junção estas duas vogais formam?':'Qual junção aparece no começo da fala?';
    const pic=l===1?D.palavra([...w.v]):D.balao(w.frase);
    return questao(p,{pic,opts:txt3(w.v,todas),ans:w.v,cls:'txt',ok:w.frase,dica:`Junte ${w.v[0].toUpperCase()} com ${w.v[1].toUpperCase()}: ${w.v.toUpperCase()}.`,ajuda:D.palavra([...w.v])});
  });


  /* M1 · CFP1 B1 p.4. Inclui K, W e Y. */
  const ALFABETO='ABCDEFGHIJKLMNOPQRSTUVWXYZ';
  const ord1p = unidade('ord1p','Ordem do alfabeto','EF01LP10',1,[
    passo('As letras têm uma ordem: A, B, C, D.',D.palavra(['A','B','C','D'])),
    passo('Depois de B vem C. Antes de C vem B.',D.palavra(['A','B','C','D'],2))
  ],l=>{
    const i=pick(l===1?[0,1,2,3,4]:Array.from({length:l===4?23:24},(_,j)=>j+1));
    const ans=ALFABETO[l===3?i-1:i+1];
    const p=l===3?`Qual letra vem antes de ${ALFABETO[i]}?`:l===4?`Qual letra fica entre ${ALFABETO[i]} e ${ALFABETO[i+2]}?`:`Qual letra vem depois de ${ALFABETO[i]}?`;
    return questao(p,{pic:l===1?D.palavra([...ALFABETO.slice(i,i+3)],-1,1):l===4?D.palavra([ALFABETO[i],'?',ALFABETO[i+2]]):D.letras(ALFABETO[i]),opts:txt3(ans,[...ALFABETO.slice(Math.max(0,i-2),i+4)]),ans,cls:'txt',ok:`A ordem é ${[...ALFABETO.slice(Math.max(0,i-1),i+3)].join(' · ')}.`,dica:'Siga as letras na ordem do alfabeto.',ajuda:D.palavra([...ALFABETO.slice(Math.max(0,i-1),i+3)])});
  });
  MOD(1,'Módulo 1 · Letras e vogais',[alf1p,vog1p,vjn1p,ord1p],'por');


  /* M2 · CFP1 B3 p.9. Palmas no Conheça; contagem com teclado numérico. */
  const sil1p = unidade('sil1p','Palavra tem sílabas','EF01LP06',2,[
    passo('Fale BOLA devagar: BO · LA. Bata uma palma por parte.',D.fig('bola')+D.palavra(['bo','la'])),
    passo('BO · LA tem duas partes: duas sílabas.',D.palavra(['bo','la'])+D.bolinhas(2))
  ],l=>{
    const nomes=l===1?['bola','dado','pato','mala']:l===2?['casa','banana','janela','sapo','tatu']:l===3?['boneca','telefone','elefante','jacaré','girafa']:['sol','pão','coração','avião','helicóptero','hipopótamo'];
    const w=pick(BANCO.filter(w=>nomes.includes(w.nome)));
    const p=`Quantas sílabas tem ${w.nome.toUpperCase()}?`;
    return {t:'conta',p,s:p,pic:D.fig(w.nome,105)+(l===1?D.palavra(w.sil):''),eq:'{?}',ans:w.sil.length,ok:`${w.sil.join(' · ').toUpperCase()}: ${w.sil.length} sílabas.`,dica:'Fale devagar e conte uma palma por sílaba.',ajuda:D.palavra(w.sil)};
  });


  /* M2 · CFP1 B3 p.9–12. */
  const fb1p=familia('fb1p', 'Família B', 2, ["ba","be","bi","bo","bu"], ["bo-la","ba-na-na","be-bê","bi-co","bu-le","bo-ne-ca"], 'B3 p.9–12');
  


  /* M2 · CFP1 B3 p.12–14. */
  const fc1p=familia('fc1p', 'Família C', 2, ["ca","co","cu"], ["ca-sa","co-po","cu-bo","ca-va-lo"], 'B3 p.12–14');
  


  /* M2 · CFP1 B3 p.15. */
  const fd1p=familia('fd1p', 'Família D', 2, ["da","de","di","do","du"], ["da-do","de-do","di-nhei-ro","do-mi-nó","du-en-de"], 'B3 p.15');
  MOD(1,'Módulo 2 · Sílabas e as primeiras famílias',[sil1p,fb1p,fc1p,fd1p],'por');


  /* M3 · CFP1 B4 p.16–17. */
  const ff1p=familia('ff1p', 'Família F', 3, ["fa","fe","fi","fo","fu"], ["fa-ca","fo-ca","fi-ta","fo-go"], 'B4 p.16–17');
  


  /* M3 · CFP1 B4 p.18–20. */
  const fg1p=familia('fg1p', 'Família G', 3, ["ga","go","gu"], ["ga-to","go-ta","ga-lo"], 'B4 p.18–20');
  


  /* M3 · CFP1 B4 p.20–22. */
  const fj1p=familia('fj1p', 'Família J', 3, ["ja","je","ji","jo","ju"], ["ja-ne-la","je-gue","ji-pe","jo-a-ni-nha","ju-ba","ja-ca-ré"], 'B4 p.20–22');
  


  /* M3 · CFP1 B5 p.23–24. */
  const fl1p=familia('fl1p', 'Família L', 3, ["la","le","li","lo","lu"], ["la-ta","le-ão","lu-pa","lu-a","li-vro"], 'B5 p.23–24');
  MOD(1,'Módulo 3 · Famílias F, G, J, L',[ff1p,fg1p,fj1p,fl1p],'por');


  /* M4 · CFP1 B5 p.25–27. */
  const fm1p=familia('fm1p', 'Família M', 4, ["ma","me","mi","mo","mu"], ["ma-la","me-sa","mi-lho","mo-la","mu-ro"], 'B5 p.25–27');
  


  /* M4 · CFP1 B5 p.28–30. */
  const fn1p=familia('fn1p', 'Família N', 4, ["na","ne","ni","no","nu"], ["na-vi-o","nu-vem","na-riz","ni-nho"], 'B5 p.28–30');
  


  /* M4 · CFP1 B6 p.31–32. */
  const fp1p=familia('fp1p', 'Família P', 4, ["pa","pe","pi","po","pu"], ["pa-to","pe-ra","pi-pa","po-te","pu-dim"], 'B6 p.31–32');
  


  /* M4 · CFP1 B6 p.33–34. */
  const fr1p=familia('fr1p', 'R no começo', 4, ["ra","re","ri","ro","ru"], ["ra-to","re-de","ro-da","rá-di-o"], 'B6 p.33–34');
  MOD(1,'Módulo 4 · Famílias M, N, P, R',[fm1p,fn1p,fp1p,fr1p],'por');


  /* M5 · CFP1 B6 p.35–36. */
  const fs1p=familia('fs1p', 'Família S', 5, ["sa","se","si","so","su"], ["sa-po","se-lo","si-no","so-pa"], 'B6 p.35–36');
  


  /* M5 · CFP1 B7 p.37–41. */
  const ft1p=familia('ft1p', 'Famílias T e V', 5, ["ta","te","ti","to","tu","va","ve","vi","vo","vu"], ["ta-tu","te-le-fo-ne","ti-jo-lo","to-ma-te","tu-ca-no","va-ca","ve-la","vi-o-li-no","vul-cão"], 'B7 p.37–41');
  


  /* M5 · CFP1 B7. */
  const fx1p=familia('fx1p', 'Família X', 5, ["xa","xe","xi","xo","xu"], ["xa-drez","xí-ca-ra","xa-ro-pe"], 'B7');
  


  /* M5 · CFP1 B7. */
  const fz1p=familia('fz1p', 'Família Z', 5, ["za","ze","zi","zo","zu"], ["ze-bra","zí-per","zan-gão"], 'B7');
  MOD(1,'Módulo 5 · Famílias S, T, V, X, Z',[fs1p,ft1p,fx1p,fz1p],'por');


  /* M6 · CFP1 B9 p.47–49. Nomes fictícios para estudar K, W, Y. */
  const NOMES_KWY=['Kauê','Karina','Wesley','William','Yara','Yasmin'];
  const kwy1p=unidade('kwy1p','K, W e Y em nomes','EF01LP10, EF01LP11',6,[
    passo('K, W e Y também fazem parte do alfabeto.',D.palavra(['K','W','Y'])),
    passo('Veja nomes que começam com essas letras.',D.leitura('Kauê · Wesley · Yara'))
  ],l=>{
    const nome=pick(NOMES_KWY), c=nome[0];
    if(l===4){const letras=['K','W','Y'], alvo=pick(letras), ops=letras.map(x=>pick(NOMES_KWY.filter(n=>n[0]===x)));const ans=ops.find(x=>x[0]===alvo);return questao(`Qual nome começa com ${alvo}?`,{opts:shuffle(ops).map(x=>O(x,x)),ans,cls:'txt',ok:ans,dica:`Observe a primeira letra: ${alvo}.`,ajuda:D.letras(alvo)});}
    const p=l===1?`Qual é a primeira letra de ${nome}?`:l===2?'Qual maiúscula combina com a minúscula?':`Complete o nome ${nome}.`;
    return questao(p,{pic:l===2?D.leitura(c.toLowerCase()):l===3?D.leitura('_'+nome.slice(1)):D.letras(nome,0),opts:txt3(c,['K','W','Y']),ans:c,cls:'txt',ok:`${nome} começa com ${c}.`,dica:`Maiúscula e minúscula: ${c} e ${c.toLowerCase()}.`,ajuda:D.letras(nome,0)});
  });


  /* M6 · CFP1 B10 p.50–51. */
  const fh1p=ortografia('fh1p', 'H no começo', 6, [["he-li-cóp-te-ro","he",["e","re"]],["hi-po-pó-ta-mo","hi",["i","ri"]]], "Em HELICÓPTERO, o H inicial não tem som.");
  


  /* M6 · CFP1 B11 p.52–56. */
  const cc1p=ortografia('cc1p', 'CE, CI e cedilha', 6, [["ce-nou-ra","ce",["se","çe"]],["ci-da-de","ci",["si","çi"]],["la-ço","ço",["so","co"]],["po-ço","ço",["so","co"]],["a-çú-car","çú",["sú","tú"]],["ta-ça","ça",["sa","ca"]],["a-çu-ca-rei-ro","çu",["su","tu"]]], "CENOURA começa com CE. LAÇO tem Ç.");
  


  /* M6 · CFP1 B12 p.57–60. */
  const qu1p=ortografia('qu1p', 'QUA, QUE e QUI', 6, [["qua-dro","qua",["ca","cua"]],["quei-jo","que",["ce","qe"]],["qui-a-bo","qui",["ci","qi"]],["a-quá-rio","quá",["cá","cuá"]]], "QUADRO tem QUA. QUEIJO começa com QUE.");
  MOD(1,'Módulo 6 · Letras especiais',[kwy1p,fh1p,cc1p,qu1p],'por');


  /* M7 · CFP1 B13 p.61–64. */
  const gg1p=ortografia('gg1p', 'GE, GI, GUE e GUI', 7, [["ge-lo","ge",["je","gue"]],["gi-ra-fa","gi",["ji","gui"]],["fo-gue-te","gue",["ge","güe"]],["gui-tar-ra","gui",["gi","güi"]]], "Compare GELO e FOGUETE: GE e GUE.");
  


  /* M7 · CFP1 B14 p.65–69. */
  const rr1p=ortografia('rr1p', 'R, RR e R no fim da sílaba', 7, [["car-ro","rr",["r","l"]],["a-ra-ra","r",["rr","l"]],["por-ta","or",["ro","o"]],["ár-vo-re","ár",["rá","á"]],["li-vro","r",["rr","l"]]], "CARRO tem RR. ARARA tem R entre vogais.");
  


  /* M7 · CFP1 B16 p.70–72. */
  const ss1p=ortografia('ss1p', 'S e SS', 7, [["pás-sa-ro","ss",["s","ç"]],["os-so","ss",["s","ç"]],["vas-sou-ra","ss",["s","ç"]],["ro-sa","s",["ss","z"]],["ca-sa","s",["ss","z"]]], "ROSA tem um S. OSSO tem dois: SS.");
  


  /* M7 · CFP1 B17 p.73–80. */
  const dg1p=ortografia('dg1p', 'CH, NH e LH', 7, [["cha-ve","ch",["x","c"]],["chi-ne-lo","ch",["x","c"]],["ni-nho","nh",["n","lh"]],["fo-lha","lh",["l","nh"]],["co-e-lho","lh",["l","nh"]]], "CHAVE, NINHO e FOLHA têm CH, NH e LH.");
  MOD(1,'Módulo 7 · Dois sons, duas letras',[gg1p,rr1p,ss1p,dg1p],'por');


  /* M8 · CFP1 B19 p.83–87. */
  const nas1p=ortografia('nas1p', 'Sons nasais', 8, [["lâm-pa-da","âm",["ân","ã"]],["tam-pa","am",["an","ã"]],["pen-te","en",["em","e"]],["tin-ta","in",["im","i"]],["con-cha","on",["om","o"]],["an-ta","an",["am","a"]],["em-pa-da","em",["en","e"]],["ca-rim-bo","im",["in","i"]],["bom-bom","om",["on","o"]],["um-bi-go","um",["un","u"]],["mun-do","un",["um","u"]]], "Antes de P e B, usamos M: TAMPA.");
  


  /* M8 · CFP1 B20 p.88–89. */
  const til1p=ortografia('til1p', 'O til', 8, [["pão","ão",["ao","am"]],["ma-çã","ã",["a","an"]],["li-mão","ão",["ao","am"]],["mãe","ãe",["ae","ai"]],["a-vi-ão","ão",["ao","am"]],["a-vi-ões","ões",["oes","ãos"]],["le-ões","ões",["oes","ãos"]]], "O til marca o som nasal: PÃO, MAÇÃ, MÃE.");
  


  /* M8 · CFP1 B20 p.90–91. */
  const al1p=ortografia('al1p', 'AL, EL, IL, OL e UL', 8, [["al-fa-ce","al",["au","a"]],["a-nel","el",["eu","e"]],["fu-nil","il",["iu","i"]],["sol","ol",["ou","o"]],["pul-ga","ul",["u","lu"]]], "ANEL termina com L. Veja também SOL e FUNIL.");
  


  /* M8 · CFP1 B18 p.81–82. Som relacionado a referências escritas e figuras.
     Nenhuma classificação depende exclusivamente de escutar. */
  const XSONS=[
    {nome:'xícara',ref:'chave',som:'CH',pal:'XÍCARA'},
    {nome:'táxi',ref:'táxi',som:'KS',pal:'TÁXI'},
    {nome:'exame',ref:'zebra',som:'Z',pal:'EXAME'}
  ];
  const sx1p=unidade('sx1p','Sons do X','EF01LP08, EF01LP13',8,[
    passo('Em XÍCARA, X tem o som de CH em CHAVE.',D.fig('xícara')+D.leitura('XÍCARA · CHAVE')),
    passo('Em TÁXI, X soa como KS. Em EXAME, soa como Z.',D.leitura('TÁXI → KS · EXAME → Z')),
    passo('Esta imagem mostra um exame de raio X.',D.fig('exame')+D.leitura('EXAME'))
  ],l=>{
    const w=pick(XSONS), p=l===1?`Toque em ${w.pal}. O X tem som de ${w.som}.`:l===2?`Qual nome tem X com som de ${w.som}?`:l===3?(w.som==='KS'?'Qual nome tem X com dois sons: K e S?':`Qual nome tem X com o som de ${w.som} em ${w.ref.toUpperCase()}?`):`Leia e toque no desenho de ${w.pal}.`;
    return questao(p,{opts:shuffle(XSONS.map(x=>x.nome==='exame'?O(x.nome,D.fig(x.nome,110)+'<small>exame de raio X</small>',x.nome):desenho(x.nome))),ans:w.nome,cls:'cenas',ok:`${w.pal}: X com som de ${w.som}.`,dica:`${w.pal} tem X com som de ${w.som}.`,ajuda:D.leitura('XÍCARA → CH · TÁXI → KS · EXAME → Z')});
  });
  MOD(1,'Módulo 8 · Sons nasais e do X',[nas1p,til1p,al1p,sx1p],'por');


  /* M9 · CFP1 B21 p.92–94. */
  const bl1p=ortografia('bl1p', 'BL, CL, FL, GL e PL', 9, [["blu-sa","bl",["b","br"]],["cli-pe","cl",["c","cr"]],["flor","fl",["f","fr"]],["glo-bo","gl",["g","gr"]],["plan-ta","pl",["p","pr"]]], "Em BLUSA, B e L ficam juntos na mesma sílaba.");


  /* M9 · CFP1 B21 p.94–96. */
  const br1p=ortografia('br1p', 'BR, CR, DR, FR, GR, PR e TR', 9, [["bró-co-lis","br",["b","bl"]],["cra-vo","cr",["c","cl"]],["dra-gão","dr",["d","dl"]],["fral-da","fr",["f","fl"]],["gri-lo","gr",["g","gl"]],["pra-to","pr",["p","pl"]],["trem","tr",["t","tl"]]], "Em PRATO, P e R ficam juntos na mesma sílaba.");


  /* M9 · EF01LP12. Frases próprias; espaços, não sílabas, separam palavras. */
  const FRASES=[['BIA PULA.','LÉO RI.'],['O GATO DORME.','A BOLA ROLA.','O SAPO PULA.'],['A BONECA É DA BIA.','O PATO NADA NA ÁGUA.'],['A BOLA DE BIA É AZUL.','LÉO VIU UM GATO NA JANELA.']];
  const fra1p=unidade('fra1p','Palavras na frase','EF01LP12',9,[
    passo('Na frase, um espaço separa cada palavra.',D.leitura('O GATO DORME.')),
    passo('O GATO DORME tem três palavras. O ponto não é uma palavra.',D.palavra(['O','GATO','DORME.']))
  ],l=>{
    const frase=pick(FRASES[l-1]), palavras=frase.split(' '), p='Quantas palavras tem esta frase?';
    return {t:'conta',p,s:p,pic:l===1?D.palavra(palavras):D.leitura(frase),eq:'{?}',ans:palavras.length,ok:`São ${palavras.length} palavras, separadas por espaços.`,dica:'Conte os grupos separados por espaços. Não conte o ponto.',ajuda:D.palavra(palavras)};
  });


  /* M9 · EF01LP14. Intenção explícita na tela evita respostas ambíguas. */
  const FALAS=[
    {f:'O GATO DORMIU',s:'.',tipo:'contar algo',nome:'ponto final'},
    {f:'BIA TEM UMA BOLA',s:'.',tipo:'contar algo',nome:'ponto final'},
    {f:'ONDE ESTÁ A PIPA',s:'?',tipo:'fazer uma pergunta',nome:'ponto de interrogação'},
    {f:'VOCÊ VIU O GATO',s:'?',tipo:'fazer uma pergunta',nome:'ponto de interrogação'},
    {f:'QUE FLOR LINDA',s:'!',tipo:'mostrar admiração',nome:'ponto de exclamação'},
    {f:'VIVA, GANHAMOS',s:'!',tipo:'mostrar alegria',nome:'ponto de exclamação'}
  ];
  const pon1p=unidade('pon1p','Pontuação','EF01LP14',9,[
    passo('O ponto final termina uma frase que conta algo.',D.balao('A BOLA ROLOU.')),
    passo('O ponto de interrogação marca uma pergunta.',D.balao('ONDE ESTÁ A BOLA?')),
    passo('O ponto de exclamação pode mostrar alegria ou admiração.',D.balao('QUE BOLA LINDA!'))
  ],l=>{
    const f=pick(FALAS), p=l===1?`Para ${f.tipo}, use ${f.nome}. Toque no sinal.`:l===2?`Qual é o ${f.nome}?`:`Tuca quer ${f.tipo}. Qual sinal completa a fala?`;
    return questao(p,{pic:D.balao(f.f+(l===1?f.s:' __')),opts:shuffle(['.','?','!']).map(x=>O(x,`<span style="font-size:calc(40px*var(--z))">${x}</span>`)),ans:f.s,cls:'mini',ok:`${f.f}${f.s} — ${f.nome}.`,dica:`Para ${f.tipo}, usamos ${f.nome}.`,ajuda:'. conta · ? pergunta · ! exclama'});
  });
  MOD(1,'Módulo 9 · Encontros e frases',[bl1p,br1p,fra1p,pon1p],'por');

});

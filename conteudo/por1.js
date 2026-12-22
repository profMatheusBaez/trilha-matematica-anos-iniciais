/* Língua Portuguesa · 1º ano (alfabetização). Plano: docs/PLANO-PORTUGUES.md, seção 3. Quadros e padrões em letras.js.
   Quem está aprendendo a ler lê pouco: palavras em maiúsculas, frases curtas e resposta quase sempre em figura.
   Palavras: 'ga-li-nha' (sílabas). '1:pei-xe' = a sílaba estudada é a segunda. FIG liga o nome à figura quando o nome dela é outro. */
window.TRILHA_CONTEUDO.push(api => {
  const {U,MOD,D,pick,shuffle,rnd} = api, R = api.POR, a = 1;
  const {q,OT,sil,tres,texto,intro,lacuna} = R, M = s => s.toUpperCase();
  const FIG = {'balão':'balao','fogão':'fogao','vaso':'vaso_barro'};
  const palavra = t => { const [i,s] = t.includes(':') ? t.split(':') : ['0',t]; const p=s.split('-'), n=p.join(''); return {n,N:M(n),s:p,S:p.map(M),i:+i,alvo:M(p[+i]),f:FIG[n]||n}; };
  const pal = t => t.split(' ').map(palavra);
  const fig = (w,nome) => ({v:w.n,h:D.cie(w.f,150)+(nome?`<small>${w.N}</small>`:''),a:w.n});
  const figuras = (w,outros,nome) => shuffle([w,...shuffle(outros).slice(0,2)]).map(y=>fig(y,nome));
  const placa = (w,...s) => D.cie(w.f,140)+sil(...s);
  const unidade = (m,id,title,bncc,regras,gen) => U({ano:a,id,title,bncc,color:R.cores[m-1],intro:intro(regras),gen});
  const letras = w => [...w.N], VOGAIS=['A','E','I','O','U'], ABC=[...'ABCDEFGHIJKLMNOPQRSTUVWXYZ'];
  const BANCO = pal('bo-la ba-na-na bo-ne-ca bu-le ca-sa co-po cu-bo da-do de-do fa-ca fo-ca fo-go ga-to ga-lo ja-ne-la ji-pe la-ta lu-a lu-pa ma-la me-sa mi-lho na-vi-o nu-vem pa-to pe-ra pi-pa ra-to ro-da sa-po si-no ta-tu to-ma-te va-ca ve-la ze-bra');

  /* ---------- Módulo 1 · Letras e vogais ---------- */
  const INI = pal('bo-la da-do pa-to ga-to ma-la sa-po la-ta fo-ca ra-to ta-tu va-ca ca-sa ja-ne-la na-vi-o ze-bra');
  const alf1p = unidade(1,'alf1p','Alfabeto','EF01LP04, EF01LP07, EF01LP11',[
    ['Toda palavra tem letras','BOLA começa com a letra B.',D.cie('bola',140)+sil([...'BOLA'],0)],
    ['Grande e pequena','Cada letra tem uma forma maiúscula e uma minúscula.',sil(['B b','D d','P p'])]
  ],l=>{
    const w=pick(INI), c=w.N[0], outras=INI.map(x=>x.N[0]), ok=`${w.N} começa com ${c}.`;
    if (l===1) return q(`Qual é a primeira letra de ${w.N}?`,{pic:placa(w,letras(w)),opts:tres(c,letras(w),2).map(OT),ans:c,cls:'txt curto',ok,dica:ok,ajuda:'A primeira letra é a que vem antes de todas.'});
    if (l===2) { const m=c.toLowerCase(); return q('Qual é a minúscula desta letra?',{pic:placa(w,[c],0),opts:tres(m,outras.map(x=>x.toLowerCase()),3).map(OT),ans:m,cls:'txt curto',ok:`${c} e ${m} são a mesma letra.`,dica:`${c} de ${w.N}: ${m} de ${w.n}.`}); }
    if (l===3) return q('Que letra falta no nome da figura?',{pic:placa(w,letras(w),-1,0),opts:tres(c,outras,3).map(OT),ans:c,cls:'txt curto',ok,dica:ok});
    return q(`Qual figura tem o nome começado por ${c}?`,{opts:figuras(w,INI.filter(x=>x.N[0]!==c)),ans:w.n,cls:'figs',ok,dica:ok});
  });

  const VOG = pal('a-be-lha a-ra-ra a-vi-ão e-le-fan-te es-ca-da es-tre-la i-lha i-gre-ja o-vo os-so u-va ur-so um-bi-go');
  const vog1p = unidade(1,'vog1p','Vogais','EF01LP07, EF01LP08',[
    ['As cinco vogais','A, E, I, O, U.',sil(VOGAIS)],
    ['Elas começam palavras','ABELHA começa com A. UVA começa com U.',D.cie('uva',140)+sil([...'UVA'],0)]
  ],l=>{
    const w=pick(VOG), c=w.N[0], ok=`${w.N} começa com ${c}.`, dica='As vogais são A, E, I, O e U.';
    if (l===1) return q(`Com que vogal começa ${w.N}?`,{pic:placa(w,letras(w)),opts:tres(c,VOGAIS,2).map(OT),ans:c,cls:'txt curto',ok,dica:ok,ajuda:dica});
    if (l===2) return q('Que vogal falta no nome da figura?',{pic:placa(w,letras(w),-1,0),opts:tres(c,VOGAIS,3).map(OT),ans:c,cls:'txt curto',ok,dica:ok});
    if (l===3) return q('Qual destas letras é uma vogal?',{pic:placa(w,letras(w)),opts:tres(c,['B','C','D','F','L','M','P','R','S','T'],3).map(OT),ans:c,cls:'txt curto',ok:`${c} é uma vogal.`,dica});
    return q(`Qual figura tem o nome começado por ${c}?`,{opts:figuras(w,VOG.filter(x=>x.N[0]!==c)),ans:w.n,cls:'figs',ok,dica:ok});
  });

  // fala com espaço, junção certa e duas que não cabem na fala
  const FALAS = [['Bia','___, LÉO! TUDO BEM?','OI',['AU','EU']],['Léo','___! BATI O DEDO!','AI',['OI','EU']],['Ana','___ GOSTO DE BOLO.','EU',['AI','OI']],['Davi','O CÃO FAZ ___, ___!','AU',['EU','OI']],['Nina','___! QUE GELO FRIO!','UI',['AU','EU']],['Caio','___ SOU O CAIO.','EU',['UI','AU']]];
  const JUN = [['pei-xe','EI'],['quei-jo','EI'],['ca-dei-ra','EI'],['cai-xa','AI'],['te-sou-ra','OU'],['vas-sou-ra','OU'],['de-grau','AU'],['cha-péu','ÉU']].map(([t,j])=>({...palavra(t),j}));
  const vjn1p = unidade(1,'vjn1p','Junções de vogais','EF01LP05, EF01LP08',[
    ['Duas vogais juntas','O com I forma OI.',['Bia','OI, LÉO!']],
    ['Dentro das palavras','Em PEIXE, as vogais E e I estão juntas.',D.cie('peixe',140)+sil(['P','EI','XE'],1)]
  ],l=>{
    const CENA={AI:'caixa',EI:'peixe',OI:'amigos',AU:'cachorro',EU:'crianca',OU:'tesoura',UI:'gelo'}, js=Object.keys(CENA);
    if (l===1) { const j=pick(js), ok=`${j[0]} com ${j[1]} forma ${j}.`; return q(`Junte ${j[0]} e ${j[1]}. O que forma?`,{pic:D.cie(CENA[j],140)+sil([j[0],'+',j[1]]),opts:shuffle([j,j[1]+j[0]]).map(OT),ans:j,cls:'txt curto',ok,dica:ok,ajuda:`Comece pela letra ${j[0]}.`}); }
    if (l===2) { const [f,t,j,e]=pick(FALAS), cheia=t.replaceAll('___',j); return q('O que completa a fala?',{pic:texto(f,t),opts:tres(j,e,3).map(OT),ans:j,cls:'txt curto',ok:cheia,dica:`Leia assim: ${cheia}`},t); }
    const w=pick(JUN), k=w.N.indexOf(w.j), ok=`${w.N} tem ${w.j}.`;
    if (l===3) return q('Que vogais faltam no nome da figura?',{pic:placa(w,[w.N.slice(0,k),'?',w.N.slice(k+2)].filter(Boolean),-1,1),opts:tres(w.j,js.filter(x=>x!=='EU'),3).map(OT),ans:w.j,cls:'txt curto',ok,dica:ok});
    return q(`Qual figura tem ${w.j} no nome?`,{opts:figuras(w,JUN.filter(x=>x.j!==w.j),true),ans:w.n,cls:'figs',ok,dica:ok});
  });

  const ord1p = unidade(1,'ord1p','Ordem do alfabeto','EF01LP10',[
    ['As letras têm uma ordem','A, B, C, D, E… sempre nessa ordem.',sil(['A','B','C','D','E'])],
    ['Antes e depois','Depois de B vem C. Antes de B vem A.',sil(['A','B','C'],1)]
  ],l=>{
    const i=rnd(0,l===1?6:23), t=ABC.slice(i,i+3), vaga=l===3?1:l===4?0:2, c=t[vaga], perto=ABC.slice(Math.max(0,i-2),i+5).filter(x=>!t.includes(x)), ok=`A ordem é ${t.join(', ')}.`;
    const p=l===3?`Que letra fica entre ${t[0]} e ${t[2]}?`:l===4?`Que letra vem logo antes de ${t[1]}?`:`Que letra vem logo depois de ${t[1]}?`;
    return q(p,{pic:D.cie('trem',130)+sil(t,-1,vaga),opts:tres(c,perto,l===1?2:3).map(OT),ans:c,cls:'txt curto',ok,dica:`Diga o alfabeto: ${ABC.slice(Math.max(0,i-2),i+3).join(', ')}.`,ajuda:l===1?'A, B, C, D, E, F, G, H, I.':''});
  });
  MOD(1,'Módulo 1 · Letras e vogais',[alf1p,vog1p,vjn1p,ord1p],'por');

  /* ---------- Módulos 2 a 5 · Famílias de sílabas ---------- */
  const semAcento = s => s.normalize('NFD').replace(/[\u0300\u0301\u0302]/g,'').normalize('NFC');
  function familia(m,id,title,L,t,o={}) {
    const P=pal(t), v=o.vogais||VOGAIS, mostra=L.map(x=>v.map(y=>x+y)), [e,e2]=P;
    const daFamilia = w => mostra.find(x=>x[0][0]===w.alvo[0]).filter(x=>x!==semAcento(w.alvo));
    const trocas = w => ['B','D','F','L','M','P','R','S','T','V'].filter(x=>x!==w.alvo[0]).map(x=>x+w.alvo.slice(1));
    return unidade(m,id,title,'EF01LP05, EF01LP08, EF01LP09, EF12LP01',[
      [`A família do ${L.join(' e do ')}`,L.length>1?'Cada letra se junta às vogais.':`${L[0]} se junta às vogais e forma sílabas.`,mostra.map(x=>sil(x)).join('')],
      [`${e.N} e ${e2.N}`,`${e.N} tem ${e.alvo}. ${e2.N} tem ${e2.alvo}.`,`<div class="trio"><div>${placa(e,e.S,e.i)}</div><div>${placa(e2,e2.S,e2.i)}</div></div>`]
    ],l=>{
      const w=pick(P), ok=`${w.S.join('-')}. ${w.N} tem ${w.alvo}.`, sem=l=>l.filter(x=>x.n!==w.n&&!x.S.map(semAcento).includes(semAcento(w.alvo)));
      if (l===1) return q(`Qual nome tem a sílaba ${w.alvo}?`,{pic:sil([w.alvo],0),opts:figuras(w,sem(BANCO),true),ans:w.n,cls:'figs',ok,dica:ok,ajuda:`Procure as letras ${[...w.alvo].join(' e ')} juntas.`});
      if (l===2) return q(w.i?`Que sílaba aparece em ${w.N}?`:`Qual é a primeira sílaba de ${w.N}?`,{pic:placa(w,[w.N]),opts:tres(w.alvo,daFamilia(w),3).map(OT),ans:w.alvo,cls:'txt curto',ok,dica:ok});
      if (l===3) return q('Que sílaba falta no nome da figura?',{pic:placa(w,w.S,-1,w.i),opts:shuffle([w.alvo,pick(daFamilia(w)),pick(trocas(w))]).map(OT),ans:w.alvo,cls:'txt curto',ok,dica:ok});
      const perto=P.filter(x=>x!==w);
      return q('Leia e toque na figura certa.',{pic:sil([w.N]),opts:figuras(w,perto),ans:w.n,cls:'figs',ok,dica:`Leia por partes: ${w.S.join('-')}.`},w.N);
    });
  }

  const CONTA = pal('sol pão flor trem bo-la da-do pa-to ma-la ca-sa sa-po ta-tu pei-xe ba-na-na bo-ne-ca ja-ne-la gi-ra-fa ja-ca-ré ca-va-lo te-le-fo-ne e-le-fan-te bor-bo-le-ta tar-ta-ru-ga');
  const sil1p = unidade(2,'sil1p','Palavra tem sílabas','EF01LP06',[
    ['Fale em partes','Fale BO-LA e bata uma palma em cada parte.',D.cie('bola',140)+sil(['BO','LA'])],
    ['Cada parte é uma sílaba','BO-LA tem 2 sílabas. BA-NA-NA tem 3.',D.cie('banana',140)+sil(['BA','NA','NA'])]
  ],l=>{
    const com=k=>CONTA.filter(w=>w.s.length===k), w=pick(l===1?com(2):l===2?[...com(2),...com(3)]:CONTA), k=w.s.length;
    const ok=`${w.S.join('-')}: ${k} ${k===1?'sílaba':'sílabas'}.`, dica='Fale devagar e bata uma palma em cada parte.';
    if (l===4) return q(`Qual figura tem o nome com ${k} ${k===1?'sílaba':'sílabas'}?`,{opts:figuras(w,CONTA.filter(x=>x.s.length!==k),true),ans:w.n,cls:'figs',ok,dica});
    return {...q(`Quantas sílabas tem ${w.N}?`,{pic:placa(w,l<=2?w.S:[w.N]),eq:'{?}',ans:k,ok,dica,ajuda:l===1?dica:''}),t:'conta'};
  });
  const fb1p = familia(2,'fb1p','Família B',['B'],'bo-la ba-na-na be-bê bo-ne-ca bu-le bo-lo ba-ta-ta ba-lei-a bu-zi-na bi-co');
  const fc1p = familia(2,'fc1p','Família C',['C'],'ca-sa co-po cu-bo ca-va-lo co-bra co-e-lho ca-mi-sa ca-ma co-ru-ja ca-dei-ra',{vogais:['A','O','U']});
  const fd1p = familia(2,'fd1p','Família D',['D'],'da-do de-do di-nhei-ro do-mi-nó du-en-de 2:to-ma-da 2:es-ca-da');
  MOD(1,'Módulo 2 · Sílabas e as primeiras famílias',[sil1p,fb1p,fc1p,fd1p],'por');

  const ff1p = familia(3,'ff1p','Família F',['F'],'fa-ca fo-ca fi-ta fo-go fo-gue-te fo-lha fu-nil fo-gão 2:gi-ra-fa');
  const fg1p = familia(3,'fg1p','Família G',['G'],'ga-to go-ta ga-lo ga-li-nha ga-ra-gem 1:fo-go 1:pul-ga 1:pre-go 2:for-mi-ga',{vogais:['A','O','U']});
  const fj1p = familia(3,'fj1p','Família J',['J'],'ja-ne-la ji-pe je-gue jo-a-ni-nha ja-ca-ré ju-ba 1:quei-jo 2:co-ru-ja 2:be-rin-je-la');
  const fl1p = familia(3,'fl1p','Família L',['L'],'la-ta lu-pa lu-a li-vro li-mão lo-bo le-ão la-ran-ja 1:ga-lo 1:bo-la');
  MOD(1,'Módulo 3 · Famílias F, G, J, L',[ff1p,fg1p,fj1p,fl1p],'por');

  const fm1p = familia(4,'fm1p','Família M',['M'],'ma-la me-sa mi-lho mo-la mu-ro ma-ca-co mi-nho-ca 1:ca-ma 1:to-ma-te');
  const fn1p = familia(4,'fn1p','Família N',['N'],'na-vi-o nu-vem na-riz ni-nho ne-ve 1:si-no 1:bo-ne-ca 1:ja-ne-la 2:tu-ca-no');
  const fp1p = familia(4,'fp1p','Família P',['P'],'pa-to pe-ra pi-pa po-te po-ço pa-ne-la pu-dim pe-na 1:so-pa 1:sa-po');
  const fr1p = familia(4,'fr1p','R no começo',['R'],'ra-to re-de ro-da ro-sa rá-dio re-ló-gio ré-gua');
  MOD(1,'Módulo 4 · Famílias M, N, P, R',[fm1p,fn1p,fp1p,fr1p],'por');

  const fs1p = familia(5,'fs1p','Família S',['S'],'sa-po se-lo si-no so-pa sa-pa-to sa-bo-ne-te se-men-te');
  const ft1p = familia(5,'ft1p','Famílias T e V',['T','V'],'ta-tu va-ca te-le-fo-ne ti-jo-lo to-ma-te tu-ca-no ti-ge-la ve-la vi-o-li-no va-ci-na va-so 1:o-vo 1:u-va');
  const fx1p = familia(5,'fx1p','Família X',['X'],'xa-drez xí-ca-ra xa-ro-pe 1:cai-xa 1:pei-xe');
  const fz1p = familia(5,'fz1p','Família Z',['Z'],'ze-bra zí-per 1:bu-zi-na 1:co-zi-nhar');
  MOD(1,'Módulo 5 · Famílias S, T, V, X, Z',[fs1p,ft1p,fx1p,fz1p],'por');

  /* ---------- Módulos 6 a 9 · Escrita dos sons ----------
     linhas = [palavra, trecho, [trechos errados], 'Frase curta com a palavra.'] */
  function escrita(m,id,title,bncc,regras,linhas,o={}) {
    const P=linhas.map(([t,alvo,err,frase])=>({...palavra(t),alvo:M(alvo),err:err.map(M),frase:M(frase)}));
    for (const w of P) if (!w.N.includes(w.alvo)||!w.frase.includes(w.N)) throw new Error(`${id}: confira ${w.N}`);
    return unidade(m,id,title,bncc,regras,l=>{
      const w=pick(P), k=o.fim?w.N.lastIndexOf(w.alvo):w.N.indexOf(w.alvo), ok=`${w.N} tem ${w.alvo}.`;
      if (l===1) return q(`Qual nome tem ${w.alvo}?`,{pic:sil([w.alvo],0),opts:figuras(w,BANCO.filter(x=>!x.N.includes(w.alvo)),true),ans:w.n,cls:'figs',ok,dica:ok,ajuda:/^(.)\1$/.test(w.alvo)?`Procure duas letras ${w.alvo[0]} juntas.`:`Procure as letras ${[...w.alvo].join(', ').replace(/, (?=[^,]*$)/,' e ')} juntas.`});
      if (l===2) return q(w.alvo.length>1?'O que falta no nome da figura?':'Que letra falta no nome da figura?',{pic:placa(w,[w.N.slice(0,k),'?',w.N.slice(k+w.alvo.length)].filter(Boolean),-1,k?1:0),opts:tres(w.alvo,w.err,3).map(OT),ans:w.alvo,cls:'txt curto',ok,dica:ok});
      if (l===3) return q('Leia. Qual é o nome da figura?',{pic:D.cie(w.f,150),opts:tres(w.N,P.map(x=>x.N),3).map(OT),ans:w.N,cls:'txt',ok,dica:`Leia por partes: ${w.S.join('-')}.`});
      return q('Leia a frase. De que figura ela fala?',{pic:texto('',w.frase),opts:figuras(w,P.filter(x=>x!==w&&!w.frase.includes(x.N))),ans:w.n,cls:'figs',ok:`${w.frase} ${ok}`,dica:`Procure na frase a palavra ${w.S.join('-')}.`},w.frase);
    });
  }

  const NOMES = [['KAUÊ','crianca'],['KARINA','ler'],['KELI','plantar_arvore'],['WESLEY','correr'],['WILLIAN','regar'],['YARA','lavar_maos'],['YASMIN','beber_agua'],['YURI','brincar_tarde']];
  const kwy1p = unidade(6,'kwy1p','K, W e Y em nomes','EF01LP10, EF01LP11',[
    ['Três letras especiais','K, W e Y aparecem em nomes de pessoas.',sil(['K k','W w','Y y'])],
    ['Nomes com essas letras','KAUÊ, WESLEY e YARA.',sil(['KAUÊ','WESLEY','YARA'])]
  ],l=>{
    const [n,f]=pick(NOMES), c=n[0], ok=`${n} começa com ${c}.`, kwy=['K','W','Y'];
    if (l===1) return q(`Com que letra começa ${n}?`,{pic:D.cie(f,140)+sil([...n]),opts:tres(c,kwy,2).map(OT),ans:c,cls:'txt curto',ok,dica:ok,ajuda:'Olhe a primeira letra do nome.'});
    if (l===2) { const m=c.toLowerCase(); return q('Qual é a minúscula desta letra?',{pic:D.cie(f,140)+sil([c],0),opts:tres(m,['k','w','y','h','v','x'],3).map(OT),ans:m,cls:'txt curto',ok:`${c} e ${m} são a mesma letra.`,dica:'As duas têm quase o mesmo desenho.'}); }
    if (l===3) return q(`Que letra falta no nome ${n}?`,{pic:D.cie(f,140)+sil([...n],-1,0),opts:tres(c,kwy,3).map(OT),ans:c,cls:'txt curto',ok,dica:ok});
    const nomes=kwy.map(x=>x===c?n:pick(NOMES.filter(y=>y[0][0]===x))[0]);
    return q(`Qual nome começa com ${c}?`,{pic:D.cie(f,140)+sil([c],0),opts:shuffle(nomes).map(OT),ans:n,cls:'txt',ok,dica:'Compare a primeira letra dos nomes.'});
  });
  const fh1p = escrita(6,'fh1p','H no começo','EF01LP05, EF01LP08',[
    ['O H no começo não tem som','Lemos HORTA como se começasse com O.',D.cie('horta',140)+sil([...'HORTA'],0)],
    ['Mas ele é escrito','HIPOPÓTAMO e HELICÓPTERO também têm H.',['hipopótamo','helicóptero']]
  ],[['hor-ta','ho',['o','ro'],'A horta tem alface.'],['hi-po-pó-ta-mo','hi',['i','ri'],'O hipopótamo nada.'],['he-li-cóp-te-ro','he',['e','re'],'O helicóptero voa.'],['ho-je','ho',['o','ro'],'Hoje eu brinco.']]);
  const cc1p = escrita(6,'cc1p','CE, CI e cedilha','EF01LP05, EF01LP08',[
    ['CE e CI','Aqui o C tem som de S: CEBOLA, CIDADE.',['cebola','cidade']],
    ['O Ç','A cedilha dá som de S ao C: LAÇO, MAÇÃ.',['laço','maçã']]
  ],[['ce-nou-ra','ce',['se','te'],'A cenoura é boa.'],['ce-bo-la','ce',['se','te'],'A cebola tem cheiro.'],['ci-da-de','ci',['si','ti'],'A cidade é grande.'],['la-ço','ço',['so','co'],'O laço é bonito.'],['po-ço','ço',['so','co'],'O poço tem água.'],['ta-ça','ça',['sa','ca'],'A taça caiu.'],['ma-çã','çã',['sã','cã'],'A maçã é doce.'],['pa-lha-ço','ço',['so','co'],'O palhaço ri.']]);
  const qu1p = escrita(6,'qu1p','QUA, QUE e QUI','EF01LP05, EF01LP08',[
    ['Q anda com U','Depois do Q vem sempre o U.',sil(['QUA','QUE','QUI'])],
    ['QUE e QUI','Em QUEIJO e QUIABO, o U não tem som.',['queijo','quiabo']]
  ],[['qua-dro','qua',['ca','gua'],'O quadro é novo.'],['quei-jo','que',['ce','gue'],'O queijo é gostoso.'],['qui-a-bo','qui',['ci','gui'],'O quiabo é verde.'],['es-que-le-to','que',['ce','gue'],'O esqueleto tem ossos.'],['a-quá-rio','quá',['cá','guá'],'O aquário tem peixes.']]);
  MOD(1,'Módulo 6 · Letras especiais',[kwy1p,fh1p,cc1p,qu1p],'por');

  /* ---------- Módulo 7 ---------- */
  const gg1p = escrita(7,'gg1p','GE, GI, GUE e GUI','EF01LP05, EF01LP08',[
    ['GE e GI','GELO e GIRAFA têm o mesmo som de JANELA.',['gelo','girafa']],
    ['GUE e GUI','FOGUETE e GUITARRA têm o mesmo som de GATO.',['foguete','guitarra']]
  ],[['ge-lo','ge',['je','gue'],'O gelo é frio.'],['gi-ra-fa','gi',['ji','gui'],'A girafa é alta.'],['ti-ge-la','ge',['je','gue'],'A tigela tem sopa.'],['gi-ras-sol','gi',['ji','gui'],'O girassol é amarelo.'],['fo-gue-te','gue',['ge','je'],'O foguete sobe.'],['gui-tar-ra','gui',['gi','ji'],'A guitarra toca.'],['je-gue','gue',['ge','que'],'O jegue anda.']]);
  const rr1p = escrita(7,'rr1p','R e RR','EF01LP05, EF01LP08',[
    ['RR tem som forte','CARRO e CACHORRO têm RR.',['carro','cachorro']],
    ['Um R só, no meio, é fraco','ARARA e GIRAFA têm um R só.',['arara','girafa']]
  ],[['car-ro','rr',['r','l'],'O carro é azul.'],['ca-chor-ro','rr',['r','l'],'O cachorro late.'],['gui-tar-ra','rr',['r','l'],'A guitarra toca.'],['bor-ra-cha','rr',['r','l'],'A borracha apaga.'],['co-ru-ja','ru',['rru','lu'],'A coruja voa.'],['gi-ra-fa','ra',['rra','la'],'A girafa come folhas.'],['pe-ra','ra',['rra','la'],'A pera é verde.']]);
  const ss1p = escrita(7,'ss1p','S e SS','EF01LP05, EF01LP08',[
    ['SS','OSSO e PÁSSARO têm o som de SAPO.',['osso','pássaro']],
    ['Um S só entre vogais','CASA e MESA têm o som de ZEBRA.',['casa','mesa']]
  ],[['pás-sa-ro','ss',['s','z'],'O pássaro canta.'],['os-so','ss',['s','z'],'O osso é duro.'],['vas-sou-ra','ss',['s','z'],'A vassoura varre.'],['gi-ras-sol','ss',['s','z'],'O girassol é alto.'],['ro-sa','sa',['ssa','za'],'A rosa é bonita.'],['ca-sa','sa',['ssa','za'],'A casa é nova.'],['me-sa','sa',['ssa','za'],'A mesa é baixa.']]);
  const dg1p = escrita(7,'dg1p','CH, NH e LH','EF01LP05, EF01LP08',[
    ['Duas letras, um som','CHAVE tem CH. NINHO tem NH. FOLHA tem LH.',['chave','ninho','folha']],
    ['O H muda o som','Sem o H, FOLHA vira FOLA.',sil(['FO','LHA'],1)]
  ],[['cha-ve','ch',['x','c'],'A chave abre a porta.'],['chi-ne-lo','ch',['x','c'],'O chinelo sumiu.'],['chu-va','ch',['x','c'],'A chuva cai.'],['ni-nho','nh',['n','lh'],'O ninho tem ovos.'],['ga-li-nha','nh',['n','lh'],'A galinha bota ovo.'],['fo-lha','lh',['l','nh'],'A folha é verde.'],['co-e-lho','lh',['l','nh'],'O coelho pula.'],['a-be-lha','lh',['l','nh'],'A abelha faz mel.']]);
  MOD(1,'Módulo 7 · Dois sons, duas letras',[gg1p,rr1p,ss1p,dg1p],'por');

  /* ---------- Módulo 8 ---------- */
  const nas1p = escrita(8,'nas1p','Sons nasais','EF01LP05, EF01LP08',[
    ['O som sai pelo nariz','PENTE e CONCHA têm N antes da outra letra.',['pente','concha']],
    ['M antes de P e B','TAMPA e BOMBOM têm M.',['tampa','bombom']]
  ],[['tam-pa','am',['an','ã'],'A tampa é redonda.'],['lâm-pa-da','âm',['ân','ã'],'A lâmpada acende.'],['bom-bom','omb',['onb','ob'],'O bombom é doce.'],['tam-bor','am',['an','ã'],'O tambor faz barulho.'],['pen-te','en',['em','e'],'O pente é meu.'],['den-te','en',['em','e'],'O dente caiu.'],['con-cha','on',['om','o'],'A concha é do mar.'],['tin-ta','in',['im','i'],'A tinta é rosa.']]);
  const til1p = escrita(8,'til1p','O til','EF01LP05, EF01LP08',[
    ['O til','O til (~) faz o som sair também pelo nariz.',sil(['Ã','ÃO','ÕES'])],
    ['Palavras com til','PÃO, MAÇÃ e LEÃO.',['pão','maçã','leão']]
  ],[['pão','ão',['ao','am'],'O pão é macio.'],['ma-çã','çã',['ça','çam'],'A maçã é vermelha.'],['li-mão','ão',['ao','am'],'O limão é azedo.'],['mãe','ãe',['ae','ai'],'A mãe abraça.'],['a-vi-ão','ão',['ao','am'],'O avião voa.'],['le-ão','ão',['ao','am'],'O leão ruge.'],['ba-lão','ão',['ao','am'],'O balão subiu.'],['le-ões','ões',['oes','ois'],'Os leões dormem.']]);
  const al1p = escrita(8,'al1p','AL, EL, IL, OL e UL','EF01LP05, EF01LP08',[
    ['L no fim da sílaba','Ele soa como U: SOL, ANEL.',['sol','anel']],
    ['No meio também','ALFACE tem AL. PULGA tem UL.',['alface','pulga']]
  ],[['al-fa-ce','al',['au','ar'],'A alface é verde.'],['a-nel','el',['eu','er'],'O anel brilha.'],['fu-nil','il',['iu','ir'],'O funil é laranja.'],['sol','ol',['ou','or'],'O sol é quente.'],['pul-ga','ul',['uu','ur'],'A pulga pula.'],['gol-fi-nho','ol',['ou','or'],'O golfinho nada.']]);

  const XS = [['pei-xe','CH'],['cai-xa','CH'],['xí-ca-ra','CH'],['xa-drez','CH'],['tá-xi','CS'],['e-xa-me','Z']].map(([t,som])=>({...palavra(t),som}));
  const COMO = {CH:'CHAVE',Z:'ZEBRA',CS:'TÁXI'};
  const sx1p = unidade(8,'sx1p','Sons do X','EF01LP08, EF01LP13',[
    ['X com som de CH','PEIXE tem o som de CHAVE.',['peixe','chave']],
    ['X com som de Z','EXAME tem o som de ZEBRA.',['exame','zebra']],
    ['X com som de CS','Em TÁXI, falamos TÁCSI.',D.cie('táxi',140)+sil(['TÁ','XI'],1)]
  ],l=>{
    const w=l===1?pick(XS.filter(x=>x.som!=='CS')):pick(XS), ok=w.som==='CS'?'Em TÁXI, o X tem som de CS.':`Em ${w.N}, o X tem som de ${w.som}, como em ${COMO[w.som]}.`;
    if (l<=2) return q(`Em ${w.N}, que som o X tem?`,{pic:placa(w,w.S,w.S.findIndex(s=>s.includes('X'))),opts:(l===1?['CH','Z']:['CH','Z','CS']).map(OT),ans:w.som,cls:'txt curto',ok,dica:ok,ajuda:l===1?'CH de CHAVE. Z de ZEBRA.':''});
    if (l===3) return q(w.som==='CS'?'Em qual nome o X tem som de CS?':`Em qual nome o X tem som de ${w.som}, como em ${COMO[w.som]}?`,{opts:figuras(w,XS.filter(x=>x.som!==w.som),true),ans:w.n,cls:'figs',ok,dica:ok});
    if (w.som==='CH'&&rnd(0,1)) { const z=pick(XS.filter(y=>y.som==='CH'&&y!==w)); return q(`Em qual nome o X tem o mesmo som que em ${z.N}?`,{pic:placa(z,[z.N]),opts:figuras(w,XS.filter(y=>y.som!=='CH'),true),ans:w.n,cls:'figs',ok:`Em ${w.N} e em ${z.N}, o X tem som de CH.`,dica:`Em ${z.N}, o X tem som de CH.`}); }
    const x=pick(XS.filter(y=>y.som!=='CH'));
    return q('Em qual nome o X não tem som de CH?',{opts:figuras(x,XS.filter(y=>y.som==='CH'),true),ans:x.n,cls:'figs',ok:x.som==='CS'?'Em TÁXI, o X tem som de CS.':'Em EXAME, o X tem som de Z.',dica:'Fale cada nome devagar.'});
  });
  MOD(1,'Módulo 8 · Sons nasais e do X',[nas1p,til1p,al1p,sx1p],'por');

  /* ---------- Módulo 9 ---------- */
  const bl1p = escrita(9,'bl1p','BL, CL, FL, GL e PL','EF01LP05, EF01LP08',[
    ['O L entra no meio','BLUSA tem BL. FLOR tem FL.',['blusa','flor']],
    ['Leia sem separar','GLOBO tem GL. PLANTA tem PL.',['globo','planta']]
  ],[['blu-sa','bl',['b','br'],'A blusa é azul.'],['cli-pe','cl',['c','cr'],'O clipe prende o papel.'],['flor','fl',['f','fr'],'A flor é cheirosa.'],['glo-bo','gl',['g','gr'],'O globo gira.'],['plan-ta','pl',['p','pr'],'A planta cresce.'],['bi-ci-cle-ta','cl',['c','cr'],'A bicicleta é minha.']]);
  const br1p = escrita(9,'br1p','BR, CR, DR, FR, GR, PR e TR','EF01LP05, EF01LP08',[
    ['O R entra no meio','PRATO tem PR. TREM tem TR.',['prato','trem']],
    ['Leia sem separar','ZEBRA tem BR. DRAGÃO tem DR.',['zebra','dragão']]
  ],[['ze-bra','br',['b','bl'],'A zebra tem listras.'],['co-bra','br',['b','bl'],'A cobra rasteja.'],['cra-vo','cr',['c','cl'],'O cravo é uma flor.'],['dra-gão','dr',['d','tr'],'O dragão solta fogo.'],['gri-lo','gr',['g','gl'],'O grilo canta.'],['pra-to','pr',['p','pl'],'O prato é branco.'],['trem','tr',['t','tl'],'O trem apita.'],['es-tre-la','tr',['t','tl'],'A estrela brilha.'],['fral-da','fr',['f','fl'],'A fralda está limpa.']]);

  // [figura, frase, frase com os espaços no lugar errado]
  const FRASES = [['dormir','DAVI DORME.','DA VIDORME.'],['ler','ANA LÊ UM LIVRO.','ANALÊ UMLIVRO.'],['regar','DAVI REGA AS PLANTAS.','DAVIREGA ASPLANTAS.'],['correr','LÉO CORRE.','LÉ OCORRE.'],['ouvir_musica','CAIO OUVE MÚSICA.','CAI OOUVE MÚSICA.'],['beber_agua','NINA BEBE ÁGUA.','NINABEBE ÁGUA.'],['lavar_maos','BIA LAVA AS MÃOS.','BIALA VA ASMÃOS.'],['varrer','LÉO VARRE A SALA.','LÉOVARRE ASALA.'],['cozinhar','O VOVÔ FAZ A COMIDA.','OVOVÔ FAZACOMIDA.'],['plantar_arvore','ANA PLANTA UMA ÁRVORE.','ANAPLANTA UMAÁRVORE.']];
  const fra1p = unidade(9,'fra1p','Palavras na frase','EF01LP12',[
    ['O espaço separa as palavras','Conte: DAVI, DORME. São 2 palavras.',D.cie('dormir',140)+sil(['DAVI','DORME'])],
    ['Palavra pequena também conta','NINA BEBE ÁGUA tem 3 palavras. ANA LÊ UM LIVRO tem 4.',D.cie('ler',140)+sil(['ANA','LÊ','UM','LIVRO'])]
  ],l=>{
    const [f,t,e]=pick(FRASES), ps=t.replace('.','').split(' '), ok=`${ps.join(', ')}: ${ps.length} palavras.`;
    if (l<=2) return {...q('Quantas palavras tem a frase?',{pic:l===1?D.cie(f,130)+sil(ps):texto(f,t),eq:'{?}',ans:ps.length,ok,dica:'O espaço separa uma palavra da outra.',ajuda:l===1?'Cada quadro tem uma palavra.':''},t),t:'conta'};
    if (l===3) return q('Em qual frase os espaços estão certos?',{pic:D.cie(f,140),opts:shuffle([t,e]).map(OT),ans:t,cls:'txt cie-txt frases',ok:t,dica:`As palavras são: ${ps.join(', ')}.`});
    const nome=t.split(' ')[0], outras=FRASES.filter(x=>x[0]!==f);
    return q('Qual frase combina com a figura?',{pic:D.cie(f,150),opts:tres(t,outras.map(x=>x[1]),3).map(OT),ans:t,cls:'txt cie-txt frases',ok:t,dica:`Olhe o que ${nome==='O'?'o vovô':D.Cap(nome.toLowerCase())} está fazendo.`});
  });
  const pon1p = lacuna(a,9,'pon1p','Pontuação','EF01LP14',[
    ['Ponto final','Termina uma frase que conta algo.',['Ana','A BOLA ROLOU.']],
    ['Ponto de interrogação','Termina uma pergunta.',['Léo','VOCÊ VIU A BOLA?']],
    ['Ponto de exclamação','Mostra alegria, susto ou admiração.',['Bia','QUE BOLA LINDA!']]
  ],[
    ['Ana','O GATO DORMIU___','.',['?',','],'Ana conta algo.'],['Bia','EU TENHO UMA BOLA___','.',['?',','],'Bia conta algo.'],['Caio','O SAPO PULOU___','.',['?',','],'Caio conta algo.'],
    ['Léo','ONDE ESTÁ A PIPA___','?',['.','!'],'É uma pergunta.'],['Davi','QUER UM PEDAÇO DE BOLO___','?',['.','!'],'É uma pergunta.'],['Nina','QUEM É VOCÊ___','?',['.','!'],'É uma pergunta.'],
    ['Bia','QUE FLOR LINDA___','!',['?',','],'Bia mostra admiração.'],['Nina','OBA, GANHAMOS___','!',['?',','],'Nina mostra alegria.'],['Davi','AI, QUE SUSTO___','!',['?',','],'Davi mostra susto.']
  ],{q:'Que sinal termina a fala?',q4:'O sinal destacado está errado. Qual é o certo?'});
  MOD(1,'Módulo 9 · Encontros e frases',[bl1p,br1p,fra1p,pon1p],'por');
});

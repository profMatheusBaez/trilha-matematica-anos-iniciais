/* Português · 2º ano. Plano: docs/PLANO-PORTUGUES.md, seção 4.
   Conteúdo e frases próprios; 9 módulos × 4 unidades × 5 fases. */
window.TRILHA_CONTEUDO.push(api => {
  const { U, MOD, pick, shuffle, D } = api;
  const ano=2, C=['#1565c0','#2e7d32','#e65100','#6a1b9a','#c2185b','#00838f','#5d4037','#3949ab','#558b2f'];
  const O=(v,h=v,a=v)=>({v,h,a}), S=(p,html)=>({p,s:p,html});
  const Q=(p,x)=>({t:'opc',p,s:p,...x});
  const U2=(id,title,bncc,m,intro,gen)=>U({ano,id,title,bncc,color:C[m-1],intro,gen});
  const opts=(c,erros)=>shuffle([c,...shuffle([...new Set(erros)].filter(x=>x!==c)).slice(0,2)]).map(v=>O(v,String(v).toUpperCase()));
  const PIC=n=>D.fig(n,110), LE=t=>D.leitura(t.toUpperCase());
  const FIGS=['bola','casa','gato','pato','mala','sapo','dado','vaca','foca','lata','pipa','mesa','pente','navio','janela','cavalo','zebra','xícara','peixe','chave','folha','ninho','queijo','gelo','girafa','foguete','carro','rosa','pássaro','poço','maçã','pão','leões','aviões','blusa','flor','prato','trem','fralda'];
  const figs=(c,erros=[])=>shuffle([c,...new Set([...erros,...shuffle(FIGS)].filter(x=>x!==c))].slice(0,3)).map(n=>O(n,PIC(n),n));
  const PAL=['bo-la','ca-sa','ga-to','pa-to','sa-po','ma-la','da-do','pi-pa','fo-ca','va-ca','na-vi-o','ja-ne-la','ca-va-lo','ba-na-na','bo-ne-ca','e-le-fan-te','he-li-cóp-te-ro','hi-po-pó-ta-mo'].map(x=>({n:x.replaceAll('-',''),s:x.split('-')}));
  const dica=n=>`Observe ${n.toUpperCase()} e leia por partes.`;
  const mesa=(n,com)=>com?PIC(n):LE(n);
  // Ortografia: desenho + lacuna, depois três grafias, e uso em uma frase própria.
  // Cada linha: palavra, trecho correto, dois trechos incorretos, frase curta.
  function ort(id,title,m,rows,bncc='EF02LP03'){
    const B=rows.map(([n,alvo,err,frase])=>({n,alvo,err,frase})), e=B[0];
    return U2(id,title,bncc,m,[S(`${e.n.toUpperCase()} tem ${e.alvo.toUpperCase()}.`,PIC(e.n)+D.palavra([e.alvo],0)),S('Leia as partes e observe como a palavra é escrita.',LE(B.slice(0,3).map(x=>x.n).join(' · ')))],l=>{
      const w=pick(B), i=w.n.indexOf(w.alvo), a=w.n.slice(0,i), b=w.n.slice(i+w.alvo.length);
      if(l<=2)return Q('Complete o nome do desenho.',{pic:PIC(w.n)+LE(`${a}__${b}`),opts:l===1?shuffle([w.alvo,w.err[0]]).map(v=>O(v,v.toUpperCase())):opts(w.alvo,w.err),ans:w.alvo,cls:'txt',ok:w.n.toUpperCase(),dica:dica(w.n),ajuda:D.palavra([a,w.alvo,b].filter(Boolean),a?1:0)});
      if(l===3)return Q('Qual escrita combina com o desenho?',{pic:PIC(w.n),opts:opts(w.n,w.err.map(x=>a+x+b)),ans:w.n,cls:'txt',ok:w.n.toUpperCase(),dica:dica(w.n),ajuda:LE(w.n)});
      return Q(`Complete a frase: ${w.frase.replace('___','?')}`,{pic:PIC(w.n),opts:opts(w.n,w.err.map(x=>a+x+b)),ans:w.n,cls:'txt',ok:w.frase.replace('___',w.n.toUpperCase()),dica:dica(w.n),ajuda:LE(w.n)});
    });
  }
  // Escolha do desenho. O nome da resposta é único; distratores são escolhidos por tema.
  function visual(id,title,m,items,bncc='EF02LP02'){
    const e=items[0];return U2(id,title,bncc,m,[S(`${e[0].toUpperCase()} é o exemplo.`,PIC(e[0])+LE(e[0])),S('Observe o desenho e a palavra.',PIC(e[0])+D.palavra(e[0].split('')))],l=>{
      const [n,p,al]=pick(items), opts=figs(n,al);
      return Q(l===4?`Leia e toque em ${n.toUpperCase()}.`:p,{opts,ans:n,cls:'cenas',ok:n.toUpperCase(),dica:dica(n),ajuda:LE(n)});
    });
  }
  // Classes: dois passos visuais; os níveis avançam para uma frase contextual.
  function classe(id,title,m,rows,bncc='EF02LP11'){
    const e=rows[0];return U2(id,title,bncc,m,[S(e[1],PIC(e[0])+LE(e[2])),S(e[3],LE(e[4]))],l=>{
      const r=pick(rows), [n,pergunta,certo,exp,exemplo,err1,err2,frase]=r;
      const p=l===1?pergunta:l===2?`Em ${n.toUpperCase()}, qual forma é adequada?`:l===3?`Escolha a forma correta para ${n.toUpperCase()}.`:`Complete a frase: ${frase.replace('___','?')}`;
      return Q(p,{pic:l<=2?PIC(n):LE(frase.replace('___','___')),opts:opts(certo,[err1,err2]),ans:certo,cls:'txt',ok:frase.replace('___',certo.toUpperCase()),dica:exp,ajuda:l===1?LE(exemplo):''});
    });
  }


  // M1 · Alfabeto (CFP2 B11 p.91–98)
  const abc2p=U2('abc2p','Maiúscula e minúscula','EF02LP01',1,[S('B e b são a mesma letra.',LE('B b · P p')),S('A primeira letra dos nomes próprios é maiúscula.',LE('Bia · Léo'))],l=>{
    const c=pick('BCDFGLMNPSTV'.split('')), p=l===1?'Qual minúscula corresponde à letra maiúscula?':l===2?'Qual maiúscula corresponde à letra minúscula?':l===3?'Qual par mostra a mesma letra?':'Qual letra maiúscula inicia o nome do desenho?';
    if(l===4){const n=pick(FIGS.filter(x=>x[0]===c.toLowerCase()));return Q(p,{pic:PIC(n),opts:opts(c,['B','C','D','F','G','L','M','N','P','S','T','V']),ans:c,cls:'txt',ok:`${n.toUpperCase()} começa com ${c}.`,dica:`Observe ${n.toUpperCase()}.`,ajuda:LE(n)});}
    const ans=l===1?c.toLowerCase():l===2?c:`${c} ${c.toLowerCase()}`;
    const err=l===1?'bcdfglmnpstv'.split(''):l===2?'BCDFGLMNPSTV'.split(''):[`${c} ${pick('bcdfglmnpstv'.replace(c.toLowerCase(),''))}`,`${pick('BCDFGLMNPSTV'.replace(c,''))} ${c.toLowerCase()}`];
    return Q(p,{pic:LE(l===1?c:l===2?c.toLowerCase():c),opts:opts(ans,err),ans,cls:'txt',ok:`${c} e ${c.toLowerCase()} são a mesma letra.`,dica:'Compare o formato da letra.',ajuda:LE(`${c} ${c.toLowerCase()}`)});
  });
  const voc2p=U2('voc2p','Vogais e consoantes','EF02LP01',1,[S('A, E, I, O, U são vogais.',D.palavra(['A','E','I','O','U'])),S('B, C e D são consoantes.',D.palavra(['B','C','D']))],l=>{
    const n=pick(FIGS),c=n[0].toUpperCase(),vog='AEIOU'.includes(c),ans=vog?'vogal':'consoante';
    if(l===4)return Q(`Qual desenho começa com uma ${ans}?`,{opts:figs(n,FIGS.filter(x=>('aeiou'.includes(x[0]))!==vog)),ans:n,cls:'cenas',ok:`${n.toUpperCase()} começa com ${c}.`,dica:`${c} é ${ans}.`,ajuda:LE(n)});
    return Q(l===1?'A primeira letra do desenho é vogal ou consoante?':l===2?`A letra ${c} é vogal ou consoante?`:`${n.toUpperCase()} começa com vogal ou consoante?`,{pic:l===2?LE(c):PIC(n),opts:shuffle(['vogal','consoante']).map(x=>O(x,x.toUpperCase())),ans,cls:'txt',ok:`${c} é ${ans}.`,dica:'As vogais são A, E, I, O, U.',ajuda:'A · E · I · O · U'});
  });
  const ABC='ABCDEFGHIJKLMNOPQRSTUVWXYZ';
  const oab2p=U2('oab2p','Ordem alfabética','EF02LP06',1,[S('No alfabeto, A vem antes de B.',D.palavra(['A','B','C'])),S('Para ordenar palavras, compare a primeira letra.',LE('BOLA · CASA · DADO'))],l=>{
    const i=pick(Array.from({length:22},(_,j)=>j+1)), c=ABC[i], ant=ABC[i-1], dep=ABC[i+1];
    if(l===4){const ans=`${ant} · ${c} · ${dep}`;return Q('Qual lista está em ordem alfabética?',{opts:opts(ans,[`${c} · ${ant} · ${dep}`,`${dep} · ${c} · ${ant}`]),ans,cls:'txt',ok:ans,dica:'Siga a ordem das letras do alfabeto.',ajuda:D.palavra([ant,c,dep])});}
    const ans=l===1?dep:l===2?ant:ant;
    return Q(l===1?`Qual letra vem depois de ${c}?`:l===2?`Qual letra vem antes de ${c}?`:`Entre ${ant} e ${dep}, qual vem primeiro?`,{pic:D.palavra([ant,c,dep],-1,l===1?2:l===2?0:-1),opts:opts(ans,[c,dep,ABC[i+2]]),ans,cls:'txt',ok:`${ant} · ${c} · ${dep}`,dica:'Leia as letras da esquerda para a direita.',ajuda:D.palavra([ant,c,dep])});
  });
  const NOMES=['Bia','Léo','Ana','Davi','Lia','Caio','Nina','Théo','Rafa','Malu'];
  const nom2p=U2('nom2p','Nome próprio','EF02LP01',1,[S('O nome de uma pessoa começa com maiúscula.',LE('Bia · Léo')),S('Nomes de objetos começam com minúscula no meio da frase.',LE('Bia viu uma bola.'))],l=>{
    const n=pick(NOMES), err1=n.toLowerCase(), err2=n.toUpperCase().slice(0,2)+n.slice(2);
    return Q(l===4?`Complete: ___ viu uma bola. O nome é ${n}.`:`Qual escrita está correta para o nome ${n}?`,{pic:l===1?LE(n):'',opts:opts(n,[err1,err2]),ans:n,cls:'txt',ok:`${n} começa com maiúscula.`,dica:'Nome de pessoa começa com letra maiúscula.',ajuda:LE(n)});
  });
  MOD(2,'Módulo 1 · Alfabeto',[abc2p,voc2p,oab2p,nom2p],'por');

  // M2 · Sílabas (CFP2 B2 p.21, B12 p.99–100)
  const sil2p=U2('sil2p','Separar sílabas','EF02LP02',2,[S('BOLA se separa em BO · LA.',PIC('bola')+D.palavra(['bo','la'])),S('Cada pedaço falado é uma sílaba.',D.palavra(['ca','sa']))],l=>{
    const w=pick(PAL.filter(x=>x.s.length===(l<=2?2:l===3?3:4))), ans=w.s.join(' · '),e=[w.n.split('').join(' · '),w.s.slice(0,-1).join(' · ')+w.s.at(-1)].filter(x=>x!==ans);
    return Q(`Como separar ${w.n.toUpperCase()} em sílabas?`,{pic:l===1?PIC(w.n):LE(w.n),opts:opts(ans,[...e,w.s.join('')]),ans,cls:'txt',ok:ans.toUpperCase(),dica:`Diga ${w.n.toUpperCase()} devagar, uma palma por parte.`,ajuda:l===1?D.palavra(w.s):''});
  });
  const qnt2p=U2('qnt2p','Quantas sílabas?','EF02LP02',2,[S('BOLA tem duas sílabas: BO · LA.',PIC('bola')+D.palavra(['bo','la'])),S('Uma palma para cada sílaba.',D.bolinhas(2))],l=>{
    const w=pick(PAL.filter(x=>x.s.length===(l===1?2:l===2?3:l===3?3:4))),p=`Quantas sílabas tem ${w.n.toUpperCase()}?`;
    return {t:'conta',p,s:p,pic:l===1?PIC(w.n):LE(w.n),eq:'{?}',ans:w.s.length,ok:`${w.s.join(' · ').toUpperCase()} tem ${w.s.length} sílabas.`,dica:'Conte uma palma por sílaba.',ajuda:D.palavra(w.s)};
  });
  const des2p=U2('des2p','Desembaralhar sílabas','EF02LP02',2,[S('BO e LA, na ordem certa, formam BOLA.',PIC('bola')+D.palavra(['bo','la'])),S('A ordem das sílabas muda a palavra.',LE('BO · LA → BOLA'))],l=>{
    const w=pick(PAL.filter(x=>x.s.length===(l<=2?2:l===3?3:4))), embar=shuffle(w.s);
    return Q(`Qual palavra se forma com ${embar.join(' · ').toUpperCase()}?`,{pic:l===1?PIC(w.n):D.palavra(embar),opts:opts(w.n,FIGS.filter(x=>x!==w.n&&x.length>=w.n.length-2&&x.length<=w.n.length+2)),ans:w.n,cls:'txt',ok:w.n.toUpperCase(),dica:`Ordene as partes: ${w.s.join(' · ').toUpperCase()}.`,ajuda:l===1?D.palavra(w.s):''});
  });
  const TROCAS=[['mala','bola','MA','BO'],['pato','gato','PA','GA'],['casa','mesa','CA','ME'],['foca','vaca','FO','VA']];
  const tro2p=U2('tro2p','Trocar uma sílaba','EF02LP02',2,[S('Trocando PA por GA, PATO vira GATO.',PIC('pato')+PIC('gato')+D.palavra(['PA','GA'])),S('Uma parte diferente forma outra palavra.',LE('PA-TO → GA-TO'))],l=>{
    if(l>=3){
      const [a,b,sa,sb,err]=l===3?['janela','canela','JA','CA',['janela','cabela']]:['elefante','elegante','FAN','GAN',['elefante','elefente']];
      return Q(`Troque ${sa} por ${sb} em ${a.toUpperCase()}. Qual palavra se forma?`,{pic:LE(a),opts:opts(b,err),ans:b,cls:'txt',ok:`${a.toUpperCase()} → ${b.toUpperCase()}`,dica:`Mude só ${sa} para ${sb}.`,ajuda:LE(b)});
    }
    const [a,b,sa,sb]=pick(TROCAS);
    return Q(`Troque ${sa} por ${sb} em ${a.toUpperCase()}. Qual palavra se forma?`,{pic:l===1?PIC(a)+D.palavra([sa,sb]):LE(a),opts:l===1?figs(b,[a,...FIGS.filter(x=>x!==a&&x!==b)]):opts(b,[a,'pato','casa']),ans:b,cls:l===1?'cenas':'txt',ok:`${a.toUpperCase()} → ${b.toUpperCase()}`,dica:`A primeira sílaba agora é ${sb}.`,ajuda:LE(b)});
  });
  MOD(2,'Módulo 2 · Sílabas',[sil2p,qnt2p,des2p,tro2p],'por');


  // M3 · Sons parecidos (CFP2 B3, B6, B9)
  const pb2p=ort('pb2p','P/B, T/D e F/V',3,[
    ['pato','p',['b','t'],'O ___ NADA.'],['bola','b',['p','d'],'A ___ ROLA.'],
    ['tatu','t',['d','p'],'O ___ CAVA.'],['dado','d',['t','b'],'O ___ CAIU.'],
    ['foca','f',['v','p'],'A ___ NADA.'],['vaca','v',['f','b'],'A ___ PASTA.']]);
  const cq2p=ort('cq2p','C e QU',3,[
    ['casa','ca',['qua','ka'],'A ___ TEM PORTA.'],['copo','co',['quo','ko'],'O ___ TEM ÁGUA.'],
    ['queijo','que',['ce','qe'],'O ___ É AMARELO.'],['quiabo','qui',['ci','qi'],'O ___ É VERDE.'],
    ['quadro','qua',['ca','cua'],'O ___ FICA NA PAREDE.']]);
  const ggu2p=ort('ggu2p','G e GU',3,[
    ['gato','ga',['gua','ja'],'O ___ MIOU.'],['gelo','ge',['gue','je'],'O ___ É FRIO.'],
    ['foguete','gue',['ge','güe'],'O ___ SUBIU.'],['guitarra','gui',['gi','güi'],'A ___ TEM CORDAS.'],
    ['girafa','gi',['ji','gui'],'A ___ É ALTA.']]);
  const rr2p=ort('rr2p','R e RR',3,[
    ['carro','rr',['r','l'],'O ___ PAROU.'],['arara','r',['rr','l'],'A ___ VOOU.'],
    ['rato','r',['rr','l'],'O ___ CORREU.'],['rosa','r',['rr','l'],'A ___ FLORESCEU.']]);
  MOD(2,'Módulo 3 · Sons parecidos',[pb2p,cq2p,ggu2p,rr2p],'por');

  // M4 · S, SS, Ç, Z (CFP2 B5, B6, B9, B10, B12)
  const ss2p=ort('ss2p','S e SS',4,[
    ['casa','s',['ss','z'],'A ___ TEM JANELA.'],['rosa','s',['ss','z'],'A ___ É VERMELHA.'],
    ['pássaro','ss',['s','ç'],'O ___ CANTOU.'],['osso','ss',['s','ç'],'O ___ CAIU.'],
    ['vassoura','ss',['s','ç'],'A ___ VARREU O CHÃO.']]);
  const ce2p=ort('ce2p','C e Ç',4,[
    ['cenoura','ce',['se','çe'],'A ___ É LARANJA.'],['cidade','ci',['si','çi'],'A ___ TEM RUAS.'],
    ['poço','ço',['co','so'],'O ___ TEM ÁGUA.'],['laço','ço',['co','so'],'O ___ É ROSA.'],
    ['taça','ça',['ca','sa'],'A ___ CAIU.']]);
  const sz2p=ort('sz2p','S e Z',4,[
    ['zebra','z',['s','x'],'A ___ TEM LISTRAS.'],['zíper','z',['s','x'],'O ___ FECHOU.'],
    ['casa','s',['z','ss'],'A ___ TEM TELHADO.'],['rosa','s',['z','ss'],'A ___ TEM ESPINHOS.']]);
  const sx2p=U2('sx2p','Sons do X','EF02LP03',4,[S('XÍCARA tem X com som de CH.',PIC('xícara')+LE('XÍCARA')),S('TÁXI: X soa KS. EXAME: X soa Z.',LE('TÁXI → KS · EXAME → Z'))],l=>{
    const w=pick([['xícara','CH'],['táxi','KS'],['exame','Z']]), n=w[0], som=w[1];
    return Q(l===4?`Qual desenho representa ${n.toUpperCase()}?`:`Qual palavra tem X com som de ${som}?`,{opts:shuffle(['xícara','táxi','exame']).map(x=>O(x,PIC(x)+(x==='exame'?'<small>exame de raio X</small>':''),x)),ans:n,cls:'cenas',ok:`${n.toUpperCase()}: som de ${som}.`,dica:`Leia ${n.toUpperCase()} e compare o som.`,ajuda:LE('XÍCARA → CH · TÁXI → KS · EXAME → Z')});
  });
  MOD(2,'Módulo 4 · S, SS, Ç, Z',[ss2p,ce2p,sz2p,sx2p],'por');

  // M5 · Sons nasais e dígrafos (CFP2 B7, B9, B12)
  const mn2p=ort('mn2p','M antes de P e B',5,[
    ['tampa','am',['an','ã'],'A ___ FECHOU O POTE.'],['lâmpada','âm',['ân','ã'],'A ___ ACENDEU.'],
    ['empada','em',['en','e'],'A ___ É QUENTE.'],['carimbo','im',['in','i'],'O ___ MARCOU O PAPEL.'],
    ['bombom','om',['on','o'],'O ___ É DOCE.']],'EF02LP05');
  const til2p=ort('til2p','O til',5,[
    ['pão','ão',['ao','am'],'O ___ ASSOU.'],['maçã','ã',['a','an'],'A ___ CAIU.'],
    ['mãe','ãe',['ae','ai'],'A ___ CHEGOU.'],['leões','ões',['oes','ãos'],'OS ___ RUGIRAM.'],
    ['aviões','ões',['oes','ãos'],'OS ___ VOARAM.']],'EF02LP05');
  const lh2p=ort('lh2p','LH, L e NH',5,[
    ['folha','lh',['l','nh'],'A ___ CAIU.'],['ninho','nh',['n','lh'],'O ___ ESTÁ NA ÁRVORE.'],
    ['chave','ch',['x','c'],'A ___ ABRIU A PORTA.'],['lata','l',['lh','n'],'A ___ É REDONDA.']]);
  const ch2p=ort('ch2p','CH e X',5,[
    ['chave','ch',['x','c'],'A ___ ABRIU A PORTA.'],['chinelo','ch',['x','c'],'O ___ É AZUL.'],
    ['xícara','x',['ch','c'],'A ___ TEM LEITE.'],['xadrez','x',['ch','c'],'O ___ TEM PEÇAS.']]);
  MOD(2,'Módulo 5 · Sons nasais e dígrafos',[mn2p,til2p,lh2p,ch2p],'por');

  // M6 · Encontros (CFP2 B3, B5, B8)
  const bl2p=ort('bl2p','BL, CL e FL',6,[
    ['blusa','bl',['b','br'],'A ___ É ROSA.'],['clipe','cl',['c','cr'],'O ___ PRENDE PAPÉIS.'],
    ['flor','fl',['f','fr'],'A ___ NASCEU.'],['globo','gl',['g','gr'],'O ___ MOSTRA A TERRA.'],
    ['planta','pl',['p','pr'],'A ___ CRESCEU.']]);
  const br2p=ort('br2p','BR, CR, DR e TR',6,[
    ['brócolis','br',['b','bl'],'O ___ É VERDE.'],['cravo','cr',['c','cl'],'O ___ É UMA FLOR.'],
    ['dragão','dr',['d','dl'],'O ___ É DE FAZ DE CONTA.'],['fralda','fr',['f','fl'],'A ___ ESTÁ LIMPA.'],
    ['grilo','gr',['g','gl'],'O ___ SALTOU.'],['prato','pr',['p','pl'],'O ___ ESTÁ NA MESA.'],
    ['trem','tr',['t','tl'],'O ___ PARTIU.']]);
  const al2p=ort('al2p','L ou U no fim da sílaba',6,[
    ['sol','ol',['ou','o'],'O ___ BRILHOU.'],['anel','el',['eu','e'],'O ___ É DOURADO.'],
    ['funil','il',['iu','i'],'O ___ ESTÁ NA COZINHA.'],['pulga','ul',['u','lu'],'A ___ PULOU.'],
    ['degrau','au',['al','a'],'O ___ É ALTO.'],['chapéu','éu',['él','eu'],'O ___ CAIU.']]);
  const ge2p=ort('ge2p','GE, GI, JE e JI',6,[
    ['gelo','ge',['je','gue'],'O ___ DERRETEU.'],['girafa','gi',['ji','gui'],'A ___ É ALTA.'],
    ['jegue','je',['ge','jê'],'O ___ CAMINHOU.'],['jipe','ji',['gi','je'],'O ___ PAROU.']]);
  MOD(2,'Módulo 6 · Encontros',[bl2p,br2p,al2p,ge2p],'por');


  // M7 · Acento e pontuação (CFP2 B12 p.104–107)
  const ACENTOS=[['pássaro','passaro','pâssaro'],['lâmpada','lampada','lámpada'],['árvore','arvore','ârvore'],['rádio','radio','râdio'],['xícara','xicara','xîcara'],['pão','pao','pâo']];
  const ace2p=U2('ace2p','Acento agudo e circunflexo','EF02LP05',7,[S('PÁSSARO tem acento agudo em Á.',PIC('pássaro')+LE('PÁSSARO')),S('LÂMPADA tem acento circunflexo em Â.',PIC('lâmpada')+LE('LÂMPADA'))],l=>{
    const [n,e1,e2]=pick(ACENTOS);return Q(l===4?`Bia viu um(a) ${n.toUpperCase()}. Qual grafia completa a frase?`:'Qual escrita combina com o desenho?',{pic:PIC(n),opts:opts(n,[e1,e2]),ans:n,cls:'txt',ok:n.toUpperCase(),dica:`Compare o acento de ${n.toUpperCase()}.`,ajuda:LE(n)});
  });
  const PONTOS=[['A BOLA ROLOU','.','conta algo'],['O GATO DORMIU','.','conta algo'],['ONDE ESTÁ O PATO','?','pergunta'],['QUEM PEGOU A PIPA','?','pergunta'],['QUE FLOR LINDA','!','admiração'],['VIVA, GANHAMOS','!','alegria']];
  const pto2p=U2('pto2p','Ponto final, ? e !','EF02LP09',7,[S('Uma frase que conta algo termina com ponto final.',D.balao('A BOLA ROLOU.')),S('Pergunta termina com ?. Alegria pode terminar com !',D.balao('ONDE ESTÁ A BOLA?'))],l=>{
    const [f,ans,tipo]=pick(PONTOS),p=l===4?`Qual sinal termina esta frase que mostra ${tipo}?`:`Qual sinal completa a frase que ${tipo}?`;
    return Q(p,{pic:D.balao(f+' __'),opts:shuffle(['.','?','!']).map(x=>O(x,x)),ans,cls:'txt',ok:f+ans,dica:`Esta frase expressa ${tipo}.`,ajuda:'. conta · ? pergunta · ! exclama'});
  });
  const FALANTES=[['Tuca','A BOLA ROLOU.'],['Bia','ONDE ESTÁ A PIPA?'],['Léo','QUE DIA LINDO!']];
  const fal2p=U2('fal2p','Quem fala?','EF02LP09',7,[S('O travessão mostra que alguém começou a falar.',D.balao('— OI, BIA!','Tuca')),S('No diálogo, cada fala pode ter um travessão.',LE('— OI! — DISSE TUCA.'))],l=>{
    const [quem,fala]=pick(FALANTES),ans=quem;
    const texto=l===1?D.balao('— '+fala,quem):LE(FALANTES.map(x=>`${x[0]}: — ${x[1]}`).join('  ·  '));
    return Q(l===1?'Quem fala no balão?':`Quem disse: “${fala}”?`,{pic:texto,opts:shuffle(FALANTES.map(x=>x[0])).map(x=>O(x,x)),ans,cls:'txt',ok:`${quem}: — ${fala}`,dica:'Procure a fala ao lado do nome.',ajuda:l===1?LE(quem):''});
  });
  const tip2p=U2('tip2p','Tipos de frase','EF02LP09',7,[S('Perguntar, contar e exclamar são três usos da frase.',D.balao('ONDE ESTÁ A BOLA?')),S('Os sinais ajudam a entender a intenção.',LE('. conta · ? pergunta · ! exclama'))],l=>{
    const [f,sinal,tipo]=pick(PONTOS),ans=sinal==='?'?'pergunta':sinal==='.'?'conta':'exclama';
    if(l===4){const candidatos=PONTOS.filter(x=>x[1]===sinal),escolha=pick(candidatos);return Q(`Qual frase ${ans==='exclama'?'mostra emoção':ans==='pergunta'?'faz uma pergunta':'conta algo'}?`,{opts:shuffle([escolha,...PONTOS.filter(x=>x[1]!==sinal).slice(0,2)]).map(x=>O(x[0]+x[1],x[0]+x[1])),ans:escolha[0]+escolha[1],cls:'txt',ok:escolha[0]+escolha[1],dica:'Observe o sinal no fim da frase.',ajuda:LE('. conta · ? pergunta · ! exclama')});}
    return Q('Esta frase pergunta, conta ou exclama?',{pic:D.balao(f+sinal),opts:shuffle(['pergunta','conta','exclama']).map(x=>O(x,x.toUpperCase())),ans,cls:'txt',ok:`${f+sinal} — ${ans}.`,dica:'Observe o sinal e a intenção da frase.',ajuda:LE('. conta · ? pergunta · ! exclama')});
  });
  MOD(2,'Módulo 7 · Acento e pontuação',[ace2p,pto2p,fal2p,tip2p],'por');

  // M8 · Substantivo (CFP2 B13 p.108–118)
  const PROPRIOS=[['Bia','bola'],['Léo','pato'],['Ana','casa'],['Davi','gato'],['Nina','pipa']];
  const pc2p=U2('pc2p','Próprio ou comum','EF02LP01',8,[S('Bia é nome próprio de uma pessoa.',LE('Bia · bola')),S('Bola é nome comum de um objeto.',PIC('bola')+LE('bola'))],l=>{
    const [pessoa,obj]=pick(PROPRIOS),pro=l%2===1,alvo=pro?pessoa:obj,ans=pro?'próprio':'comum';
    return Q(l===4?`Na frase ${pessoa} pegou uma ${obj}, ${alvo} é nome próprio ou comum?`:`${alvo} é nome próprio ou comum?`,{pic:l===1?PIC(obj)+LE(pessoa):LE(alvo),opts:shuffle(['próprio','comum']).map(x=>O(x,x.toUpperCase())),ans,cls:'txt',ok:`${alvo}: nome ${ans}.`,dica:'Nome de pessoa é próprio. Nome de objeto é comum.',ajuda:LE(`${pessoa} · ${obj}`)});
  });
  const GENEROS=[['gato','gata','O GATO / A GATA'],['pato','pata','O PATO / A PATA'],['leão','leoa','O LEÃO / A LEOA'],['cavalo','égua','O CAVALO / A ÉGUA']];
  const gen2p=U2('gen2p','Masculino e feminino','EF02LP11',8,[S('GATO é masculino; GATA é feminino.',PIC('gato')+LE('gato · gata')),S('O e A podem acompanhar as palavras.',LE('o gato · a gata'))],l=>{
    const [mas,fem,ex]=pick(GENEROS),ans=l%2?fem:mas,alternativas=l%2?[mas,mas+'a',fem+'s']:[fem,mas+'s',mas+'a'];
    return Q(l===4?`Complete a frase: ${l%2?'A':'O'} ___ correu. Pense em ${mas.toUpperCase()}.`:`Qual é a forma ${l%2?'feminina':'masculina'} de ${l%2?mas.toUpperCase():fem.toUpperCase()}?`,{pic:l===1?PIC(mas):LE(ex),opts:opts(ans,alternativas),ans,cls:'txt',ok:ex,dica:`Compare ${mas.toUpperCase()} e ${fem.toUpperCase()}.`,ajuda:LE(ex)});
  });
  const PLURAIS=[['gato','gatos'],['pato','patos'],['bola','bolas'],['flor','flores'],['pão','pães'],['leão','leões']];
  const num2p=U2('num2p','Singular e plural','EF02LP11',8,[S('Uma bola; duas bolas.',PIC('bola')+LE('bola · bolas')),S('O plural indica mais de um.',LE('uma flor · duas flores'))],l=>{
    const [sing,pl]=pick(PLURAIS),ans=l%2?pl:sing,er=l%2?[sing,sing+'es',sing+'s']:[pl,pl+'s',sing+'s'];
    const artigo=['bola','flor'].includes(sing)?'UMA':'UM';
    return Q(l===4?`Complete: ${artigo} ___.`:`Qual forma indica ${l%2?'mais de um':'um só'}?`,{pic:l===1?PIC(sing):LE(`${sing} · ${pl}`),opts:opts(ans,er),ans,cls:'txt',ok:`${sing.toUpperCase()} → ${pl.toUpperCase()}`,dica:`Um: ${sing}. Mais de um: ${pl}.`,ajuda:LE(`${sing} · ${pl}`)});
  });
  const GRAUS=[['gato','gatinho','gatão'],['bola','bolinha','bolona'],['casa','casinha','casarão'],['pato','patinho','patão']];
  const gra2p=U2('gra2p','Aumentativo e diminutivo','EF02LP11',8,[S('BOLINHA é uma bola pequena.',PIC('bola')+LE('bola · bolinha')),S('BOLONA é uma bola grande.',LE('bola · bolona'))],l=>{
    const [n,dim,aum]=pick(GRAUS),ans=l%2?dim:aum;
    const artigo=['gato','pato'].includes(n)?'O':'A';
    return Q(l===4?`Qual aumentativo combina com ${artigo} ${n.toUpperCase()} enorme?`:`Qual palavra sugere ${l%2?'tamanho pequeno':'tamanho grande'}?`,{pic:l===1?PIC(n):LE(n),opts:opts(ans,[n,dim,aum]),ans,cls:'txt',ok:ans.toUpperCase(),dica:`Compare ${dim.toUpperCase()} e ${aum.toUpperCase()}.`,ajuda:LE(`${dim} · ${aum}`)});
  });
  MOD(2,'Módulo 8 · Substantivo',[pc2p,gen2p,num2p,gra2p],'por');

  // M9 · Adjetivo, sentido e ação (CFP2 B14 p.119–128)
  const ADJETIVOS=[['bola','redonda','quadrada','listrada'],['gelo','frio','quente','macio'],['girafa','alta','baixa','pequena'],['sol','brilhante','escuro','molhado']];
  const adj2p=U2('adj2p','Como é?','EF02LP10',9,[S('A bola é redonda. REDONDA diz como ela é.',PIC('bola')+LE('bola redonda')),S('A palavra que diz como é chama adjetivo.',LE('a bola redonda'))],l=>{
    const [n,ans,e1,e2]=pick(ADJETIVOS);return Q(l===4?`Complete: ${n==='gelo'||n==='sol'?'O':'A'} ${n.toUpperCase()} é ___.`:`Como é o desenho de ${n.toUpperCase()}?`,{pic:PIC(n),opts:opts(ans,[e1,e2]),ans,cls:'txt',ok:`${n.toUpperCase()} ${ans.toUpperCase()}.`,dica:`Observe a característica de ${n.toUpperCase()}.`,ajuda:LE(ans)});
  });
  const SINONIMOS=[['feliz','alegre','triste','bravo'],['bonito','belo','feio','sujo'],['rápido','veloz','lento','parado'],['grande','enorme','pequeno','curto']];
  const sin2p=U2('sin2p','Sinônimos','EF02LP10',9,[S('FELIZ e ALEGRE têm sentidos parecidos.',LE('feliz · alegre')),S('Palavras de sentido parecido são sinônimos.',LE('bonito · belo'))],l=>{
    const [base,ans,e1,e2]=pick(SINONIMOS);return Q(l===4?`Bia está ${base.toUpperCase()}. Qual palavra pode entrar no lugar de ${base.toUpperCase()}?`:`Qual palavra tem sentido parecido com ${base.toUpperCase()}?`,{pic:l===1?LE(`${base} · ${ans}`):LE(base),opts:opts(ans,[e1,e2]),ans,cls:'txt',ok:`${base.toUpperCase()} e ${ans.toUpperCase()}.`,dica:'Procure uma palavra de sentido parecido.',ajuda:LE(ans)});
  });
  const ANTONIMOS=[['feliz','triste','alegre','contente'],['claro','escuro','brilhante','iluminado'],['grande','pequeno','enorme','gigante'],['quente','frio','morno','aquecido']];
  const ant2p=U2('ant2p','Antônimos','EF02LP10',9,[S('QUENTE e FRIO têm sentidos contrários.',LE('quente · frio')),S('Palavras de sentido contrário são antônimos.',LE('grande · pequeno'))],l=>{
    const [base,ans,e1,e2]=pick(ANTONIMOS);return Q(l===4?`O contrário de ${base.toUpperCase()} é ___.`:`Qual palavra tem sentido contrário a ${base.toUpperCase()}?`,{pic:l===1?LE(`${base} · ${ans}`):LE(base),opts:opts(ans,[e1,e2]),ans,cls:'txt',ok:`${base.toUpperCase()} × ${ans.toUpperCase()}.`,dica:'Procure uma palavra de sentido contrário.',ajuda:LE(ans)});
  });
  const ACOES=[['pular','pulou','pula','pulará'],['cantar','cantou','canta','cantará'],['brincar','brincou','brinca','brincará']];
  const aca2p=U2('aca2p','Ação e tempo','EF02LP10',9,[S('Bia PULA agora. PULA mostra a ação.',LE('Bia pula.')),S('ONTEM é passado; HOJE é presente; AMANHÃ é futuro.',LE('ontem · hoje · amanhã'))],l=>{
    const [base,pas,pre,fut]=pick(ACOES),tempo=l===1?'hoje':l===2?'ontem':l===3?'amanhã':pick(['ontem','hoje','amanhã']),ans=tempo==='ontem'?pas:tempo==='hoje'?pre:fut;
    return Q(`Complete: Bia ${tempo.toUpperCase()} ___. A ação é ${base.toUpperCase()}.`,{opts:shuffle([pas,pre,fut]).map(x=>O(x,x.toUpperCase())),ans,cls:'txt',ok:`Bia ${tempo} ${ans}.`,dica:`${tempo.toUpperCase()} indica ${tempo==='ontem'?'passado':tempo==='hoje'?'presente':'futuro'}.`,ajuda:l===1?LE(`hoje · ${pre}`):''});
  });
  MOD(2,'Módulo 9 · Adjetivo, sentido e ação',[adj2p,sin2p,ant2p,aca2p],'por');

  /* Unidades adicionadas abaixo na ordem exata do plano. */
});

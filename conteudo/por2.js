/* Língua Portuguesa · 2º ano. Plano: docs/PLANO-PORTUGUES.md, seção 4. Padrões de questão em letras.js.
   Frases e palavras próprias; a primeira coluna de cada linha é a figura. */
window.TRILHA_CONTEUDO.push(api => {
  const {U,MOD,D,pick,shuffle,rnd} = api, R = api.POR, a = 2;
  const {ordem,lacuna,grafia,forma,classes,toca,mista,q,OT,sil,tres,texto,cara,intro} = R;
  const fig = (nome,n) => ({v:nome,h:D.cie(n||nome,150),a:nome});   // figura sem o nome: o nome entregaria a resposta
  const unidade = (m,id,title,bncc,regras,gen) => U({ano:a,id,title,bncc,color:R.cores[m-1],intro:intro(regras),gen});

  /* ---------- Módulo 1 · Alfabeto ---------- */
  const INICIAIS = ['abelha','bola','casa','dado','elefante','faca','gato','ilha','janela','lata','mala','navio','ovo','pato','rato','sapo','tatu','uva','vaca','xícara','zebra'];
  const MAI = INICIAIS.map(n=>n[0].toUpperCase()), min = c => c.toLowerCase();
  const abc2p = unidade(1,'abc2p','Maiúscula e minúscula','EF01LP11, EF02LP07',[
    ['A mesma letra, dois tamanhos','Cada letra pode ser maiúscula ou minúscula.',sil(['A a','B b','G g'])],
    ['Quando usar a maiúscula','No começo da frase e no nome das pessoas.',['Bia','Oi! Meu nome é *B*ia.']]
  ],l=>{
    const n=pick(INICIAIS), c=n[0].toUpperCase(), ok=`${c} e ${min(c)} são a mesma letra.`;
    if (l===1) return q('Qual é a minúscula desta letra?',{pic:D.cie(n,110)+sil([c],0),opts:tres(min(c),MAI.map(min),2).map(OT),ans:min(c),cls:'txt curto',ok,dica:ok,ajuda:`${n[0]} de ${n}.`});
    if (l===2) return q('Qual é a maiúscula da primeira letra?',{pic:D.cie(n,120)+sil([n]),opts:tres(c,MAI,3).map(OT),ans:c,cls:'txt curto',ok,dica:ok});
    if (l===3) { const o=MAI.filter(x=>x!==c), e1=`${c} ${min(pick(o))}`, e2=`${pick(o)} ${min(c)}`;
      return q('Qual par mostra a mesma letra?',{pic:D.cie(n,120),opts:shuffle([`${c} ${min(c)}`,e1,e2]).map(OT),ans:`${c} ${min(c)}`,cls:'txt curto',ok,dica:ok}); }
    const ops=shuffle([n,...shuffle(INICIAIS.filter(x=>x!==n)).slice(0,2)]);
    return q(`Qual destas figuras tem o nome começado por ${c}?`,{opts:ops.map(x=>fig(x)),ans:n,cls:'figs',ok:`${D.Cap(n)} começa com ${c}.`,dica:`Os nomes são: ${ops.join(', ')}.`});
  });

  const VOG=['abelha','elefante','ilha','ovo','uva','avião','estrela','igreja','osso','urso','anel','escada'], CON=['bola','casa','dado','faca','gato','lata','mala','pato','rato','sapo','tatu','vaca'];
  const voc2p = unidade(1,'voc2p','Vogais e consoantes','EF02LP06',[
    ['As cinco vogais','A, E, I, O e U são as vogais. Elas aparecem em todas as sílabas.',['abelha','elefante','ilha']],
    ['As consoantes','As outras letras são consoantes, como B, C e D.',['bola','casa','dado']]
  ],l=>{
    const v=rnd(0,1)===1, n=pick(v?VOG:CON), c=n[0].toUpperCase(), tipo=v?'vogal':'consoante', ok=`${D.Cap(n)} começa com ${c}, que é ${tipo}.`, dica='As vogais são A, E, I, O e U.';
    if (l<=2) return q(l===1?`A letra ${c} é vogal ou consoante?`:'O nome da figura começa com vogal ou consoante?',{pic:l===1?D.cie(n,110)+sil([c],0):D.cie(n,150),opts:['vogal','consoante'].map(OT),ans:tipo,cls:'txt',ok,dica,ajuda:l===1?dica:''});
    if (l===3) { const ops=shuffle([n,...shuffle(v?CON:VOG).slice(0,2)]); return q(`Qual figura tem o nome começado por ${tipo}?`,{opts:ops.map(x=>fig(x)),ans:n,cls:'figs',ok,dica}); }
    const ls=[...new Set(n.normalize('NFD').replace(/[\u0300-\u036f]/g,''))], k=ls.filter(x=>'aeiou'.includes(x)).length;
    return {...q(`Quantas vogais diferentes há em “${n}”?`,{pic:D.cie(n,120)+sil([...n]),eq:'{?}',ans:k,ok:`Em “${n}”, as vogais diferentes são ${k}: ${ls.filter(x=>'aeiou'.includes(x)).map(x=>x.toUpperCase()).join(', ')}.`,dica}),t:'conta'};
  });

  const oab2p = ordem(a,1,'oab2p','Ordem alfabética','EF01LP10, EF02LP06',[
    ['A ordem do alfabeto','A, B, C, D, E, F, G, H, I, J, K, L, M, N, O, P, Q, R, S, T, U, V, W, X, Y, Z.',['abelha','bola','casa']],
    ['Compare a primeira letra','Bola vem antes de casa, porque B vem antes de C.',['bola','casa']]
  ],[['abelha','anel'],['bola','bebê'],['casa','copo'],['dado','dente'],['elefante','escada'],['faca','foca'],['gato','girafa'],['ilha','igreja'],['janela','jacaré'],['lata','lua'],['mala','mesa'],['navio','ninho'],['ovo','osso'],['pato','pipa'],['rato','rosa'],['sapo','sino'],['tatu','tomate'],['uva','urso'],['vaca','vela'],['zebra']],1);

  const nom2p = lacuna(a,1,'nom2p','Nome próprio','EF02LP01',[
    ['Nome de gente','O nome de uma pessoa sempre começa com letra maiúscula.',['Bia','Eu sou a *B*ia.']],
    ['Nome de bicho e de lugar','O nome de um bichinho e o nome de uma cidade também.',['cachorro','Meu cachorro é o *P*ingo.']]
  ],[
    ['Bia','Oi! Eu sou a ___.','Bia',['bia','bIa'],'Nome de pessoa começa com maiúscula.'],['Léo','Meu nome é ___.','Léo',['léo','lÉo'],'Nome de pessoa começa com maiúscula.'],['cachorro','Este é o ___, meu cachorro.','Pingo',['pingo','pinGo'],'O nome do bichinho começa com maiúscula.'],['gato','A gata ___ dorme muito.','Mimi',['mimi','miMi'],'O nome do bichinho começa com maiúscula.'],['cidade','Moro em ___.','Natal',['natal','naTal'],'Nome de cidade começa com maiúscula.'],['bandeira','Nosso país é o ___.','Brasil',['brasil','bRasil'],'Nome de país começa com maiúscula.'],['ler','Minha amiga ___ gosta de ler.','Ana',['ana','aNa'],'Nome de pessoa começa com maiúscula.'],['bola','Ganhei uma ___ nova.','bola',['Bola','boLa'],'Bola é nome de coisa: no meio da frase, minúscula.'],['bolo','Vovô fez um ___ de milho.','bolo',['Bolo','boLo'],'Bolo é nome de coisa: no meio da frase, minúscula.']
  ],{q:'Como se escreve a palavra que falta?',q4:'A palavra destacada está errada. Qual é a certa?'});
  MOD(2,'Módulo 1 · Alfabeto',[abc2p,voc2p,oab2p,nom2p],'por');

  /* ---------- Módulo 2 · Sílabas ---------- */
  const P = 'sol pão flor bo-la ca-sa ga-to pa-to sa-po ma-la da-do pi-pa fo-ca va-ca pei-xe cha-ve ja-ne-la ca-va-lo ba-na-na bo-ne-ca gi-ra-fa to-ma-te ca-dei-ra es-ca-da ma-ca-co te-sou-ra ce-nou-ra e-le-fan-te te-le-fo-ne bor-bo-le-ta tar-ta-ru-ga bi-ci-cle-ta he-li-cóp-te-ro hi-po-pó-ta-mo'.split(' ').map(x=>({n:x.replaceAll('-',''),s:x.split('-')}));
  const com = (...ns) => P.filter(w=>ns.includes(w.s.length));
  const junto = (w,k) => w.s.reduce((r,x,i)=>r+(i===0?'':i===k?'':'-')+x,'');
  const sil2p = unidade(2,'sil2p','Separar sílabas','EF02LP02',[
    ['Uma palma para cada parte','Fale devagar: ja-ne-la. Cada parte é uma sílaba.',D.cie('janela',130)+sil(['ja','ne','la'])],
    ['Toda sílaba tem vogal','Em bo-la, a primeira sílaba tem O e a segunda tem A.',D.cie('bola',130)+sil(['bo','la'])]
  ],l=>{
    const w=pick(l===1?com(2):l===2?com(2,3):l===3?com(3):com(3,4)), certa=w.s.join('-'), ok=`Separando: ${certa}.`;
    if (l===4) { const k=rnd(0,w.s.length-1); return q(`Qual sílaba falta em “${w.n}”?`,{pic:D.cie(w.n,130)+sil(w.s,-1,k),opts:tres(w.s[k],pick(P.filter(y=>y.s.length>2&&!y.s.includes(w.s[k]))).s.concat(['pa','lo','me'].filter(y=>!w.s.includes(y))),3).map(OT),ans:w.s[k],cls:'txt curto',ok,dica:ok}); }
    const errs=[...Array(w.s.length-1)].map((_,k)=>junto(w,k+1)).concat([w.n[0]+'-'+w.n.slice(1),w.n.slice(0,-1)+'-'+w.n.slice(-1)]);
    return q(`Como separamos “${w.n}” em sílabas?`,{pic:D.cie(w.n,140),opts:tres(certa,errs,l===1?2:3).map(OT),ans:certa,cls:R.cls([certa]),ok,dica:ok,ajuda:l===1?`Fale devagar e bata uma palma em cada parte de ${w.n}.`:''});
  });
  const qnt2p = unidade(2,'qnt2p','Quantas sílabas?','EF02LP02',[
    ['Conte as palmas','Bo-ne-ca: três palmas, três sílabas.',D.cie('boneca',130)+sil(['bo','ne','ca'])],
    ['Pode ter uma só','Sol tem uma sílaba.',D.cie('sol',130)+sil(['sol'])]
  ],l=>{
    const w=pick(l===1?com(2,3):l===2?com(1,2,3):com(2,3,4,5)), k=w.s.length, ok=`${D.Cap(w.s.join('-'))}: ${k} ${k===1?'sílaba':'sílabas'}.`, dica='Fale devagar e bata uma palma para cada sílaba.';
    if (l<=2) return {...q(`Quantas sílabas tem “${w.n}”?`,{pic:D.cie(w.n,130)+(l===1?sil(w.s):''),eq:'{?}',ans:k,ok,dica,ajuda:l===1?dica:''}),t:'conta'};
    if (l===3) { const ops=shuffle([w,...shuffle(P.filter(y=>y.s.length!==k)).slice(0,2)]); return q(`Qual figura tem o nome com ${k} ${k===1?'sílaba':'sílabas'}?`,{opts:ops.map(y=>fig(y.n)),ans:w.n,cls:'figs',ok,dica:`Os nomes são: ${ops.map(y=>y.s.join('-')).join(', ')}.`}); }
    const mais=rnd(0,1)===1, porN=n=>pick(P.filter(y=>y.s.length===n)), ops=shuffle([1,2,3,4]).slice(0,3).map(porN), c=[...ops].sort((x,y)=>x.s.length-y.s.length).at(mais?-1:0);
    return q(`Qual nome tem ${mais?'mais':'menos'} sílabas?`,{opts:shuffle(ops).map(y=>fig(y.n)),ans:c.n,cls:'figs',ok:`${ops.map(y=>D.Cap(y.s.join('-'))).join('. ')}.`,dica});
  });
  const des2p = unidade(2,'des2p','Desembaralhar sílabas','EF02LP02',[
    ['Fora de ordem','LA-BO não quer dizer nada. Na ordem certa, vira BOLA.',sil(['la','bo'])+D.cie('bola',130)],
    ['A ordem importa','TO-GA na ordem certa é GATO.',sil(['to','ga'])+D.cie('gato',130)]
  ],l=>{
    const w=pick(l<=2?com(2):l===3?com(3):com(3,4)); let e; do e=shuffle(w.s); while(e.join()===w.s.join());
    const ok=`Na ordem certa: ${w.s.join('-')}, ${w.n}.`, ops=shuffle([w,...shuffle(P.filter(y=>y!==w&&y.s.length>1)).slice(0,l===1?1:2)]);
    if (l===2) { const k=rnd(0,1); return q('Qual sílaba vem primeiro para formar o nome da figura?',{pic:D.cie(w.n,130)+sil(e),opts:e.map(OT),ans:w.s[0],cls:'txt curto',ok,dica:ok}); }
    if (l===4) { const errs=[]; for(let i=0;i<20&&errs.length<2;i++){const x=shuffle(w.s).join('');if(x!==w.n&&!errs.includes(x))errs.push(x);} return q('Junte as sílabas. Qual nome se forma?',{pic:D.cie(w.n,120)+sil(e),opts:shuffle([w.n,...errs]).map(OT),ans:w.n,cls:R.cls([w.n]),ok,dica:ok}); }
    return q('Ponha as sílabas em ordem. Que figura se forma?',{pic:sil(e),opts:ops.map(y=>fig(y.n)),ans:w.n,cls:'figs',ok,dica:ok,ajuda:l===1?`Começa com ${w.s[0].toUpperCase()}.`:''});
  });
  const tro2p = forma(a,2,'tro2p','Trocar uma sílaba','EF02LP02',[
    ['Troque só um pedaço','PATO sem PA e com GA vira GATO.',['pato','gato']],
    ['Tirar também muda','Tire o SA de SAPATO: sobra PATO.',['sapato','pato']]
  ],{q:'{}',direto:1,ok:'Fica assim: {b}.',base:false,dica:'Mude só a sílaba pedida e leia de novo.'},[
    ['pato','','gato',['pata','galo'],'O ___ bebeu o leite.','Em “pato”, troque PA por GA. O que fica?','gato'],['mala','','bola',['bala','mola'],'A ___ rolou na rua.','Em “mala”, troque MA por BO. O que fica?','bola'],['casa','','mesa',['caça','massa'],'O prato está na ___.','Em “casa”, troque CA por ME. O que fica?','mesa'],['foca','','vaca',['faca','foto'],'A ___ comeu capim.','Em “foca”, troque FO por VA. O que fica?','vaca'],['sapato','','pato',['sapo','gato'],'O ___ nada no lago.','Em “sapato”, tire SA. O que fica?','pato'],['janela','','panela',['canela','anel'],'A sopa está na ___.','Em “janela”, troque JA por PA. O que fica?','panela'],['macaco','','casaco',['maçã','macaca'],'Está frio! Vista o ___.','Em “macaco”, troque MACA por CASA. O que fica?','casaco'],['lua','','rua',['luva','lula'],'Olhe antes de atravessar a ___.','Em “lua”, troque LU por RU. O que fica?','transito'],['galinha','','linha',['gala','ninha'],'Costurei com ___ azul.','Em “galinha”, tire GA. O que fica?','camisa'],['cavalo','','cabelo',['caramelo','camelo'],'Penteei o ___.','Em “cavalo”, troque VA por BE. O que fica?','cabeca']
  ]);
  MOD(2,'Módulo 2 · Sílabas',[sil2p,qnt2p,des2p,tro2p],'por');

  /* ---------- Módulo 3 · Sons parecidos ---------- */
  const pb2p = grafia(a,3,'pb2p','P/B, T/D e F/V','EF02LP03',[
    ['Sons bem parecidos','P e B, T e D, F e V soam parecido. Fale devagar e preste atenção.',['pato','bola']],
    ['Uma letra muda tudo','Faca e vaca: só a primeira letra muda.',['faca','vaca']]
  ],[['pato','pa',['ba','da']],['bola','bo',['po','do']],['tatu','ta',['da','pa']],['dado','da',['ta','ba']],['foca','fo',['vo','po']],['vaca','va',['fa','ba']],['pipa','pi',['bi','ti']],['boneca','bo',['po','do']],['tomate','to',['do','bo']],['dente','den',['ten','fen']],['fogo','fo',['vo','bo']],['vela','ve',['fe','be']],['faca','fa',['va','pa']]],{semErro:1});

  const cq2p = grafia(a,3,'cq2p','C e QU','EF02LP03',[
    ['CA, CO, CU','Com A, O e U, usamos só o C.',['casa','copo','cubo']],
    ['QUE, QUI','Com E e I, usamos QU para o som não mudar.',['queijo','quiabo']]
  ],[['casa','ca',['qua','ka']],['copo','co',['quo','ko']],['cubo','cu',['qu','ku']],['queijo','quei',['cei','qei']],['quiabo','qui',['ci','qi']],['mosquito_aedes:o mosquito','qui',['ci','qi']],['macaco','ca',['qua','ka']],['cobra','co',['quo','ko']],['boneca','ca',['qua','ka']],['esqueleto:o esqueleto','que',['ce','qe']]],{semErro:1});

  const ggu2p = grafia(a,3,'ggu2p','G e GU','EF02LP03',[
    ['GA, GO, GU','Com A, O e U, usamos só o G.',['gato','fogo']],
    ['GUE, GUI','Com E e I, usamos GU para o som não mudar.',['foguete','guitarra']],
    ['GE, GI','Sem o U, o som é igual ao de J.',['gelo','girafa']]
  ],[['gato','ga',['gua','ja']],['fogo','go',['guo','jo']],['foguete','gue',['ge','je']],['guitarra','gui',['gi','ji']],['gelo','ge',['gue','je']],['girafa','gi',['gui','ji']],['galinha','ga',['gua','ja']],['formiga','ga',['gua','ja']],['geladeira','ge',['gue','je']],['formigueiro','gue',['ge','je']]]);

  const rr2p = grafia(a,3,'rr2p','R e RR','EF02LP03, EF02LP04',[
    ['R no começo é forte','No começo da palavra, usamos um R só.',['rato','rosa']],
    ['RR no meio é forte','Entre vogais, o som forte pede RR.',['carro','cachorro']],
    ['R no meio é fraco','Entre vogais, um R só tem som fraco.',['arara','girafa']]
  ],[['carro','rr',['r','h']],['cachorro','rr',['r','h']],['guitarra','rr',['r','h']],['borracha','rr',['r','h']],['rato','ra',['rra','ha']],['rosa','ro',['rro','ho']],['arara','rar',['rrar','lar']],['girafa','ra',['rra','la']],['coruja','ru',['rru','lu']],['rede','re',['rre','he']]]);
  MOD(2,'Módulo 3 · Sons parecidos',[pb2p,cq2p,ggu2p,rr2p],'por');

  /* ---------- Módulo 4 · S, SS, Ç, Z ---------- */
  const ss2p = grafia(a,4,'ss2p','S e SS','EF02LP04, EF03LP01',[
    ['SS entre vogais','Tem o som de sapo: pássaro, osso, vassoura.',['pássaro','osso','vassoura']],
    ['S entre vogais','Um S só tem som de Z: casa, mesa, rosa.',['casa','mesa','rosa']]
  ],[['pássaro','ss',['s','ç']],['osso','ss',['s','ç']],['vassoura','ss',['s','ç']],['girassol','ss',['s','ç']],['casa','s',['ss','z'],'A ___ tem porta azul.'],['mesa','s',['ss','z']],['rosa','s',['ss','z']],['camisa','s',['ss','z']],['tesoura','s',['ss','z']]]);

  const ce2p = grafia(a,4,'ce2p','C e Ç','EF02LP04, EF04LP01',[
    ['CE e CI','Antes de E e I, o C já tem som de S. Não leva cedilha.',['cenoura','cebola']],
    ['ÇA, ÇO e ÇU','Antes de A, O e U, precisa da cedilha.',['taça','laço','açúcar']]
  ],[['cenoura','ce',['çe','se']],['cebola','ce',['çe','se']],['cidade','ci',['çi','si']],['taça','ça',['ca','sa']],['laço','ço',['co','so']],['poço','ço',['co','so']],['maçã','çã',['cã','sã']],['açúcar','çú',['cú','sú']],['palhaço','ço',['co','so']],['alface','ce',['çe','se']]]);

  const sz2p = grafia(a,4,'sz2p','S e Z','EF02LP04, EF35LP13',[
    ['Z no começo','No começo da palavra, esse som sempre se escreve com Z.',['zebra','zíper']],
    ['No meio, pode ser S ou Z','Casa tem S e buzina tem Z. É preciso guardar a escrita.',['casa','buzina']]
  ],[['zebra','ze',['se','ce']],['zíper','zí',['sí','cí']],['buzina','zi',['si','ssi']],['cozinhar','zi',['si','ssi'],'Vovô gosta de ___.'],['casa','sa',['za','ça'],'A ___ tem telhado vermelho.'],['mesa','sa',['za','ça']],['rosa','sa',['za','ça']],['blusa','sa',['za','ça']],['camisa','sa',['za','ça']],['nariz','riz',['ris','riç']]]);

  const sx2p = classes(a,4,'sx2p','Sons do X','EF35LP13',{
    'som de CH':'como em xícara','som de Z':'como em exame','som de CS':'como em táxi'
  },[
    ['xícara','*x*ícara','som de CH'],['peixe','pei*x*e','som de CH'],['xadrez','*x*adrez','som de CH'],['caixa','cai*x*a','som de CH'],['lixeira','li*x*eira','som de CH'],
    ['exame','e*x*ame','som de Z'],['correr','e*x*ercício','som de Z'],['doar_roupa','e*x*emplo','som de Z'],
    ['táxi','tá*x*i','som de CS'],['musculo','fle*x*ão','som de CS'],['prego','fi*x*o','som de CS']
  ],{q:'Que som o X tem em “{}”?',g:'Em qual palavra o X tem {}?',n:'Só em uma palavra o X não tem {}. Qual?'});
  MOD(2,'Módulo 4 · S, SS, Ç, Z',[ss2p,ce2p,sz2p,sx2p],'por');

  /* ---------- Módulo 5 · Sons nasais e dígrafos ---------- */
  const mn2p = grafia(a,5,'mn2p','M antes de P e B','EF02LP05',[
    ['M antes de P e B','O som sai pelo nariz, e escrevemos M.',['tampa','bombom','lâmpada']],
    ['N antes das outras','Antes das outras letras, escrevemos N.',['dente','laranja','concha']]
  ],[['tampa','m',['n','ã']],['lâmpada','m',['n','ã']],['tambor','m',['n','ã']],['empada','m',['n','i']],['bombom:o bombom','mb',['nb','bb']],['pombo','mb',['nb','bb']],['dente','n',['m','i']],['laranja','n',['m','ã']],['concha','n',['m','u']],['pente','n',['m','i']],['elefante','n',['m','ã']]]);

  const til2p = grafia(a,5,'til2p','O til','EF02LP05',[
    ['O til','O til (~) mostra que o som sai também pelo nariz.',['pão','maçã','leão']],
    ['Onde ele fica','Em cima do A ou do O: maçã, pães, leões.',['maçã','leões','aviões']]
  ],[['pão','ão',['ao','am']],['maçã','çã',['ça','çan']],['mãe','ãe',['ae','ai']],['leão','ão',['ao','am']],['avião','ão',['ao','am']],['limão','ão',['ao','am']],['coração','ão',['ao','am']],['leões','ões',['oes','ois']],['aviões','ões',['oes','ois']],['balao:o balão','ão',['ao','am']]]);

  const lh2p = grafia(a,5,'lh2p','LH, L e NH','EF03LP03, EF02LP04',[
    ['LH e NH','O H muda o som do L e do N: folha, ninho.',['folha','ninho']],
    ['Só L ou só N','Sem o H, o som é outro: bola, boneca.',['bola','boneca']]
  ],[['folha','lh',['l','nh']],['coelho','lh',['l','nh']],['abelha','lh',['l','nh']],['milho','lh',['l','nh']],['ninho','nh',['n','lh']],['galinha','nh',['n','lh']],['minhoca','nh',['n','lh']],['joaninha','inh',['in','ilh']],['bola','la',['lha','nha']],['janela','la',['lha','nha']],['colher','lh',['l','nh']]]);

  const ch2p = grafia(a,5,'ch2p','CH e X','EF03LP03, EF35LP13',[
    ['O mesmo som','Chave tem CH e xícara tem X, mas o som é igual.',['chave','xícara']],
    ['Guarde a escrita','Veja a palavra, leia e escreva: assim ela fica na memória.',['chuva','peixe','caixa']]
  ],[['chave','cha',['xa','sa']],['chinelo','chi',['xi','si']],['chuva','chu',['xu','su']],['chapéu','cha',['xa','sa']],['cachorro','cho',['xo','so']],['concha','cha',['xa','sa']],['xícara','xí',['chí','sí']],['xadrez','xa',['cha','sa']],['peixe','xe',['che','se']],['caixa','xa',['cha','sa']],['lixeira','xei',['chei','sei']]]);
  MOD(2,'Módulo 5 · Sons nasais e dígrafos',[mn2p,til2p,lh2p,ch2p],'por');

  /* ---------- Módulo 6 · Encontros ---------- */
  const bl2p = grafia(a,6,'bl2p','BL, CL e FL','EF02LP04',[
    ['Duas consoantes juntas','O L entra logo depois da outra consoante: blusa, flor.',['blusa','flor']],
    ['Mais exemplos','Bicicleta tem CL, globo tem GL e planta tem PL.',['bicicleta','globo','planta']]
  ],[['blusa','bl',['b','br']],['bicicleta','cl',['c','cr']],['clipe','cl',['c','cr']],['flor','fl',['f','fr']],['globo','gl',['g','gr']],['planta','pl',['p','pr']]],{semErro:1});

  const br2p = grafia(a,6,'br2p','BR, CR, DR e TR','EF02LP04',[
    ['O R depois da consoante','Prato, trem, zebra: o R entra logo depois da outra consoante.',['prato','trem','zebra']],
    ['Não deixe o R fugir','Sem o R, a palavra muda: prato vira pato.',['prato','pato']]
  ],[['prato','pr',['p','pl']],['trem','tr',['t','tl']],['zebra','br',['b','bl']],['dragão','dr',['d','tr']],['grilo','gr',['g','gl']],['livro','vr',['v','vl']],['fralda','fr',['f','fl']],['cravo','cr',['c','cl']],['estrela','tr',['t','tl']],['princesa:a princesa','pr',['p','pl']]],{semErro:1});

  const al2p = grafia(a,6,'al2p','L ou U no fim da sílaba','EF35LP13, EF02LP04',[
    ['O mesmo som','No fim da sílaba, L e U soam igual: sol, chapéu.',['sol','chapéu']],
    ['Guarde a escrita','Anel, funil e girassol terminam com L. Chapéu e degrau, com U.',['anel','funil','degrau']]
  ],[['sol:o sol','ol',['ou','or']],['anel','el',['eu','éu']],['funil','il',['iu','io']],['girassol','ol',['ou','or']],['pulga','ul',['ou','ol']],['alface','al',['au','ao']],['golfinho','ol',['ou','or']],['chapéu','éu',['él','el']],['degrau','au',['al','ao']]]);

  const ge2p = grafia(a,6,'ge2p','GE, GI, JE e JI','EF35LP13',[
    ['O mesmo som','Antes de E e I, G e J têm o mesmo som.',['gelo','jegue']],
    ['Guarde a escrita','Girafa e relógio têm G. Jipe e berinjela têm J.',['girafa','jipe','berinjela']]
  ],[['gelo','ge',['je','gue']],['girafa','gi',['ji','gui']],['geladeira','ge',['je','gue']],['girassol','gi',['ji','gui']],['relógio','gi',['ji','gui']],['tigela','ge',['je','gue']],['jegue','je',['ge','gue']],['jipe','ji',['gi','gui']],['berinjela','je',['ge','gue']],['cobra:a jiboia','ji',['gi','gui']]]);
  MOD(2,'Módulo 6 · Encontros',[bl2p,br2p,al2p,ge2p],'por');

  /* ---------- Módulo 7 · Acento e pontuação ---------- */
  const ace2p = grafia(a,7,'ace2p','Acento agudo e circunflexo','EF02LP01, EF03LP04',[
    ['Acento agudo','O risquinho para a direita deixa o som aberto: jacaré, dominó.',['jacaré','dominó']],
    ['Acento circunflexo','O chapeuzinho deixa o som fechado: bebê, lâmpada.',['bebê','lâmpada']]
  ],[['jacaré','é',['e','ê']],['dominó','ó',['o','ô']],['pássaro','á',['a','â']],['árvore','á',['a','â']],['xícara','í',['i','î']],['bebê','ê',['e','é']],['lâmpada','â',['a','á']],['ônibus','ô',['o','ó']],['lápis','á',['a','â']],['relógio','ó',['o','ô']]]);

  const pto2p = lacuna(a,7,'pto2p','Ponto final, ? e !','EF02LP09',[
    ['Ponto final','Termina uma frase que conta algo.',['Ana','A bola é azul.']],
    ['Interrogação','Termina uma pergunta.',['Léo','Você viu a bola?']],
    ['Exclamação','Mostra alegria, susto ou admiração.',['Bia','Que bola linda!']]
  ],[
    ['Léo','Onde está meu lápis___','?',['.','!'],'É uma pergunta.'],['Bia','Que bolo gostoso___','!',['?',','],'Bia mostra alegria.'],['Ana','Meu gato é preto___','.',['?',','],'Ana conta algo.'],['Davi','Quer brincar comigo___','?',['.',','],'É uma pergunta.'],['Nina','Ai, que susto___','!',['?',','],'Nina mostra susto.'],['Caio','Hoje é terça-feira___','.',['?',','],'Caio conta algo.'],['Léo','Que horas são___','?',['.','!'],'É uma pergunta.'],['Bia','Oba, vamos à praia___','!',['?',','],'Bia mostra alegria.'],['Davi','A aula acabou às onze___','.',['?',','],'Davi conta algo.']
  ],{q:'Que sinal termina a fala?',q4:'O sinal destacado está errado. Qual é o certo?'});

  const DUPLAS=[['Bia','Você quer brincar?','Léo','Quero! Vamos jogar bola.'],['Ana','Que livro é esse?','Caio','É um livro de piratas.'],['Nina','Onde está o gato?','Davi','Ele está na caixa.'],['Léo','Quer um pedaço de bolo?','Bia','Quero, obrigada!'],['Caio','Que horas são?','Ana','São nove horas.'],['Davi','Quem fez a pipa?','Nina','Foi o meu avô.']];
  const rosto = n => ({v:n,h:`${cara(n)}<small>${n}</small>`,a:n});
  const fal2p = unidade(7,'fal2p','Quem fala?','EF03LP07, EF02LP09',[
    ['O balão mostra a fala','O balão fica perto de quem está falando.',['Bia','Vamos brincar?']],
    ['O travessão também','Nos livros, o travessão (—) mostra que alguém começou a falar.',['','— Vamos brincar? — perguntou Bia.']]
  ],l=>{
    const [n1,f1,n2,f2]=pick(DUPLAS), dica='Procure o nome perto da fala.', ok=`${n1} pergunta: “${f1}” ${n2} responde: “${f2}”`;
    const dois=`<div class="pilha">${texto(n1,f1)}${texto(n2,f2)}</div>`, outros=shuffle(['Bia','Léo','Ana','Davi','Nina','Caio'].filter(x=>x!==n1&&x!==n2));
    if (l===1) return q('Quem está falando?',{pic:texto(n1,f1),opts:shuffle([n1,n2]).map(rosto),ans:n1,cls:'figs',ok:`Quem fala é ${n1}.`,dica,ajuda:'O nome está embaixo do rosto.'},f1);
    if (l===2) { const p=rnd(0,1)===0; return q(p?'Quem fez a pergunta?':'Quem deu a resposta?',{pic:dois,opts:shuffle([n1,n2,outros[0]]).map(rosto),ans:p?n1:n2,cls:'figs',ok,dica}); }
    if (l===3) { const outra=shuffle(DUPLAS.filter(d=>d[0]!==n1)).slice(0,2).map(d=>d[3]); return q(`${n1} perguntou: “${f1}” Qual é a resposta?`,{pic:`<div class="trio">${D.cie(n1,120)}${D.cie(n2,120)}</div>`,opts:shuffle([f2,...outra]).map(OT),ans:f2,cls:'txt cie-txt',ok,dica:'A resposta fala do mesmo assunto da pergunta.'}); }
    const t=`— ${f1} — perguntou ${n1}.\n— ${f2} — respondeu ${n2}.`, p=rnd(0,1)===0;
    return q(p?'Leia o diálogo. Quem perguntou?':'Leia o diálogo. Quem respondeu?',{pic:texto('',t),opts:shuffle([n1,n2,outros[0]]).map(rosto),ans:p?n1:n2,cls:'figs',ok,dica:'Depois da fala vem o nome de quem falou.'},t);
  });

  const tip2p = classes(a,7,'tip2p','Tipos de frase','EF02LP09',{
    'pergunta':'quer uma resposta e termina com ponto de interrogação','emoção':'mostra alegria, susto ou admiração','informação':'conta alguma coisa'
  },[
    ['bola','Onde está a bola?','pergunta'],['bolo','Quem quer bolo?','pergunta'],['gato','O gato já comeu?','pergunta'],['relógio','Que horas são?','pergunta'],
    ['flor','Que flor linda!','emoção'],['aranha','Ai, uma aranha!','emoção'],['presente','Oba, um presente!','emoção'],['foguete','Uau, que foguete!','emoção'],
    ['sapo','O sapo pulou.','informação'],['trem','O trem chegou.','informação'],['galinha','A galinha botou um ovo.','informação'],['peixe','O peixe vive na água.','informação']
  ],{q:'O que esta frase mostra?',g:'Qual destas frases mostra {}?',n:'Só uma frase não mostra {}. Qual?'});
  MOD(2,'Módulo 7 · Acento e pontuação',[ace2p,pto2p,fal2p,tip2p],'por');

  /* ---------- Módulo 8 · Substantivo ---------- */
  const pc2p = classes(a,8,'pc2p','Próprio ou comum','EF02LP01, EF03LP08',{
    'nome próprio':'nome só daquela pessoa, bicho ou lugar, com letra maiúscula','nome comum':'nome de todas as coisas do mesmo tipo, com letra minúscula'
  },[
    ['Bia','*Bia* gosta de cantar.','nome próprio'],['cachorro','O cachorro *Pingo* late.','nome próprio'],['bandeira','Moro no *Brasil*.','nome próprio'],['gato','A gata *Mimi* mia.','nome próprio'],['cidade','A cidade de *Natal* é linda.','nome próprio'],
    ['bola','A *bola* é redonda.','nome comum'],['casa','Esta *casa* é grande.','nome comum'],['flor','A *flor* abriu.','nome comum'],['pato','O *pato* nada.','nome comum'],['livro','O *livro* é novo.','nome comum']
  ],{q:'A palavra destacada é nome próprio ou nome comum?',g:'Em qual frase o destaque é {}?',n:'Só em uma frase o destaque não é {}. Qual?'});

  const gen2p = forma(a,8,'gen2p','Masculino e feminino','EF35LP07',[
    ['O ou A','Com o masculino, usamos O. Com o feminino, usamos A.',['galo:o galo','galinha:a galinha']],
    ['O final pode mudar','Gato, gata. Menino, menina. Leão, leoa.',['gato','leão']]
  ],{q:'Qual é o feminino de “{}”?',inv:'“{}” é o feminino de qual palavra?',ok:'O feminino de “{a}” é “{b}”.'},[
    ['gato','gato','gata',['gatos','gatinho'],'A ___ mia no telhado.'],['pato','pato','pata',['patos','patão'],'A ___ cuida dos patinhos.'],['cachorro','cachorro','cachorra',['cachorros','cachorrão'],'A ___ teve filhotes.'],['leão','leão','leoa',['leona','leões'],'A ___ corre muito.'],['galo','galo','galinha',['gala','galos'],'A ___ botou um ovo.'],['vaca','boi','vaca',['boia','bois'],'A ___ dá leite.'],['crianca','menino','menina',['meninos','meninão'],'A ___ pulou corda.'],['macaco','macaco','macaca',['macacos','macacão'],'A ___ subiu na árvore.'],['Vovô','vovô','vovó',['vovôs','vova'],'A ___ fez um bolo.'],['rei','rei','rainha',['reia','reis'],'A ___ usa uma coroa.']
  ]);

  const num2p = forma(a,8,'num2p','Singular e plural','EF35LP07',[
    ['Um ou mais de um','Um só: singular. Mais de um: plural.',['bola:uma bola','aviões:dois aviões']],
    ['O S no final','Quase sempre, basta juntar S: bola, bolas. Flor vira flores, e pão vira pães.',['flor','pão']]
  ],{q:'Como fica “{}” quando há mais de um?',inv:'“{}” é o plural de qual palavra?',ok:'Um só: {a}. Mais de um: {b}.'},[
    ['bola','bola','bolas',['bolaes','bolinha'],'Ganhei duas ___.'],['gato','gato','gatos',['gates','gatinho'],'Vi três ___ na rua.'],['peixe','peixe','peixes',['peixis','peixão'],'Há cinco ___ no aquário.'],['flor','flor','flores',['flors','florzinha'],'Colhi quatro ___.'],['colher','colher','colheres',['colhers','colheris'],'Pegue duas ___.'],['pão','pão','pães',['pãos','pões'],'Comprei seis ___.'],['leão','leão','leões',['leãos','leães'],'Vi dois ___ no parque.'],['avião','avião','aviões',['aviãos','aviães'],'Passaram dois ___.'],['anel','anel','anéis',['anels','aneles'],'Ela tem três ___.'],['nuvem','nuvem','nuvens',['nuvems','nuves'],'O céu tem muitas ___.']
  ]);

  const gra2p = classes(a,8,'gra2p','Aumentativo e diminutivo','EF02LP11',{
    'diminutivo':'mostra que é pequeno: termina em -INHO, -INHA ou -ZINHO','aumentativo':'mostra que é grande: termina em -ÃO ou -ZÃO'
  },[
    ['gato','gatinho','diminutivo'],['bola','bolinha','diminutivo'],['pão','pãozinho','diminutivo'],['flor','florzinha','diminutivo'],['casa','casinha','diminutivo'],['peixe','peixinho','diminutivo'],
    ['cachorro','cachorrão','aumentativo'],['carro','carrão','aumentativo'],['casa','casarão','aumentativo'],['peixe','peixão','aumentativo'],['livro','livrão','aumentativo'],['sapo','sapão','aumentativo']
  ],{q:'“{}” está no aumentativo ou no diminutivo?',g:'Qual palavra está no {}?',n:'Só uma palavra não está no {}. Qual?'},{pal:1});
  MOD(2,'Módulo 8 · Substantivo',[pc2p,gen2p,num2p,gra2p],'por');

  /* ---------- Módulo 9 · Adjetivo, sentido e ação ---------- */
  const adj2p = lacuna(a,9,'adj2p','Como é?','EF03LP09, EF02LP10',[
    ['Como é?','Algumas palavras dizem como as coisas são. Elas se chamam adjetivos.',['gelo','O gelo é *frio*.']],
    ['Olhe e descreva','Grande, pequeno, alto, doce, macio: todos dizem como é.',['elefante','O elefante é *grande*.']]
  ],[
    ['gelo','O gelo é ___.','frio',['quente','seco'],'Frio diz como é o gelo.'],['girafa','A girafa é ___.','alta',['baixa','curta'],'Alta diz como é a girafa.'],['elefante','O elefante é ___.','pesado',['leve','magro'],'Pesado diz como é o elefante.'],['formiga','A formiga é ___.','pequena',['enorme','alta'],'Pequena diz como é a formiga.'],['limão','O limão é ___.','azedo',['doce','salgado'],'Azedo diz como é o gosto do limão.'],['tartaruga','A tartaruga é ___.','lenta',['rápida','veloz'],'Lenta diz como a tartaruga anda.'],['pena','A pena é ___.','leve',['pesada','dura'],'Leve diz como é a pena.'],['pedra','A pedra é ___.','dura',['macia','mole'],'Dura diz como é a pedra.'],['mel','O mel é ___.','doce',['azedo','salgado'],'Doce diz como é o gosto do mel.'],['fogo','O fogo é ___.','quente',['frio','gelado'],'Quente diz como é o fogo.']
  ],{q:'Que palavra diz como é?',q4:'A palavra destacada não combina com a figura. Qual combina?'});

  const sin2p = forma(a,9,'sin2p','Sinônimos','EF02LP10',[
    ['Quase o mesmo sentido','Alegre e feliz querem dizer quase a mesma coisa. São sinônimos.',['Bia','Estou alegre! Estou feliz!']],
    ['Troque e leia','Se o sentido não mudar, é sinônimo: o gato bonito, o gato belo.',['gato','O gato é *bonito*. O gato é *belo*.']]
  ],{q:'Qual palavra quer dizer quase o mesmo que “{}”?',inv:'“{}” quer dizer quase o mesmo que qual palavra?',ok:'“{a}” e “{b}” são sinônimos.',base:false},[
    ['Bia','alegre','feliz',['triste','brava'],'Bia ganhou um presente e ficou ___.'],['flor','bonita','bela',['feia','velha'],'Que flor ___!'],['correr','rápido','veloz',['lento','parado'],'O corredor ___ ganhou a corrida.'],['elefante','grande','enorme',['pequeno','fino'],'O elefante é ___.'],['casa','lar','moradia',['rua','escola'],'A casa é a nossa ___.'],['cachorro','cão','cachorro',['gato','cavalo'],'O ___ late.'],['presente','ganhar','receber',['perder','dar'],'Adoro ___ presentes.'],['conversar','falar','dizer',['calar','ouvir'],'Quero ___ uma coisa a você.'],['caixa','achar','encontrar',['perder','esconder'],'Vou ___ o lápis perdido.']
  ]);

  const ant2p = forma(a,9,'ant2p','Antônimos','EF02LP10',[
    ['O contrário','Quente é o contrário de frio. São antônimos.',['fogo:quente','gelo:frio']],
    ['IN- e DES-','Às vezes basta um pedacinho no começo: feliz, infeliz; fazer, desfazer.',['','feliz · *in*feliz']]
  ],{q:'Qual é o contrário de “{}”?',inv:'“{}” é o contrário de qual palavra?',ok:'“{a}” é o contrário de “{b}”.',base:false},[
    ['fogo','quente','frio',['morno','aceso'],'O gelo é ___.','','gelo'],['elefante','grande','pequeno',['alto','gordo'],'O ratinho é ___.','','rato'],['sol','dia','noite',['manhã','luz'],'A Lua brilha à ___.','','ceu_escuro'],['tartaruga','devagar','depressa',['parado','longe'],'O foguete sobe ___.','','foguete'],['caixa','abrir','fechar',['guardar','pegar'],'Está frio, vou ___ a janela.','','janela'],['girafa','alto','baixo',['magro','comprido'],'O banquinho é ___.','','cadeira'],['copo','cheio','vazio',['fundo','limpo'],'Bebi tudo! O copo está ___.','','copo_vazio'],['Bia','feliz','infeliz',['alegre','contente'],'Sem amigos, o patinho era ___.','','pato'],['escada','subir','descer',['pular','cair'],'Do alto da escada, só resta ___.'],['pena','leve','pesado',['macio','fino'],'O elefante é ___.','','elefante']
  ]);

  const tempos=[['correr','Léo','no parque','correu','corre','correrá'],['regar','Davi','as plantas','regou','rega','regará'],['ler','Ana','um livro','leu','lê','lerá'],['varrer','Léo','a sala','varreu','varre','varrerá'],['ouvir_musica','Caio','uma música','ouviu','ouve','ouvirá'],['plantar_arvore','Ana','uma árvore','plantou','planta','plantará'],['beber_agua','Nina','água','bebeu','bebe','beberá'],['lavar_maos','Bia','as mãos','lavou','lava','lavará']];
  const quando=[['Ontem','passado: já aconteceu'],['Neste momento','presente: acontece agora'],['Amanhã','futuro: ainda vai acontecer']];
  const aca2p = lacuna(a,9,'aca2p','Ação e tempo','EF03LP08, EF05LP05',[
    ['A palavra da ação','Correr, ler, beber: essas palavras mostram o que alguém faz. São verbos.',['correr','Léo *corre* no parque.']],
    ['Ontem, agora, amanhã','O verbo muda com o tempo: ontem correu, agora corre, amanhã correrá.',['ontem:ontem','hoje:hoje','amanha:amanhã']]
  ],tempos.flatMap(t=>quando.map(([w,e],k)=>[t[0],`${w}, ${t[1]} ___ ${t[2]}.`,t[3+k],[3,4,5].filter(i=>i!==3+k).map(i=>t[i]),`“${w}” mostra o ${e}.`])),{q:'Que palavra completa a frase?',q4:'A palavra destacada está no tempo errado. Qual é a certa?'});
  MOD(2,'Módulo 9 · Adjetivo, sentido e ação',[adj2p,sin2p,ant2p,aca2p],'por');
});

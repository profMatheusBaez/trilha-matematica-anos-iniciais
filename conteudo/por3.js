/* Língua Portuguesa · 3º ano · docs/PLANO-PORTUGUES.md §5.
   Questões e frases próprias, usando apenas U(), opc e conta. */
window.TRILHA_CONTEUDO.push(api => {
  const { U, MOD, pick, shuffle, D } = api;
  const ano=3, cor=['#1565c0','#2e7d32','#e65100','#6a1b9a','#c2185b','#00838f','#5d4037','#3949ab','#558b2f'];
  const O=(v,h=v)=>({v,h}), q=(p,extra)=>({t:'opc',p,s:p,...extra});
  const P=(p,html)=>({p,s:p,html}), L=t=>D.leitura(t);
  const opts=(c,e)=>shuffle([c,...shuffle([...new Set(e)].filter(x=>x!==c)).slice(0,2)]).map(x=>O(x,String(x).toUpperCase()));
  const unit=(id,title,m,bncc,intro,gen)=>U({ano,id,title,color:cor[m-1],bncc,intro,gen});
  const css=(s)=>String(s).toUpperCase();
  /* Para escolha de classe ou forma: uma linha = [exemplo, pergunta, certa, erros].
     N1 com exemplo destacado; N2 muda exemplo; N3 retira ajuda; N4 aplica em frase.
     O enunciado contém tudo que a fala contém. */
  function escolha(id,title,m,bncc,exp,linhas){
    const B=linhas.map(([texto,p,c,e])=>({texto,p,c,e})), a=B[0];
    return unit(id,title,m,bncc,[P(exp,L(a.texto)),P(`Veja como resolver: ${a.p} ${a.c}.`,L(a.texto+' → '+a.c))],l=>{
      const x=pick(B), p=l===4?`Leia a frase e responda: ${x.p}`:x.p;
      return q(p,{pic:L(x.texto),opts:opts(x.c,x.e),ans:x.c,cls:'txt',ok:`${x.c}.`,dica:`Observe ${x.texto}.`,ajuda:l===1?`${a.texto} → ${a.c}`:''});
    });
  }
  function grafia(id,title,m,bncc,exp,linhas){
    const B=linhas.map(([c,e1,e2,frase])=>({c,e1,e2,frase})), a=B[0];
    return unit(id,title,m,bncc,[P(exp,L(a.c)),P(`Observe a escrita de ${a.c}.`,L(a.c))],l=>{
      const x=pick(B), p=l===4?`Qual palavra completa: ${x.frase.replace('___','?')}`:`Qual palavra está escrita corretamente?`;
      return q(p,{pic:l===4?L(x.frase.replace('___','___')):l===1?L(a.c):'',opts:opts(x.c,[x.e1,x.e2]),ans:x.c,cls:'txt',ok:x.frase.replace('___',x.c),dica:`Confira as letras de ${x.c}.`,ajuda:l===1?x.c:''});
    });
  }
  function palavra(id,title,m,bncc,exp,frases,alvo){
    const A=frases.map(([f,idx])=>({f:f.split(' '),idx})),a=A[0];
    return unit(id,title,m,bncc,[P(exp,L(a.f.join(' '))),P(`Na frase, ${a.f[a.idx]} é ${alvo}.`,L(a.f.join(' ')))],l=>{
      const x=pick(A), p=`Toque na palavra que é ${alvo}.`;
      if(l<=2)return q(p,{pic:L(x.f.join(' ')),opts:x.f.map((w,i)=>O(String(i),w)),ans:String(x.idx),cls:x.f.length<=4?'fila':'txt',ok:`${x.f[x.idx]} é ${alvo}.`,dica:`Procure a palavra que indica ${alvo}.`,ajuda:l===1?`Pergunte: qual palavra é ${alvo}?`:''});
      const certa=x.f[x.idx], err=x.f.filter((_,i)=>i!==x.idx);
      return q(l===3?`Qual palavra é ${alvo}?`:`Complete com ${alvo}: ${x.f.map((w,i)=>i===x.idx?'___':w).join(' ')}`,{opts:opts(certa,err),ans:certa,cls:'txt',ok:`${certa} é ${alvo}.`,dica:`Leia a frase: ${x.f.join(' ')}`,ajuda:''});
    });
  }

  /* Módulo 1 · CFP3 B1 p.4–14 */
  const oab3p=escolha('oab3p','Ordem até a 2ª letra',1,'EF03LP01','Compare uma letra por vez, da esquerda para a direita.',[
    ['CASA · CAVALO · CENOURA','Qual vem primeiro no alfabeto?','CASA',['CAVALO','CENOURA']],
    ['BOLA · BULE · BICO','Qual vem primeiro no alfabeto?','BICO',['BOLA','BULE']],
    ['PATO · PIPA · PERA','Qual vem primeiro no alfabeto?','PATO',['PIPA','PERA']],
    ['GATO · GIRAFA · GOTA','Qual vem primeiro no alfabeto?','GATO',['GIRAFA','GOTA']]
  ]);
  const cls3p=escolha('cls3p','Quantidade de sílabas',1,'EF03LP05','Uma, duas, três ou mais sílabas dão nomes diferentes.',[
    ['SOL = SOL','Como se chama a palavra com uma sílaba?','monossílaba',['dissílaba','trissílaba']],
    ['BO-LA','Como se chama a palavra com duas sílabas?','dissílaba',['monossílaba','trissílaba']],
    ['JA-NE-LA','Como se chama a palavra com três sílabas?','trissílaba',['dissílaba','polissílaba']],
    ['E-LE-FAN-TE','Como se chama a palavra com quatro sílabas?','polissílaba',['trissílaba','dissílaba']]
  ]);
  const ton3p=escolha('ton3p','Sílaba tônica',1,'EF03LP06','A sílaba tônica é a parte falada com mais força.',[
    ['CA-FÉ','Qual é a sílaba tônica?','FÉ',['CA','CAFÉ']],
    ['JA-NE-LA','Qual é a sílaba tônica?','NE',['JA','LA']],
    ['MÉ-DI-CO','Qual é a sílaba tônica?','MÉ',['DI','CO']],
    ['CA-VA-LO','Qual é a sílaba tônica?','VA',['CA','LO']]
  ]);
  const mpb3p=grafia('mpb3p','M antes de P e B',1,'EF03LP01','Antes de P e B, usamos M em palavras como TAMPA.',[
    ['tampa','tanpa','tãpa','A ___ FECHOU O POTE.'],
    ['lâmpada','lânpada','lâpada','A ___ ACENDEU.'],
    ['empada','enpada','epada','A ___ ASSOU.'],
    ['bombom','bonbom','bobom','O ___ É DOCE.']
  ]);
  MOD(3,'Módulo 1 · Alfabeto e sílaba',[oab3p,cls3p,ton3p,mpb3p],'por');

  /* Módulo 2 · CFP3 B2 p.22–30 */
  const env3p=escolha('env3p','Encontro vocálico',2,'EF03LP02','Duas vogais próximas podem ficar juntas ou em sílabas diferentes.',[
    ['PAI','Em PAI, AI é encontro de vogais em uma sílaba?','sim',['não','três sílabas']],
    ['SA-Í-DA','Em SAÍDA, A e Í ficam na mesma sílaba?','não',['sim','não há vogais']],
    ['BOI','Em BOI, OI fica na mesma sílaba?','sim',['não','três sílabas']],
    ['LU-A','Em LUA, U e A ficam na mesma sílaba?','não',['sim','não há vogais']]
  ]);
  const enc3p=escolha('enc3p','Encontro consonantal',2,'EF03LP02','Em PRATO, P e R aparecem juntos e os dois sons são ouvidos.',[
    ['PRATO','Quais consoantes estão juntas?','PR',['PA','RA']],
    ['BLUSA','Quais consoantes estão juntas?','BL',['BU','LU']],
    ['TREM','Quais consoantes estão juntas?','TR',['TE','RE']],
    ['FLOR','Quais consoantes estão juntas?','FL',['FO','LO']]
  ]);
  const dig3p=escolha('dig3p','Dígrafos',2,'EF03LP02','Dígrafo são duas letras para representar um som.',[
    ['CHAVE','Qual par de letras forma um som só?','CH',['CA','AV']],
    ['NINHO','Qual par de letras forma um som só?','NH',['NI','HO']],
    ['CARRO','Qual par de letras forma um som só?','RR',['CA','RO']],
    ['FOLHA','Qual par de letras forma um som só?','LH',['FO','HA']]
  ]);
  const eio3p=grafia('eio3p','E/I, O/U, EI, OU',2,'EF03LP01','Observe as vogais de cada palavra antes de completar.',[
    ['peixe','pêxe','pixe','O ___ NADA.'],
    ['queijo','quijo','qujo','O ___ DERRETEU.'],
    ['tesoura','tesora','tizoura','A ___ CORTOU O PAPEL.'],
    ['ouvido','ovido','ovído','O ___ ESCUTOU.']
  ]);
  MOD(3,'Módulo 2 · Encontros e dígrafos',[env3p,enc3p,dig3p,eio3p],'por');

  /* Módulo 3 · CFP3 B3 p.35–42 */
  const pon3p=escolha('pon3p','Sinais de pontuação',3,'EF03LP07','O sinal final mostra se contamos, perguntamos ou exclamamos.',[
    ['BIA CHEGOU __','Qual sinal termina uma informação?','.', ['?','!']],
    ['ONDE ESTÁ O GATO __','Qual sinal termina uma pergunta?','?',['.','!']],
    ['QUE DIA LINDO __','Qual sinal expressa admiração?','!',['.','?']],
    ['A BOLA ROLOU __','Qual sinal termina uma afirmação?','.', ['?','!']]
  ]);
  const vir3p=escolha('vir3p','Vírgula em listas',3,'EF03LP07','A vírgula separa itens de uma lista.',[
    ['BIA PEGOU BOLA PIPA E DADO','Qual frase separa a lista?','Bia pegou bola, pipa e dado.',['Bia pegou, bola pipa e dado.','Bia pegou bola pipa, e dado.']],
    ['ANA VIU GATO PATO E SAPO','Qual frase separa a lista?','Ana viu gato, pato e sapo.',['Ana, viu gato pato e sapo.','Ana viu gato pato, e sapo.']],
    ['LÉO LEVOU LÁPIS LIVRO E RÉGUA','Qual frase separa a lista?','Léo levou lápis, livro e régua.',['Léo, levou lápis livro e régua.','Léo levou lápis livro, e régua.']],
    ['NINA PLANTOU ROSA CRAVO E FLOR','Qual frase separa a lista?','Nina plantou rosa, cravo e flor.',['Nina, plantou rosa cravo e flor.','Nina plantou rosa cravo, e flor.']]
  ]);
  const afn3p=escolha('afn3p','Afirmativa e negativa',3,'EF03LP07','NÃO pode transformar uma afirmação em negação.',[
    ['BIA PULOU','Qual frase nega a ação?','Bia não pulou.',['Bia pulou.','Bia pulou muito.']],
    ['O GATO DORMIU','Qual frase nega a ação?','O gato não dormiu.',['O gato dormiu.','O gato dormiu cedo.']],
    ['LÉO CANTOU','Qual frase afirma a ação?','Léo cantou.',['Léo não cantou.','Léo nunca cantou.']],
    ['A BOLA ROLOU','Qual frase afirma a ação?','A bola rolou.',['A bola não rolou.','A bola nunca rolou.']]
  ]);
  const exi3p=escolha('exi3p','Exclamar ou perguntar',3,'EF03LP07','Uma pergunta pede resposta; uma exclamação mostra emoção.',[
    ['ONDE ESTÁ A PIPA?','Que tipo de frase é esta?','interrogativa',['exclamativa','afirmativa']],
    ['QUE PIPA LINDA!','Que tipo de frase é esta?','exclamativa',['interrogativa','negativa']],
    ['VOCÊ VIU A PIPA?','Que tipo de frase é esta?','interrogativa',['exclamativa','negativa']],
    ['VIVA, ACHAMOS A PIPA!','Que tipo de frase é esta?','exclamativa',['interrogativa','negativa']]
  ]);
  MOD(3,'Módulo 3 · Frases e pontuação',[pon3p,vir3p,afn3p,exi3p],'por');


  /* Módulo 4 · CFP3 B3–B4 p.43–45,75–80 */
  const lu3p=grafia('lu3p','L ou U no fim',4,'EF03LP01','No fim da sílaba, L e U podem soar parecidos; observe a escrita.',[
    ['anel','aneu','anelu','O ___ BRILHOU.'],
    ['funil','funiu','funio','O ___ AJUDOU.'],
    ['degrau','degral','degrao','O ___ É ALTO.'],
    ['chapéu','chapél','chapeu','O ___ CAIU.']
  ]);
  const gue3p=grafia('gue3p','GA, GO, GU, GUE, GUI',4,'EF03LP01','O U de GUE e GUI ajuda a conservar o som de G.',[
    ['gato','guato','jato','O ___ MIOU.'],
    ['gelo','guelo','jelo','O ___ DERRETEU.'],
    ['foguete','fogete','fogueti','O ___ SUBIU.'],
    ['guitarra','gitarra','güitarra','A ___ TEM CORDAS.']
  ]);
  const h3p=grafia('h3p','H inicial e LH',4,'EF03LP01','No começo, o H não tem som. Em LH, as duas letras formam um som.',[
    ['helicóptero','elicóptero','helicoptero','O ___ POUSOU.'],
    ['hipopótamo','ipopótamo','hipopotamo','O ___ NADOU.'],
    ['folha','foia','folia','A ___ CAIU.'],
    ['coelho','coelo','coelio','O ___ PULOU.']
  ]);
  const xch3p=grafia('xch3p','X ou CH',4,'EF03LP01','Algumas palavras usam X; outras, CH.',[
    ['xícara','chícara','xicara','A ___ TEM LEITE.'],
    ['xadrez','chadrez','xadrezs','O ___ TEM PEÇAS.'],
    ['chave','xave','chavi','A ___ ABRIU A PORTA.'],
    ['chinelo','xinelo','chinellu','O ___ É AZUL.']
  ]);
  MOD(3,'Módulo 4 · Ortografia I',[lu3p,gue3p,h3p,xch3p],'por');

  /* Módulo 5 · CFP3 B4 p.49–59,81–84 */
  const ace3p=grafia('ace3p','Acento agudo e circunflexo',5,'EF03LP04','Compare Á com Â e observe o acento da palavra.',[
    ['pássaro','passaro','pâssaro','O ___ CANTOU.'],
    ['lâmpada','lampada','lámpada','A ___ ACENDEU.'],
    ['xícara','xicara','xîcara','A ___ CAIU.'],
    ['árvore','arvore','ârvore','A ___ CRESCEU.']
  ]);
  const til3p=escolha('til3p','Til e plural de -ão',5,'EF03LP04','O til marca som nasal. O plural de -ão pode terminar de formas diferentes.',[
    ['UM PÃO → DOIS ?','Qual é o plural de PÃO?','pães',['pãos','pões']],
    ['UM LEÃO → DOIS ?','Qual é o plural de LEÃO?','leões',['leãos','leães']],
    ['UM IRMÃO → DOIS ?','Qual é o plural de IRMÃO?','irmãos',['irmães','irmões']],
    ['UM AVIÃO → DOIS ?','Qual é o plural de AVIÃO?','aviões',['aviães','aviãos']]
  ]);
  const art3p=escolha('art3p','Artigos',5,'EF03LP08','O, A, UM e UMA acompanham substantivos.',[
    ['__ GATO DORMIU','Qual artigo definido completa a frase?','O',['UM','A']],
    ['__ BOLA ROLOU','Qual artigo definido completa a frase?','A',['UMA','O']],
    ['__ PATO APARECEU','Qual artigo indefinido completa a frase?','UM',['O','UMA']],
    ['__ PIPA VOOU','Qual artigo indefinido completa a frase?','UMA',['A','UM']]
  ]);
  const sz3p=grafia('sz3p','AS/ES e AZ/EZ',5,'EF03LP01','No fim de palavras, S e Z têm grafias diferentes.',[
    ['paz','pas','pass','A ___ É IMPORTANTE.'],
    ['feliz','felis','feliss','BIA ESTÁ ___.'],
    ['capaz','capas','capass','LÉO É ___.'],
    ['atrás','atraz','atrass','O GATO FICOU ___.']
  ]);
  MOD(3,'Módulo 5 · Acento e artigo',[ace3p,til3p,art3p,sz3p],'por');

  /* Módulo 6 · CFP3 B5 p.62–74 */
  const pc3p=escolha('pc3p','Próprio e comum',6,'EF03LP08','Nome próprio identifica alguém; nome comum dá nome a uma classe.',[
    ['BIA VIU UMA BOLA','BIA é nome próprio ou comum?','próprio',['comum','coletivo']],
    ['LÉO VIU UM GATO','GATO é nome próprio ou comum?','comum',['próprio','coletivo']],
    ['ANA PEGOU UMA PIPA','ANA é nome próprio ou comum?','próprio',['comum','coletivo']],
    ['NINA ABRIU A PORTA','PORTA é nome próprio ou comum?','comum',['próprio','coletivo']]
  ]);
  const col3p=escolha('col3p','Coletivos',6,'EF03LP08','Um coletivo nomeia um grupo.',[
    ['MUITOS PEIXES','Qual coletivo nomeia um grupo de peixes?','cardume',['alcateia','enxame']],
    ['MUITAS ABELHAS','Qual coletivo nomeia um grupo de abelhas?','enxame',['cardume','rebanho']],
    ['MUITOS LOBOS','Qual coletivo nomeia um grupo de lobos?','alcateia',['cardume','enxame']],
    ['MUITOS PÁSSAROS','Qual coletivo pode nomear um grupo de pássaros?','bando',['cardume','alcateia']]
  ]);
  const gen3p=escolha('gen3p','Gênero',6,'EF03LP08','O gênero de alguns substantivos muda com a palavra.',[
    ['O GATO → A ?','Qual é a forma feminina de GATO?','gata',['gato','gatos']],
    ['O PATO → A ?','Qual é a forma feminina de PATO?','pata',['pato','patos']],
    ['O CAVALO → A ?','Qual é a forma feminina de CAVALO?','égua',['cavala','cavalo']],
    ['O LEÃO → A ?','Qual é a forma feminina de LEÃO?','leoa',['leão','leões']]
  ]);
  const grn3p=escolha('grn3p','Número e grau',6,'EF03LP08','Plural indica vários; diminutivo e aumentativo indicam tamanho.',[
    ['UMA BOLA → DUAS ?','Qual é o plural de BOLA?','bolas',['bola','bolinhas']],
    ['UM GATO → DOIS ?','Qual é o plural de GATO?','gatos',['gato','gatão']],
    ['BOLA PEQUENA','Qual é o diminutivo de BOLA?','bolinha',['bolona','bolas']],
    ['GATO GRANDE','Qual é o aumentativo de GATO?','gatão',['gatinho','gatos']]
  ]);
  MOD(3,'Módulo 6 · Substantivo',[pc3p,col3p,gen3p,grn3p],'por');


  /* Módulo 7 · CFP3 B6 p.87–96 */
  const sin3p=escolha('sin3p','Sinônimo e antônimo',7,'EF03LP09','Sinônimo tem sentido parecido; antônimo, sentido contrário.',[
    ['FELIZ','Qual é um sinônimo de FELIZ?','alegre',['triste','bravo']],
    ['GRANDE','Qual é um antônimo de GRANDE?','pequeno',['enorme','gigante']],
    ['RÁPIDO','Qual é um sinônimo de RÁPIDO?','veloz',['lento','parado']],
    ['QUENTE','Qual é um antônimo de QUENTE?','frio',['morno','aquecido']]
  ]);
  const adj3p=palavra('adj3p','Adjetivo',7,'EF03LP09','Adjetivo indica como algo ou alguém é.',[
    ['O gato curioso dormiu',2],['A bola vermelha rolou',2],
    ['O sapo pequeno pulou',2],['A flor bonita nasceu',2]
  ],'adjetivo (característica)');
  const pro3p=palavra('pro3p','Pronome no lugar do nome',7,'EF03LP08','Um pronome pode substituir o nome sem repeti-lo.',[
    ['Ela pegou a bola',0],['Ele viu o pato',0],
    ['Nós vimos a pipa',0],['Eles abriram a porta',0]
  ],'pronome (substitui um nome)');
  const sz23p=escolha('sz23p','S com som de Z',7,'EF03LP01','Um S entre vogais pode ter som de Z; observe -ESA e -EZA.',[
    ['CASA','Qual letra entre vogais soa como Z?','S',['SS','Ç']],
    ['MESA','Qual letra entre vogais soa como Z?','S',['SS','X']],
    ['PRINCESA','Qual é a terminação de PRINCESA?','ESA',['EZA','ESSA']],
    ['BELEZA','Qual é a terminação de BELEZA?','EZA',['ESA','ESSA']]
  ]);
  MOD(3,'Módulo 7 · Palavras que qualificam',[sin3p,adj3p,pro3p,sz23p],'por');

  /* Módulo 8 · CFP3 B7 p.100–105 */
  const ver3p=escolha('ver3p','Verbo: ação ou fenômeno',8,'EF03LP08','Verbo pode indicar ação ou fenômeno da natureza.',[
    ['BIA PULA','Qual palavra indica a ação?','PULA',['BIA','A']],
    ['LÉO CANTA','Qual palavra indica a ação?','CANTA',['LÉO','O']],
    ['CHOVEU DE NOITE','Qual palavra indica fenômeno da natureza?','CHOVEU',['DE','NOITE']],
    ['TROVEJOU CEDO','Qual palavra indica fenômeno da natureza?','TROVEJOU',['CEDO','DE']]
  ]);
  const pre3p=escolha('pre3p','Presente',8,'EF03LP08','Presente indica o que acontece agora.',[
    ['HOJE BIA ___','Qual forma completa no presente?','canta',['cantou','cantará']],
    ['AGORA LÉO ___','Qual forma completa no presente?','pula',['pulou','pulará']],
    ['HOJE NINA ___','Qual forma completa no presente?','brinca',['brincou','brincará']],
    ['AGORA DAVI ___','Qual forma completa no presente?','corre',['correu','correrá']]
  ]);
  const pas3p=escolha('pas3p','Pretérito',8,'EF03LP08','Pretérito indica o que já aconteceu.',[
    ['ONTEM BIA ___','Qual forma completa no passado?','cantou',['canta','cantará']],
    ['ONTEM LÉO ___','Qual forma completa no passado?','pulou',['pula','pulará']],
    ['ANTES NINA ___','Qual forma completa no passado?','brincou',['brinca','brincará']],
    ['ONTEM DAVI ___','Qual forma completa no passado?','correu',['corre','correrá']]
  ]);
  const fut3p=escolha('fut3p','Futuro',8,'EF03LP08','Futuro indica o que ainda vai acontecer.',[
    ['AMANHÃ BIA ___','Qual forma completa no futuro?','cantará',['canta','cantou']],
    ['AMANHÃ LÉO ___','Qual forma completa no futuro?','pulará',['pula','pulou']],
    ['DEPOIS NINA ___','Qual forma completa no futuro?','brincará',['brinca','brincou']],
    ['AMANHÃ DAVI ___','Qual forma completa no futuro?','correrá',['corre','correu']]
  ]);
  MOD(3,'Módulo 8 · Verbo',[ver3p,pre3p,pas3p,fut3p],'por');

  /* Módulo 9 · CFP3 B1/B7 p.16–19,106–112 */
  const suj3p=escolha('suj3p','Sujeito e predicado',9,'EF03LP08','Sujeito é de quem se fala; predicado conta algo sobre ele.',[
    ['O GATO DORMIU','De quem se fala?','O GATO',['DORMIU','O']],
    ['BIA PULOU','De quem se fala?','BIA',['PULOU','O']],
    ['A BOLA ROLOU','O que se conta sobre a bola?','ROLOU',['A BOLA','A']],
    ['LÉO CANTOU','O que se conta sobre Léo?','CANTOU',['LÉO','O']]
  ]);
  const rr3p=grafia('rr3p','R e RR',9,'EF03LP01','No começo, R soa forte. Entre vogais, RR mantém o som forte.',[
    ['rato','rrato','lato','O ___ CORREU.'],
    ['carro','caro','calro','O ___ PAROU.'],
    ['arara','arrara','alara','A ___ VOOU.'],
    ['porta','polta','porrta','A ___ ABRIU.']
  ]);
  const xs3p=escolha('xs3p','Sons do X',9,'EF03LP01','A letra X pode representar sons diferentes.',[
    ['TÁXI','Em TÁXI, X representa quais sons?','KS',['CH','Z']],
    ['EXAME','Em EXAME, X tem som de qual letra?','Z',['S','CH']],
    ['XÍCARA','Em XÍCARA, X tem som de qual par?','CH',['SS','CS']],
    ['TEXTO','Em TEXTO, X representa quais sons?','KS',['CH','Z']]
  ]);
  const ao3p=escolha('ao3p','Plural de -ão e QUE/QUI',9,'EF03LP01','O plural de -ão varia; QUE e QUI conservam o som de Q.',[
    ['UM PÃO → DOIS ?','Qual é o plural de PÃO?','pães',['pãos','pões']],
    ['UM LEÃO → DOIS ?','Qual é o plural de LEÃO?','leões',['leãos','leães']],
    ['__IJO','Qual início completa QUEIJO?','QUE',['CE','QE']],
    ['__ABO','Qual início completa QUIABO?','QUI',['CI','QI']]
  ]);
  MOD(3,'Módulo 9 · Oração e ortografia II',[suj3p,rr3p,xs3p,ao3p],'por');

  /* As unidades serão registradas abaixo, na ordem exata do plano. */
});

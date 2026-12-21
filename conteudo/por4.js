/* Língua Portuguesa · 4º ano · docs/PLANO-PORTUGUES.md §6.
   Questões e frases próprias, usando apenas U(), opc e conta. */
window.TRILHA_CONTEUDO.push(api => {
  const { U, MOD, pick, shuffle, D } = api;
  const ano=4, cor=['#1565c0','#2e7d32','#e65100','#6a1b9a','#c2185b','#00838f','#5d4037','#3949ab','#558b2f'];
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
      return q(p,{pic:L(x.texto),opts:opts(x.c,l===1?x.e.slice(0,1):x.e),ans:x.c,cls:'txt',ok:`${x.c}.`,dica:`Observe ${x.texto}.`,ajuda:l===1?`${a.texto} → ${a.c}`:''});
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



  /* Módulo 1 · CFP4 B1 p.4–12 */
  const dit4p=escolha('dit4p','Ditongo, tritongo e hiato',1,'EF04LP01','Observe se as vogais ficam na mesma sílaba.',[
    ['PAI','Em PAI, AI é qual encontro?','ditongo',['hiato','tritongo']],
    ['URUGUAI','Em URUGUAI, UAI é qual encontro?','tritongo',['ditongo','hiato']],
    ['SA-Í-DA','Em SAÍDA, A e Í formam qual encontro?','hiato',['ditongo','tritongo']],
    ['LU-A','Em LUA, U e A formam qual encontro?','hiato',['ditongo','tritongo']]
  ]);
  const enc4p=escolha('enc4p','Encontro consonantal',1,'EF04LP01','Em PRATO, P e R aparecem juntos e cada letra tem som.',[
    ['PRATO','Quais consoantes estão juntas?','PR',['PA','RA']],
    ['BLUSA','Quais consoantes estão juntas?','BL',['BU','LU']],
    ['FLOR','Quais consoantes estão juntas?','FL',['FO','LO']],
    ['TREM','Quais consoantes estão juntas?','TR',['TE','RE']]
  ]);
  const dig4p=escolha('dig4p','Dígrafos',1,'EF04LP01','Duas letras para um som formam um dígrafo.',[
    ['CHAVE','Qual par forma um único som?','CH',['CA','AV']],
    ['NINHO','Qual par forma um único som?','NH',['NI','HO']],
    ['FOLHA','Qual par forma um único som?','LH',['FO','HA']],
    ['CARRO','Qual par forma um único som?','RR',['CA','RO']]
  ]);
  const ei4p=grafia('ei4p','E/I e O/U',1,'EF04LP01','Observe as vogais de cada palavra.',[
    ['peixe','pixe','pêxe','O ___ NADA.'],
    ['queijo','quijo','qujo','O ___ DERRETEU.'],
    ['tesoura','tesora','tizoura','A ___ CORTOU.'],
    ['ouvido','ovido','ovído','O ___ ESCUTOU.']
  ]);
  MOD(4,'Módulo 1 · Encontros e dígrafos',[dit4p,enc4p,dig4p,ei4p],'por');

  /* Módulo 2 · CFP4 B2 p.19–26 */
  const ton4p=escolha('ton4p','Sílaba tônica',2,'EF04LP04','A posição da sílaba forte define a classificação.',[
    ['CA-FÉ','CA-FÉ é oxítona, paroxítona ou proparoxítona?','oxítona',['paroxítona','proparoxítona']],
    ['JA-NE-LA','JA-NE-LA é oxítona, paroxítona ou proparoxítona?','paroxítona',['oxítona','proparoxítona']],
    ['MÉ-DI-CO','MÉ-DI-CO é oxítona, paroxítona ou proparoxítona?','proparoxítona',['oxítona','paroxítona']],
    ['A-BA-CA-XI','A-BA-CA-XI é oxítona, paroxítona ou proparoxítona?','oxítona',['paroxítona','proparoxítona']]
  ]);
  const ace4p=grafia('ace4p','Acento correto',2,'EF04LP04','A sílaba forte ajuda a verificar o acento.',[
    ['pássaro','passaro','pâssaro','O ___ CANTOU.'],
    ['lâmpada','lampada','lámpada','A ___ ACENDEU.'],
    ['xícara','xicara','xîcara','A ___ CAIU.'],
    ['árvore','arvore','ârvore','A ___ CRESCEU.']
  ]);
  const art4p=escolha('art4p','Artigos',2,'EF04LP01','Artigo definido aponta algo conhecido; indefinido apresenta algo.',[
    ['__ GATO DORMIU','Qual artigo definido completa a frase?','O',['UM','A']],
    ['__ BOLA ROLOU','Qual artigo definido completa a frase?','A',['UMA','O']],
    ['__ PATO APARECEU','Qual artigo indefinido completa a frase?','UM',['O','UMA']],
    ['__ PIPA VOOU','Qual artigo indefinido completa a frase?','UMA',['A','UM']]
  ]);
  const mn4p=grafia('mn4p','M ou N antes de consoante',2,'EF04LP01','Antes de P e B, usa-se M; antes de outras consoantes, muitas vezes N.',[
    ['tampa','tanpa','tãpa','A ___ FECHOU.'],
    ['empada','enpada','epada','A ___ ASSOU.'],
    ['pente','pemte','pete','O ___ CAIU.'],
    ['tinta','timta','tita','A ___ ACABOU.']
  ]);
  MOD(4,'Módulo 2 · Acentuação',[ton4p,ace4p,art4p,mn4p],'por');

  /* Módulo 3 · CFP4 B3 p.33–38 */
  const pon4p=escolha('pon4p','Pontuação',3,'EF04LP05','O sinal final mostra se a frase conta, pergunta ou exclama.',[
    ['A BOLA ROLOU __','Qual sinal encerra uma informação?','.', ['?','!']],
    ['ONDE ESTÁ O GATO __','Qual sinal encerra uma pergunta?','?',['.','!']],
    ['QUE DIA LINDO __','Qual sinal expressa admiração?','!',['.','?']],
    ['O PATO NADOU __','Qual sinal encerra uma afirmação?','.', ['?','!']]
  ]);
  const fal4p=escolha('fal4p','Pontuar falas',3,'EF04LP05','O travessão pode marcar a fala de uma personagem.',[
    ['TUCA DISSE: OI, BIA!','Qual escrita marca a fala?','Tuca disse: — Oi, Bia!',['— Tuca disse: Oi, Bia!','Tuca disse —: Oi, Bia!']],
    ['BIA PERGUNTOU: CADÊ A PIPA?','Qual escrita marca a fala?','Bia perguntou: — Cadê a pipa?',['— Bia perguntou: Cadê a pipa?','Bia perguntou —: Cadê a pipa?']],
    ['LÉO DISSE: O GATO DORMIU.','Qual escrita marca a fala?','Léo disse: — O gato dormiu.',['— Léo disse: O gato dormiu.','Léo disse —: O gato dormiu.']],
    ['NINA GRITOU: VIVA!','Qual escrita marca a fala?','Nina gritou: — Viva!',['— Nina gritou: Viva!','Nina gritou —: Viva!']]
  ]);
  const vir4p=escolha('vir4p','Vírgula',3,'EF04LP05','A vírgula separa itens de uma lista ou marca um chamamento.',[
    ['BIA VIU GATO PATO E SAPO','Qual frase separa os itens?','Bia viu gato, pato e sapo.',['Bia, viu gato pato e sapo.','Bia viu gato pato, e sapo.']],
    ['LÉO PEGOU LÁPIS LIVRO E RÉGUA','Qual frase separa os itens?','Léo pegou lápis, livro e régua.',['Léo, pegou lápis livro e régua.','Léo pegou lápis livro, e régua.']],
    ['BIA VENHA AQUI','Qual frase marca o chamamento?','Bia, venha aqui.',['Bia venha, aqui.','Bia venha aqui,']],
    ['TUCA OLHE A PIPA','Qual frase marca o chamamento?','Tuca, olhe a pipa.',['Tuca olhe, a pipa.','Tuca olhe a, pipa.']]
  ]);
  const tfr4p=escolha('tfr4p','Tipos de frase',3,'EF04LP05','A intenção e o sinal ajudam a classificar a frase.',[
    ['BIA CHEGOU.','Esta frase conta, pergunta ou exclama?','conta',['pergunta','exclama']],
    ['BIA CHEGOU?','Esta frase conta, pergunta ou exclama?','pergunta',['conta','exclama']],
    ['QUE BOM!','Esta frase conta, pergunta ou exclama?','exclama',['conta','pergunta']],
    ['ONDE ESTÁ A BOLA?','Esta frase conta, pergunta ou exclama?','pergunta',['conta','exclama']]
  ]);
  MOD(4,'Módulo 3 · Pontuação',[pon4p,fal4p,vir4p,tfr4p],'por');


  /* Módulo 4 · CFP4 B3–B4 p.39–56 */
  const gj4p=grafia('gj4p','G ou J',4,'EF04LP01','O som parecido pode ser escrito com G ou J.',[
    ['gelo','jelo','guelo','O ___ DERRETEU.'],
    ['girafa','jirafa','guirafa','A ___ É ALTA.'],
    ['janela','ganela','janella','A ___ ABRIU.'],
    ['jegue','gegue','jêgue','O ___ CAMINHOU.']
  ]);
  const cc4p=grafia('cc4p','C ou Ç',4,'EF04LP01','A cedilha muda o som do C antes de A, O e U.',[
    ['cenoura','çenoura','senoura','A ___ É LARANJA.'],
    ['cidade','çidade','sidade','A ___ TEM RUAS.'],
    ['poço','poco','poso','O ___ TEM ÁGUA.'],
    ['taça','taca','tasa','A ___ CAIU.']
  ]);
  const sz4p=grafia('sz4p','S com som de Z',4,'EF04LP01','Entre vogais, um S pode ter som de Z.',[
    ['casa','cassa','caza','A ___ TEM PORTA.'],
    ['mesa','messa','meza','A ___ É DE MADEIRA.'],
    ['rosa','rossa','roza','A ___ FLORESCEU.'],
    ['asa','assa','aza','A ___ DO PÁSSARO MEXEU.']
  ]);
  const rr4p=grafia('rr4p','R ou RR',4,'EF04LP01','Entre vogais, RR conserva o som forte do R inicial.',[
    ['carro','caro','calro','O ___ PAROU.'],
    ['arara','arrara','alara','A ___ VOOU.'],
    ['vassoura','vassourra','vassoula','A ___ VARREU.'],
    ['rato','rrato','lato','O ___ CORREU.']
  ]);
  MOD(4,'Módulo 4 · Ortografia',[gj4p,cc4p,sz4p,rr4p],'por');

  /* Módulo 5 · CFP4 B4–B5 p.47–70 */
  const pc4p=escolha('pc4p','Tipos de substantivo',5,'EF04LP02','Substantivo pode ser próprio, comum, simples ou composto.',[
    ['BIA','BIA é nome próprio ou comum?','próprio',['comum','coletivo']],
    ['GATO','GATO é nome próprio ou comum?','comum',['próprio','coletivo']],
    ['GUARDA-CHUVA','GUARDA-CHUVA é simples ou composto?','composto',['simples','próprio']],
    ['BOLA','BOLA é simples ou composto?','simples',['composto','próprio']]
  ]);
  const col4p=escolha('col4p','Coletivos',5,'EF04LP02','Um coletivo dá nome a um grupo.',[
    ['PEIXES','Qual coletivo nomeia um grupo de peixes?','cardume',['alcateia','enxame']],
    ['ABELHAS','Qual coletivo nomeia um grupo de abelhas?','enxame',['cardume','rebanho']],
    ['LOBOS','Qual coletivo nomeia um grupo de lobos?','alcateia',['cardume','enxame']],
    ['PÁSSAROS','Qual coletivo pode nomear um grupo de pássaros?','bando',['cardume','alcateia']]
  ]);
  const gen4p=escolha('gen4p','Gênero do substantivo',5,'EF04LP02','Alguns nomes mudam de forma no feminino.',[
    ['GATO','Qual é o feminino de GATO?','gata',['gatos','gatão']],
    ['PATO','Qual é o feminino de PATO?','pata',['patos','patão']],
    ['CAVALO','Qual é o feminino de CAVALO?','égua',['cavala','cavalo']],
    ['LEÃO','Qual é o feminino de LEÃO?','leoa',['leões','leão']]
  ]);
  const num4p=escolha('num4p','Plurais',5,'EF04LP02','O plural pode mudar o fim da palavra.',[
    ['UM PÃO → DOIS ?','Qual é o plural de PÃO?','pães',['pãos','pões']],
    ['UM LEÃO → DOIS ?','Qual é o plural de LEÃO?','leões',['leãos','leães']],
    ['UM ANEL → DOIS ?','Qual é o plural de ANEL?','anéis',['anels','aneleis']],
    ['UMA FLOR → DUAS ?','Qual é o plural de FLOR?','flores',['flors','florões']]
  ]);
  MOD(4,'Módulo 5 · Substantivo',[pc4p,col4p,gen4p,num4p],'por');

  /* Módulo 6 · CFP4 B5–B6 p.66–81 */
  const gsu4p=escolha('gsu4p','Aumentativo e diminutivo',6,'EF04LP02','Aumentativo sugere tamanho grande; diminutivo, pequeno.',[
    ['BOLA PEQUENA','Qual é o diminutivo de BOLA?','bolinha',['bolona','bolas']],
    ['GATO GRANDE','Qual é o aumentativo de GATO?','gatão',['gatinho','gatos']],
    ['CASA PEQUENA','Qual é o diminutivo de CASA?','casinha',['casarão','casas']],
    ['CASA GRANDE','Qual é o aumentativo de CASA?','casarão',['casinha','casas']]
  ]);
  const sin4p=escolha('sin4p','Sinônimo e antônimo',6,'EF04LP03','Sinônimo tem sentido parecido; antônimo, contrário.',[
    ['FELIZ','Qual sinônimo de FELIZ?','alegre',['triste','bravo']],
    ['RÁPIDO','Qual sinônimo de RÁPIDO?','veloz',['lento','parado']],
    ['GRANDE','Qual antônimo de GRANDE?','pequeno',['enorme','gigante']],
    ['QUENTE','Qual antônimo de QUENTE?','frio',['morno','aquecido']]
  ]);
  const gad4p=escolha('gad4p','Grau do adjetivo',6,'EF04LP03','Comparar e intensificar são modos de variar o adjetivo.',[
    ['BIA É ALTA. LIA TAMBÉM.','Qual frase compara as duas?','Bia é tão alta quanto Lia.',['Bia é muito alta.','Bia é alta.']],
    ['LÉO É ALTO. DAVI É MAIS ALTO.','Qual frase expressa a comparação?','Davi é mais alto que Léo.',['Davi é altíssimo.','Davi é alto.']],
    ['A BOLA É MUITO GRANDE.','Qual forma intensifica GRANDE?','enorme',['pequena','menor']],
    ['A CASA É MUITO BONITA.','Qual forma intensifica BONITA?','belíssima',['bela','menos bela']]
  ]);
  const nml4p=escolha('nml4p','Numerais',6,'EF04LP03','Numeral pode indicar quantidade, ordem ou multiplicação.',[
    ['TRÊS BOLAS','TRÊS indica quantidade ou ordem?','quantidade',['ordem','dobro']],
    ['TERCEIRO LUGAR','TERCEIRO indica quantidade ou ordem?','ordem',['quantidade','metade']],
    ['DOBRO DE DUAS BOLAS','DOBRO indica qual ideia?','multiplicar por dois',['dividir por dois','ordem']],
    ['METADE DE SEIS BOLAS','METADE indica qual ideia?','dividir por dois',['multiplicar por dois','ordem']]
  ]);
  MOD(4,'Módulo 6 · Grau e adjetivo',[gsu4p,sin4p,gad4p,nml4p],'por');

  /* Unidades na ordem do plano. */
});

/* Língua Portuguesa · 4º ano. Plano: docs/PLANO-PORTUGUES.md, seção 6. Padrões de questão em letras.js.
   Frases e palavras próprias; a primeira coluna de cada linha é a figura. */
window.TRILHA_CONTEUDO.push(api => {
  const {MOD} = api, R = api.POR, a = 4;
  const {lacuna,grafia,forma,classes,toca,mista} = R;
  const sep = {pal:1,nota:'Separando: {}.'};

  /* ---------- Módulo 1 · Encontros e dígrafos ---------- */
  const dit4p = classes(a,1,'dit4p','Ditongo, tritongo e hiato','EF04LP02, EF03LP02',{
    'ditongo':'duas vogais na mesma sílaba, como em pei-xe','tritongo':'três vogais na mesma sílaba, como em U-ru-guai','hiato':'duas vogais em sílabas separadas, como em lu-a'
  },[
    ['peixe','p*ei*xe','ditongo','pei-xe'],['cenoura','cen*ou*ra','ditongo','ce-nou-ra'],['caixa','c*ai*xa','ditongo','cai-xa'],['chapéu','chap*éu*','ditongo','cha-péu'],['pão','p*ão*','ditongo','pão'],
    ['lua','l*ua*','hiato','lu-a'],['navio','nav*io*','hiato','na-vi-o'],['coelho','c*oe*lho','hiato','co-e-lho'],['violino','v*io*lino','hiato','vi-o-li-no'],['toalha','t*oa*lha','hiato','to-a-lha'],
    ['mapa','Urug*uai*','tritongo','U-ru-guai'],['bandeira','Parag*uai*','tritongo','Pa-ra-guai'],['lavar_calcada','enxag*uei*','tritongo','en-xa-guei']
  ],{q:'O que há na parte destacada de “{}”?',g:'Qual palavra tem {}?',n:'Só uma palavra não tem {}. Qual?'},sep);

  const enc4p = classes(a,1,'enc4p','Encontro consonantal','EF03LP02',{
    'na mesma sílaba':'as duas consoantes ficam juntas, como em pra-to','em sílabas separadas':'cada consoante fica em uma sílaba, como em por-ta'
  },[
    ['prato','*pr*ato','na mesma sílaba','pra-to'],['blusa','*bl*usa','na mesma sílaba','blu-sa'],['zebra','ze*br*a','na mesma sílaba','ze-bra'],['livro','li*vr*o','na mesma sílaba','li-vro'],['bicicleta','bici*cl*eta','na mesma sílaba','bi-ci-cle-ta'],['trem','*tr*em','na mesma sílaba','trem'],
    ['porta','po*rt*a','em sílabas separadas','por-ta'],['barco','ba*rc*o','em sílabas separadas','bar-co'],['escada','e*sc*ada','em sílabas separadas','es-ca-da'],['alface','a*lf*ace','em sílabas separadas','al-fa-ce'],['formiga','fo*rm*iga','em sílabas separadas','for-mi-ga'],['polvo','po*lv*o','em sílabas separadas','pol-vo']
  ],{q:'Em “{}”, como ficam as consoantes destacadas?',g:'Em qual palavra as consoantes destacadas ficam {}?',n:'Só em uma palavra as consoantes não ficam {}. Qual?'},sep);

  const dig4p = classes(a,1,'dig4p','Dígrafos','EF03LP03',{
    'dígrafo que se separa':'RR, SS e SC se separam, como em car-ro','dígrafo que fica junto':'CH, LH, NH, GU e QU ficam na mesma sílaba, como em cha-ve'
  },[
    ['carro','ca*rr*o','dígrafo que se separa','car-ro'],['pássaro','pá*ss*aro','dígrafo que se separa','pás-sa-ro'],['osso','o*ss*o','dígrafo que se separa','os-so'],['cachorro','cacho*rr*o','dígrafo que se separa','ca-chor-ro'],['nascente','na*sc*ente','dígrafo que se separa','nas-cen-te'],
    ['chave','*ch*ave','dígrafo que fica junto','cha-ve'],['folha','fo*lh*a','dígrafo que fica junto','fo-lha'],['ninho','ni*nh*o','dígrafo que fica junto','ni-nho'],['foguete','fo*gu*ete','dígrafo que fica junto','fo-gue-te'],['queijo','*qu*eijo','dígrafo que fica junto','quei-jo']
  ],{q:'Veja o destaque em “{}”. Que tipo de dígrafo é este?',g:'Qual palavra tem {}?',n:'Só uma palavra não tem {}. Qual?'},sep);

  const ei4p = grafia(a,1,'ei4p','E ou I, O ou U','EF04LP01, EF04LP02',[
    ['Cuidado com a fala','Às vezes falamos I e U, mas escrevemos E e O.',['escada','dente','tomate']],
    ['Ditongos inteiros','EI, AI e OU aparecem inteiros na escrita, mesmo quando a fala é rápida.',['cadeira','caixa','tesoura']]
  ],[['escada','es',['is','ês']],['espelho','es',['is','ês']],['dente','te',['ti','tê']],['bueiro','bu',['bo','bô']],['formiga','mi',['me','mê']],['cadeira','ei',['e','i']],['tesoura','ou',['o','u']],['geladeira','ei',['e','i']],['chuva','chu',['cho','chô']],['tijolo','ti',['te','tê']],['cenoura','ou',['o','u']],['elefante','te',['ti','tê']]]);
  MOD(4,'Módulo 1 · Encontros e dígrafos',[dit4p,enc4p,dig4p,ei4p],'por');

  /* ---------- Módulo 2 · Acentuação ---------- */
  const ton4p = classes(a,2,'ton4p','Sílaba tônica','EF03LP06',{
    'oxítona':'a última sílaba é a mais forte','paroxítona':'a penúltima sílaba é a mais forte','proparoxítona':'a antepenúltima sílaba é a mais forte'
  },[
    ['jacaré','jacaré','oxítona','ja-ca-RÉ'],['avião','avião','oxítona','a-vi-ÃO'],['funil','funil','oxítona','fu-NIL'],['girassol','girassol','oxítona','gi-ras-SOL'],['colher','colher','oxítona','co-LHER'],
    ['açúcar','açúcar','paroxítona','a-ÇÚ-car'],['tesoura','tesoura','paroxítona','te-SOU-ra'],['táxi','táxi','paroxítona','TÁ-xi'],['bicicleta','bicicleta','paroxítona','bi-ci-CLE-ta'],['coruja','coruja','paroxítona','co-RU-ja'],
    ['ônibus','ônibus','proparoxítona','Ô-ni-bus'],['helicóptero','helicóptero','proparoxítona','he-li-CÓP-te-ro'],['oculos','óculos','proparoxítona','Ó-cu-los'],['árvore','árvore','proparoxítona','ÁR-vo-re']
  ],{q:'Ache a sílaba mais forte de “{}”. Como se classifica a palavra?',g:'Qual destas palavras é {}?',n:'Só uma palavra não é {}. Qual?'},{pal:1,nota:'{}.'});

  const ace4p = lacuna(a,2,'ace4p','Acento correto','EF04LP04',[
    ['Paroxítonas com acento','Quando a penúltima sílaba é a mais forte, há acento se a palavra termina em L, R, I, IS ou ÃO.',['táxi','lápis','açúcar']],
    ['Oxítonas com acento','Quando a última sílaba é a mais forte, há acento se ela termina em A, E ou O.',['jacaré','dominó']],
    ['Proparoxítonas','Todas têm acento: ônibus, árvore, lâmpada.',['ônibus','árvore','lâmpada']]
  ],[
    ['táxi','O ___ parou na esquina.','táxi',['taxi','taxí'],'Paroxítona terminada em I leva acento.'],['lápis','Apontei o ___ azul.','lápis',['lapis','lapís'],'Paroxítona terminada em IS leva acento.'],['açúcar','Pouco ___ no suco, por favor.','açúcar',['açucar','açucár'],'Paroxítona terminada em R leva acento.'],['trem','O trem entrou no ___.','túnel',['tunel','tunél'],'Paroxítona terminada em L leva acento.'],['livro','A lição foi ___.','fácil',['facil','facíl'],'Paroxítona terminada em L leva acento.'],['coracao','O coração é um ___ do corpo.','órgão',['orgão','orgao'],'Paroxítona terminada em ÃO leva acento.'],['microfone','A ___ entrevistou o prefeito.','repórter',['reporter','repôrter'],'Paroxítona terminada em R leva acento.'],['ônibus','O ___ está cheio.','ônibus',['onibus','ónibus'],'Toda proparoxítona leva acento.'],['cafe_manha','Vovô toma ___ de manhã.','café',['cafe','cafê'],'Oxítona terminada em E leva acento.'],['jacaré','O ___ tomou sol na margem.','jacaré',['jacare','jacarê'],'Oxítona terminada em E leva acento.']
  ],{q:'Qual palavra está com a acentuação certa?'});

  const art4p = lacuna(a,2,'art4p','Artigos','EF04LP07',[
    ['O artigo acompanha o substantivo','Os dois combinam: masculino com masculino, plural com plural.',['bola:a bola','aviões:os aviões']],
    ['Artigo com preposição','DE com O vira DO. EM com A vira NA. A com O vira AO.',['','A chave *da* porta está *na* mesa.']]
  ],[
    ['ônibus','___ ônibus pararam no ponto.','Os',['O','As'],'“Pararam” mostra que são vários ônibus.'],['lápis','Quebrei ___ lápis novo.','o',['a','os'],'“Lápis novo” é masculino e está no singular.'],['árvore','A sombra ___ árvore é fresca.','da',['do','das'],'“Da” é a junção de DE com A.'],['cama','O gato dorme ___ cama.','na',['no','nas'],'“Na” é a junção de EM com A.'],['barco','Os peixes pulam perto ___ barco.','do',['da','dos'],'“Do” é a junção de DE com O.'],
    ['girassol','Plantei ___ girassóis no jardim.','uns',['umas','um'],'“Girassóis” é masculino e está no plural.'],['tesoura','Preciso de ___ tesoura sem ponta.','uma',['um','umas'],'“Tesoura” é feminino e está no singular.'],['igreja','Os noivos saíram ___ igreja.','da',['do','das'],'“Da” é a junção de DE com A.'],['escada','Subi ___ degraus da escada.','os',['as','o'],'“Degraus” é masculino e está no plural.'],['praia','Fomos ___ praia no domingo.','à',['ao','aos'],'“À” é a junção da preposição A com o artigo A.']
  ],{q:'Que palavra acompanha bem o substantivo?'});

  const mn4p = grafia(a,2,'mn4p','M ou N antes de consoante','EF04LP01',[
    ['Antes de P e B, M','Escrevemos M antes de P e de B.',['lâmpada','tambor','bombom']],
    ['Antes das outras, N','Antes das outras consoantes, escrevemos N.',['laranja','dente','concha']]
  ],[['lâmpada','m',['n','ã']],['tambor','m',['n','ã']],['empada','m',['n','i']],['pombo','mb',['nb','bb']],['ambulancia:a ambulância','mb',['nb','bb']],['laranja','n',['m','ã']],['dente','nt',['mt','tt']],['concha','n',['m','u']],['elefante','n',['m','ã']],['presente','nt',['mt','tt']],['lanterna','n',['m','ã']],['planta','nt',['mt','tt']]]);
  MOD(4,'Módulo 2 · Acentuação',[ton4p,ace4p,art4p,mn4p],'por');

  /* ---------- Módulo 3 · Pontuação ---------- */
  const pon4p = classes(a,3,'pon4p','Pontuação','EF04LP05',{
    'ponto final':'termina uma frase que conta algo','ponto de interrogação':'termina uma pergunta','ponto de exclamação':'mostra alegria, susto ou admiração','dois-pontos':'avisa que vem uma fala ou uma lista'
  },[
    ['trem','O trem partiu às nove*.*','ponto final'],['Nina','Meu relógio parou*.*','ponto final'],['coruja','A coruja caça à noite*.*','ponto final'],
    ['Léo','Você viu minha bicicleta*?*','ponto de interrogação'],['relógio','Que horas são*?*','ponto de interrogação'],['coruja','Onde a coruja dorme*?*','ponto de interrogação'],
    ['Bia','Que presente lindo*!*','ponto de exclamação'],['cobra','Cuidado, uma cobra*!*','ponto de exclamação'],['Davi','Oba, chegou o verão*!*','ponto de exclamação'],
    ['caixa','Na caixa há*:* cola, fita e tesoura.','dois-pontos'],['Profa','A turma vai precisar de*:* lápis e régua.','dois-pontos'],['mala','Pus na mala*:* camisa, blusa e chinelo.','dois-pontos']
  ],{q:'Como se chama o sinal destacado?',g:'Em qual frase o destaque é {}?',n:'Só em uma frase o destaque não é {}. Qual?'});

  const fal4p = lacuna(a,3,'fal4p','Pontuar falas','EF04LP05, EF03LP07',[
    ['Dois-pontos e travessão','Os dois-pontos avisam que alguém vai falar. O travessão abre a fala.',['','A professora perguntou:\n— Quem trouxe o livro?']],
    ['Cada um fala em uma linha','Quando muda a pessoa que fala, começamos outra linha com travessão.',['','— Vamos brincar?\n— Vamos!']]
  ],[
    ['chamar_adulto','A professora perguntou___\n— Quem trouxe o livro?',':',['.','!'],'Os dois-pontos avisam que vem uma fala.'],['regar','Davi avisou:\n___ As plantas estão com sede.','—',[':',','],'O travessão abre a fala.'],['amigos','— Vamos ao parque___\n— Vamos!','?',['.',':'],'A primeira fala é um convite em forma de pergunta.'],['cozinhar','O vovô chamou___\n— A sopa está pronta!',':',['?','.'],'Os dois-pontos avisam que vem uma fala.'],['aranha','Bia gritou:\n— Socorro, uma aranha___','!',['?',','],'Quem grita de susto usa exclamação.'],['consertar','— Quem consertou a cadeira?\n___ Foi o vovô.','—',[':',','],'O travessão abre a resposta.'],['atendimento','A médica disse:\n— Beba bastante água___','.',['?',':'],'É uma orientação dita com calma.'],['ler','— Que livro é esse___\n— É de aventura.','?',['.','!'],'A segunda fala responde a uma pergunta.'],['trem','O guarda avisou___\n— O trem vai partir!',':',['.','?'],'Os dois-pontos avisam que vem uma fala.']
  ],{q:'Que sinal falta no diálogo?',q3:'Qual diálogo está com a pontuação certa?',q4:'O sinal destacado está errado. Qual é o certo?'});

  const vir4p = classes(a,3,'vir4p','Vírgula','EF04LP05',{
    'separar itens de uma lista':'a vírgula fica entre os itens','chamar alguém':'a vírgula separa o nome de quem é chamado','explicar um nome':'as vírgulas cercam uma explicação sobre a pessoa ou a coisa'
  },[
    ['fruta','Comprei uva*,* pera e limão.','separar itens de uma lista'],['lápis','Leve lápis*,* régua e tesoura.','separar itens de uma lista'],['praia','Vimos conchas*,* peixes e barcos.','separar itens de uma lista'],['pão','Quero pão*,* queijo e suco.','separar itens de uma lista'],
    ['Bia','Léo*,* venha aqui!','chamar alguém'],['Caio','Mãe*,* cheguei!','chamar alguém'],['Nina','Boa noite*,* vovô.','chamar alguém'],['Davi','Pessoal*,* o jogo começou!','chamar alguém'],
    ['Médica','Rita*,* a médica*,* chegou cedo.','explicar um nome'],['cachorro','Pingo*,* meu cachorro*,* adora osso.','explicar um nome'],['igreja','Olinda*,* cidade antiga*,* tem belas igrejas.','explicar um nome'],['Vovô','José*,* meu avô*,* conserta tudo.','explicar um nome']
  ],{q:'Para que serve a vírgula nesta frase?',g:'Em qual frase a vírgula serve para {}?',n:'Só em uma frase a vírgula não serve para {}. Qual?'});

  const tfr4p = classes(a,3,'tfr4p','Tipos de frase','EF04LP05',{
    'declarativa':'conta ou informa algo','interrogativa':'faz uma pergunta','exclamativa':'mostra uma emoção','imperativa':'dá uma ordem, um conselho ou um pedido'
  },[
    ['coruja','A coruja enxerga bem no escuro.','declarativa'],['barco','O barco voltou ao porto.','declarativa'],['bicicleta','Minha bicicleta tem cesta.','declarativa'],
    ['relógio','Que horas o filme começa?','interrogativa'],['escada','Quem deixou a escada aqui?','interrogativa'],['igreja','Quando construíram esta igreja?','interrogativa'],
    ['girassol','Que girassol enorme!','exclamativa'],['presente','Adorei a surpresa!','exclamativa'],['foguete','Como sobe rápido!','exclamativa'],
    ['porta','Feche a porta, por favor.','imperativa'],['escovar_dentes','Escove os dentes antes de dormir.','imperativa'],['transito','Olhe para os dois lados da rua.','imperativa']
  ],{q:'Que tipo de frase é esta?',g:'Qual destas frases é {}?',n:'Só uma frase não é {}. Qual?'});
  MOD(4,'Módulo 3 · Pontuação',[pon4p,fal4p,vir4p,tfr4p],'por');

  /* ---------- Módulo 4 · Ortografia ---------- */
  const gj4p = grafia(a,4,'gj4p','G ou J','EF35LP13',[
    ['O mesmo som','Antes de E e I, o G tem o mesmo som do J. É preciso guardar a escrita.',['gelo','jegue']],
    ['Uma dica','Muitas palavras terminadas em -AGEM se escrevem com G: garagem, viagem. Laranja faz laranjeira, com J.',['garagem','laranja']]
  ],[['gelo','ge',['je','gue']],['girafa','gi',['ji','gui']],['geladeira','ge',['je','gue']],['girassol','gi',['ji','gui']],['garagem','gem',['jem','guem']],['relógio','gi',['ji','gui']],['jegue','je',['ge','gue']],['cobra:a jiboia','ji',['gi','gui']],['berinjela','je',['ge','gue']],['tigela','ge',['je','gue']],['jipe','ji',['gi','gui']]]);

  const cc4p = grafia(a,4,'cc4p','C ou Ç','EF04LP01',[
    ['C antes de E e I','Antes de E e I, o C já tem o som de S. Não precisa de cedilha.',['cenoura','cebola']],
    ['Ç antes de A, O e U','Antes de A, O e U, a cedilha faz o C ter o som de S.',['taça','poço','açúcar']]
  ],[['cenoura','ce',['çe','se']],['cebola','ce',['çe','se']],['bicicleta','ci',['çi','si']],['cidade','ci',['çi','si']],['laço','ço',['co','sso']],['poço','ço',['co','sso']],['taça','ça',['ca','ssa']],['maçã','çã',['cã','ssã']],['açúcar','çú',['cú','ssú']],['palhaço','ço',['co','sso']],['coração','ção',['cão','são']],['alface','ce',['çe','se']]]);

  const sz4p = grafia(a,4,'sz4p','S com som de Z','EF04LP01, EF35LP13',[
    ['S entre vogais','Entre duas vogais, o S tem som de Z.',['casa','camisa','rosa']],
    ['Z de verdade','Outras palavras com esse som se escrevem com Z.',['buzina','zebra']],
    ['S em outros lugares','No começo da palavra ou depois de consoante, o S tem o som de sapo.',['sapo','girassol']]
  ],[['camisa','sa',['za','ssa']],['mesa','sa',['za','ssa']],['casa','s',['z','ss'],'A ___ fica perto da praia.'],['rosa','sa',['za','ssa']],['casaco','s',['z','ss']],['casulo','s',['z','ss']],['tesoura','s',['z','ss']],['vaso_barro:o vaso','so',['zo','sso']],['buzina','z',['s','ss']],['cozinhar','z',['s','ss'],'Vovô vai ___ feijão.'],['presente','se',['ze','sse']]]);

  const rr4p = grafia(a,4,'rr4p','R ou RR','EF04LP01',[
    ['Som forte entre vogais: RR','Entre vogais, o som forte se escreve com RR.',['carro','cachorro','arroz']],
    ['Um R só','No começo da palavra e depois de consoante, usamos um R só, mesmo com som forte.',['régua','rosa']]
  ],[['carro','rr',['r','h']],['cachorro','rr',['r','h']],['guitarra','rr',['r','h']],['borracha','rr',['r','h']],['arroz','rr',['r','h'],'Comi ___ com feijão.'],['girafa','ra',['rra','la']],['coruja','ru',['rru','lu']],['berinjela','ri',['rri','li']],['régua','ré',['rré','lé']],['rosa','ro',['rro','lo']],['barco','r',['rr','l']]]);
  MOD(4,'Módulo 4 · Ortografia',[gj4p,cc4p,sz4p,rr4p],'por');

  /* ---------- Módulo 5 · Substantivo ---------- */
  const pc4p = mista(a,5,'pc4p','Tipos de substantivo','EF03LP08, EF05LP08',[
    ['Próprio e comum','O próprio é o nome só daquela pessoa ou lugar, com letra maiúscula. O comum serve para todos do mesmo tipo.',['cachorro','O *cachorro* se chama *Pingo*.']],
    ['Simples e composto','O simples tem uma palavra só. O composto junta duas ou mais.',['guarda_chuva:guarda-chuva','girassol:girassol']]
  ],()=>[
    classes(a,5,'','','',{'substantivo próprio':'nome só daquela pessoa, bicho ou lugar, com maiúscula','substantivo comum':'nome de qualquer coisa do mesmo tipo, com minúscula'},[
      ['barco','O barco chama-se *Estrela*.','substantivo próprio'],['mapa','Minha tia mora em *Manaus*.','substantivo próprio'],['ler','*Ana* leu o livro em um dia.','substantivo próprio'],['bandeira','O *Brasil* tem muitos rios.','substantivo próprio'],
      ['coruja','A *coruja* voou sem barulho.','substantivo comum'],['cidade','Esta *cidade* cresceu muito.','substantivo comum'],['escada','Suba a *escada* com cuidado.','substantivo comum'],['barco','O *barco* balançou nas ondas.','substantivo comum']
    ],{q:'Que tipo de substantivo está em destaque?',g:'Em qual frase o destaque é {}?',n:'Só em uma frase o destaque não é {}. Qual?'}),
    classes(a,5,'','','',{'simples':'formado por uma palavra só','composto':'formado por duas ou mais palavras'},[
      ['guarda_chuva','guarda-chuva','composto','guarda + chuva'],['girassol','girassol','composto','gira + sol'],['bicho-pau','bicho-pau','composto','bicho + pau'],['água-viva','água-viva','composto','água + viva'],
      ['bola','bola','simples'],['coruja','coruja','simples'],['relógio','relógio','simples'],['escada','escada','simples'],['ônibus','ônibus','simples']
    ],{q:'O substantivo “{}” é simples ou composto?',g:'Qual destes substantivos é {}?',n:'Só um substantivo não é {}. Qual?'},{pal:1,nota:'Veja: {}.'})
  ],[0,'x','x',1]);

  const col4p = forma(a,5,'col4p','Coletivos','EF35LP12',[
    ['Um nome para o grupo','O coletivo fica no singular e dá nome a muitos seres juntos.',['lobo:alcateia','estrela:constelação','uva:cacho']],
    ['Mais coletivos','Ilhas: arquipélago. Aviões: esquadrilha. Atores: elenco. Músicos: orquestra.',['ilha:arquipélago','avião:esquadrilha','violino:orquestra']]
  ],{q:'Qual é o coletivo de {}?',inv:'{} é o coletivo de quê?',ok:'O coletivo de {a} é {b}.',base:false},[
    ['ilha','ilhas','arquipélago',['cardume','pomar','elenco'],'Fernando de Noronha é um ___.'],['avião','aviões','esquadrilha',['alcateia','frota','cacho'],'A ___ desenhou um coração no céu.'],['violino','músicos','orquestra',['elenco','turma','ninhada'],'A ___ afinou os violinos.'],['uva','uvas','cacho',['ramalhete','pomar','molho'],'Lavei um ___ de uvas.'],['ninho_filhotes','filhotes','ninhada',['turma','frota','elenco'],'A ave cuida da ___.'],['chave','chaves','molho',['cacho','cardume','pomar'],'O porteiro perdeu o ___ de chaves.'],['Profa','alunos','turma',['ninhada','manada','frota'],'A ___ do 4º ano plantou uma horta.'],['elefante','elefantes','manada',['cardume','cacho','elenco'],'A ___ de elefantes foi beber água.'],['lobo','lobos','alcateia',['manada','ninhada','esquadrilha'],'A ___ uivou para a Lua.'],['mapa','mapas','atlas',['arquipélago','molho','elenco'],'Procurei o Brasil no ___.'],['estrela','estrelas','constelação',['orquestra','ninhada','manada'],'Órion é uma ___.']
  ]);

  const gen4p = forma(a,5,'gen4p','Gênero do substantivo','EF04LP07',[
    ['Do masculino para o feminino','Alguns mudam o final, e outros mudam a palavra toda.',['leão:leão, leoa','rei:rei, rainha']],
    ['Um nome só para os dois','Em alguns, só o artigo muda: o estudante, a estudante; o dentista, a dentista.',['ler:a estudante','correr:o estudante']]
  ],{q:'Qual é o feminino de “{}”?',inv:'“{}” é o feminino de qual palavra?',ok:'O feminino de “{a}” é “{b}”.'},[
    ['rei','rei','rainha',['reia','reina'],'A ___ morava no castelo.'],['princesa','príncipe','princesa',['príncipa','principesa'],'A ___ usava uma coroa.'],['palhaço','ator','atriz',['atora','atores'],'A ___ decorou o papel.'],['leão','leão','leoa',['leona','leã'],'A ___ protege os filhotes.'],['vaca','boi','vaca',['boia','bova'],'A ___ descansa no pasto.'],['cavalo','cavalo','égua',['cavala','cavalinha'],'A ___ galopou no campo.'],['foguete','herói','heroína',['heroia','heroa'],'A ___ salvou a cidade.'],['ovelha','carneiro','ovelha',['carneira','cabra'],'A ___ dá lã.'],['Médica','doutor','doutora',['doutriz','doutoresa'],'A ___ receitou repouso.'],['Profa','professor','professora',['professoria','professores'],'A ___ corrigiu a tarefa.']
  ]);

  const num4p = forma(a,5,'num4p','Plurais','EF35LP07',[
    ['Palavras em -L','Trocamos o L por IS: anel, anéis; farol, faróis; funil, funis.',['anel','funil','girassol']],
    ['Palavras em -R, -S e -Z','Juntamos ES: flor, flores; colher, colheres; nariz, narizes.',['flor','colher','nariz']],
    ['Palavras em -M e -ÃO','O M vira NS: nuvem, nuvens. O -ÃO vira -ÕES, -ÃES ou -ÃOS.',['nuvem','leões']]
  ],{q:'Qual é o plural de “{}”?',inv:'“{}” é o plural de qual palavra?',ok:'O plural de “{a}” é “{b}”.'},[
    ['anel','anel','anéis',['aneles','aneis'],'Ela usa dois ___.'],['funil','funil','funis',['funiles','funíes'],'Há dois ___ na cozinha.'],['girassol','girassol','girassóis',['girassoles','girassols'],'Os ___ olham para o Sol.'],['flor','flor','flores',['flors','florens'],'Colhi três ___.'],['colher','colher','colheres',['colhers','colhéis'],'Faltam duas ___ na mesa.'],['nariz','nariz','narizes',['narizs','narises'],'Os palhaços têm ___ vermelhos.'],['nuvem','nuvem','nuvens',['nuvems','nuveis'],'As ___ cobriram o Sol.'],['jardim','jardim','jardins',['jardims','jardinhos'],'A cidade tem muitos ___.'],['avião','avião','aviões',['aviãos','aviães'],'Dois ___ pousaram.'],['pão','pão','pães',['pãos','pões'],'Comprei dez ___.'],['mao_suja','mão','mãos',['mões','mães'],'Lave bem as ___.']
  ]);
  MOD(4,'Módulo 5 · Substantivo',[pc4p,col4p,gen4p,num4p],'por');

  /* ---------- Módulo 6 · Grau e adjetivo ---------- */
  const gsu4p = classes(a,6,'gsu4p','Aumentativo e diminutivo','EF03LP10, EF04LP08',{
    'aumentativo':'mostra tamanho grande, como casarão','diminutivo':'mostra tamanho pequeno ou carinho, como casinha','grau normal':'não mostra tamanho, como casa'
  },[
    ['casa','casarão','aumentativo'],['cachorro','cachorrão','aumentativo'],['nariz','narigão','aumentativo'],['boca','bocarra','aumentativo'],['fogo','fogaréu','aumentativo'],
    ['casa','casebre','diminutivo'],['riacho','riacho','diminutivo'],['flor','florzinha','diminutivo'],['livro','livreto','diminutivo'],['barco','barquinho','diminutivo'],
    ['coruja','coruja','grau normal'],['igreja','igreja','grau normal'],['escada','escada','grau normal'],['caixa','caixa','grau normal']
  ],{q:'Em que grau está a palavra “{}”?',g:'Qual palavra está no {}?',n:'Só uma palavra não está no {}. Qual?'},{pal:1});

  const sin4p = mista(a,6,'sin4p','Sinônimo e antônimo','EF35LP06, EF35LP12',[
    ['Sinônimos','Têm sentido parecido e podem trocar de lugar na frase.',['','O trem é *veloz*. O trem é *rápido*.']],
    ['Antônimos','Têm sentido contrário.',['','A mala está *cheia*. A mala está *vazia*.']],
    ['Com IN- e DES-','Às vezes, basta um pedacinho no começo: feliz, infeliz; ligar, desligar.',['','*des*ligar · *in*feliz']]
  ],()=>[
    forma(a,6,'','','',[],{q:'Qual palavra tem sentido parecido com “{}”?',inv:'“{}” tem sentido parecido com qual palavra?',ok:'“{a}” e “{b}” são sinônimos.',base:false},[
      ['trem','veloz','rápido',['lento','barulhento','comprido'],'O trem-bala é muito ___.'],['igreja','antigo','velho',['novo','alto','bonito'],'O sino da igreja é bem ___.'],['Bia','contente','feliz',['triste','cansada','brava'],'Bia ficou ___ com a nota.'],['coruja','silencioso','quieto',['agitado','falante','esperto'],'O bosque estava ___ à noite.'],['presente','ganhar','receber',['perder','dar','vender'],'Gosto de ___ cartas.'],['ler','compreender','entender',['esquecer','duvidar','copiar'],'Consegui ___ a história toda.'],['cobra','perigoso','arriscado',['seguro','fácil','calmo'],'Nadar no rio cheio é ___.']]),
    forma(a,6,'','','',[],{q:'Qual palavra tem o sentido contrário de “{}”?',inv:'“{}” tem o sentido contrário de qual palavra?',ok:'“{a}” e “{b}” são antônimos.',base:false},[
      ['lâmpada','ligar','desligar',['acender','trocar','religar'],'Ao sair, lembre-se de ___ a luz.'],['mala','cheio','vazio',['pesado','fundo','completo'],'O balde furou e ficou ___.'],['escada','subir','descer',['saltar','cair','escalar'],'Do alto do morro, vamos ___ devagar.'],['presente','feliz','infeliz',['alegre','contente','felicidade'],'Sem os amigos, o rei era ___.'],['tesoura','possível','impossível',['fácil','provável','permitido'],'Viver sem água é ___.'],['garagem','sair','entrar',['partir','correr','fugir'],'O carro vai ___ na garagem.'],['caixa','organizado','desorganizado',['arrumado','limpo','ordenado'],'Não acho nada neste armário ___.']])
  ],['x','x','x','x']);

  const gad4p = classes(a,6,'gad4p','Grau do adjetivo','EF03LP09',{
    'igualdade':'os dois são iguais: tão... quanto','superioridade':'um é mais do que o outro: mais... do que','inferioridade':'um é menos do que o outro: menos... do que','superlativo':'é muito, sem comparar: muito alto, altíssimo'
  },[
    ['girafa','A girafa é *mais alta do que* o leão.','superioridade'],['elefante','O elefante é *mais pesado do que* o rato.','superioridade'],['foguete','O foguete é *mais rápido do que* o avião.','superioridade'],
    ['relógio','Meu relógio é *tão bonito quanto* o seu.','igualdade'],['amigos','Bia é *tão alta quanto* Caio.','igualdade'],['limão','O limão é *tão azedo quanto* a acerola.','igualdade'],
    ['tartaruga','A tartaruga é *menos veloz do que* a lebre.','inferioridade'],['colher','A colher é *menos afiada do que* a faca.','inferioridade'],['lanterna','A lanterna é *menos brilhante do que* o Sol.','inferioridade'],
    ['igreja','Esta igreja é *antiquíssima*.','superlativo'],['gelo','O gelo é *muito frio*.','superlativo'],['formiga','A formiga é *pequeníssima*.','superlativo']
  ],{q:'Em que grau está o adjetivo destacado?',g:'Em qual frase há {}?',n:'Só em uma frase não há {}. Qual?'});

  const nml4p = classes(a,6,'nml4p','Numerais','EF35LP07',{
    'cardinal':'diz a quantidade: um, dois, dez','ordinal':'diz a posição na ordem: primeiro, segundo','multiplicativo':'diz quantas vezes: dobro, triplo','fracionário':'diz a parte: metade, um terço'
  },[
    ['ovo','A galinha botou *seis* ovos.','cardinal'],['uva','Comi *dez* uvas.','cardinal'],['barco','Vi *três* barcos no mar.','cardinal'],
    ['correr','Léo chegou em *segundo* lugar.','ordinal'],['escada','Parei no *quarto* degrau.','ordinal'],['calendario','Hoje é o *primeiro* dia do mês.','ordinal'],
    ['leite','Usei o *dobro* de leite na receita.','multiplicativo'],['foguete','Este salto valeu o *triplo* dos pontos.','multiplicativo'],['dinheiro','Ana juntou o *dobro* do que eu juntei.','multiplicativo'],
    ['laranja','Comi *metade* da laranja.','fracionário'],['bolo','Sobrou *um quarto* do bolo.','fracionário'],['jarra','Bebemos *um terço* do suco.','fracionário']
  ],{q:'Que tipo de numeral está em destaque?',g:'Em qual frase há um numeral {}?',n:'Só em uma frase o numeral não é {}. Qual?'});
  MOD(4,'Módulo 6 · Grau e adjetivo',[gsu4p,sin4p,gad4p,nml4p],'por');

  /* ---------- Módulo 7 · Pronomes ---------- */
  const pre4p = lacuna(a,7,'pre4p','Pronome pessoal reto','EF04LP06, EF35LP14',[
    ['Quem faz a ação','EU, TU, ELE, ELA, NÓS, VÓS, ELES e ELAS são pronomes pessoais retos.',['correr','*Ele* corre no parque.']],
    ['O verbo combina com a pessoa','Eu canto, ele canta, nós cantamos, eles cantam.',['amigos','*Nós* cantamos juntos.']]
  ],[
    ['ouvir_musica','___ ouço música todo dia.','Eu',['Ele','Nós'],'“Ouço” combina com “eu”.'],['amigos','___ moramos na mesma rua.','Nós',['Eles','Eu'],'“Moramos” combina com “nós”.'],['ler','Ana sumiu. ___ está lendo no quarto.','Ela',['Ele','Eu'],'“Ela” entra no lugar de Ana.'],['aviões','Os aviões pousaram. ___ vieram de longe.','Eles',['Elas','Ele'],'“Eles” entra no lugar dos aviões.'],['borboleta','As borboletas saíram do casulo. ___ voaram.','Elas',['Ela','Eles'],'“Elas” entra no lugar das borboletas.'],['varrer','Léo pegou a vassoura. ___ varreu a sala.','Ele',['Eles','Ela'],'“Ele” entra no lugar de Léo.'],['ajudar','Léo e Nina se ajudam. ___ são vizinhos.','Eles',['Elas','Nós'],'“Eles” entra no lugar de Léo e Nina.'],['bicicleta','___ andamos de bicicleta no domingo.','Nós',['Eles','Ela'],'“Andamos” combina com “nós”.'],['Bia','___ gosto de desenhar.','Eu',['Ela','Nós'],'“Gosto” combina com “eu”.']
  ],{q:'Que pronome completa a frase?'});

  const pob4p = lacuna(a,7,'pob4p','Pronome pessoal oblíquo','EF35LP14',[
    ['Quem recebe a ação','ME, NOS, O, A, OS, AS, LHE e LHES são pronomes oblíquos. Eles não fazem a ação: recebem.',['cachorro','O cachorro *me* seguiu.']],
    ['No lugar do nome','O pronome evita repetir: em vez de “guardei a chave”, dizemos “a guardei”.',['chave','Achei a chave e *a* guardei.']]
  ],[
    ['cozinhar','O vovô ___ chamou para eu provar a sopa.','me',['eu','mim'],'“Me” mostra quem foi chamado: eu.'],['chave','Achei a chave e ___ guardei na gaveta.','a',['o','ela'],'“A” entra no lugar de “a chave”.'],['livro','Peguei o livro e ___ li inteiro.','o',['a','ele'],'“O” entra no lugar de “o livro”.'],['Profa','A professora viu a turma e ___ elogiou.','a',['ela','os'],'“A” entra no lugar de “a turma”.'],['amigos','O guia esperou por nós e ___ levou à trilha.','nos',['nós','lhe'],'“Nos” mostra quem foi levado: nós.'],['ovelha','O pastor contou os carneiros e ___ prendeu.','os',['eles','as'],'“Os” entra no lugar de “os carneiros”.'],['tesoura','Lavei as tesouras e ___ sequei.','as',['elas','os'],'“As” entra no lugar de “as tesouras”.'],['Vovô','Encontrei o vovô e ___ dei um abraço.','lhe',['ele','nos'],'“Lhe” quer dizer “a ele”.'],['cachorro','Eu corri, e o cachorro ___ seguiu.','me',['mim','eu'],'“Me” mostra quem foi seguido: eu.']
  ],{q:'Que pronome completa a frase?'});

  const ptr4p = forma(a,7,'ptr4p','Pronome de tratamento','EF35LP14',[
    ['Cada pessoa, um jeito de falar','Com amigos, usamos VOCÊ. Com pessoas mais velhas ou que não conhecemos, SENHOR e SENHORA.',['Vovô','O *senhor* quer sentar?']],
    ['Tratamentos especiais','Rei e rainha: Vossa Majestade. Príncipes: Vossa Alteza. Papa: Vossa Santidade. Prefeita e juiz: Vossa Excelência.',['rei:Vossa Majestade','princesa:Vossa Alteza']]
  ],{q:'Como tratamos {}?',inv:'Usamos “{}” para falar com quem?',ok:'Para falar com {a}, usamos “{b}”.',base:false},[
    ['amigos','um colega da turma','você',['Vossa Majestade','senhor','Vossa Santidade'],'— Bia, ___ quer brincar?'],['Vovô','um homem idoso na fila','senhor',['Vossa Alteza','Vossa Excelência','Vossa Majestade'],'— O ___ pode passar na minha frente.'],['Médica','uma médica que não conhecemos','senhora',['Vossa Majestade','Vossa Santidade','Vossa Alteza'],'— Bom dia! A ___ é a doutora Rita?'],['rei','um rei','Vossa Majestade',['você','Vossa Santidade','senhora'],'— ___ deseja seu trono, meu rei?'],['princesa','uma princesa','Vossa Alteza',['senhor','Vossa Santidade','Vossa Excelência'],'— ___ vai ao baile, princesa?'],['igreja','o papa','Vossa Santidade',['Vossa Majestade','você','Vossa Alteza'],'— ___ rezará a missa, papa?'],['microfone','a prefeita, em uma carta','Vossa Excelência',['você','Vossa Santidade','Vossa Alteza'],'Senhora prefeita, pedimos a ___ uma praça nova.']
  ]);

  const lu4p = mista(a,7,'lu4p','L ou U, QU e GU','EF04LP01, EF35LP13',[
    ['L ou U no fim da sílaba','Têm o mesmo som. Uma palavra da família ajuda: papel, papelaria.',['papel:o papel','degrau']],
    ['QU e GU','Antes de E e I, usamos QU e GU para manter o som de casa e de gato.',['queijo','foguete']]
  ],()=>[
    grafia(a,7,'','','',[],[['girassol','ol',['ou','ow']],['anel','el',['eu','éu']],['alface','al',['au','ao']],['golfinho','ol',['ou','ow']],['pulga','ul',['uu','ol']],['chapéu','éu',['él','el']],['degrau','au',['al','ao']],['papel:o papel','el',['eu','éu']]]),
    grafia(a,7,'','','',[],[['queijo','quei',['cei','qei']],['quiabo','qui',['ci','qi']],['mosquito_aedes:o mosquito','qui',['ci','qi']],['esqueleto:o esqueleto','que',['ce','qe']],['foguete','gue',['ge','gui']],['guitarra','gui',['gi','gue']],['formigueiro','gue',['ge','gui']],['casa','ca',['qua','ka']],['gato','ga',['gua','ja']]])
  ],['x','x','x','x']);
  MOD(4,'Módulo 7 · Pronomes',[pre4p,pob4p,ptr4p,lu4p],'por');

  /* ---------- Módulo 8 · Verbo ---------- */
  const ver4p = classes(a,8,'ver4p','Verbo e tempo','EF05LP05',{
    'passado':'já aconteceu','presente':'acontece agora ou todos os dias','futuro':'ainda vai acontecer'
  },[
    ['correr','Léo *correu* na pista.','passado'],['ler','Ana *leu* três livros.','passado'],['barco','O barco *saiu* do porto.','passado'],['igreja','O sino *tocou* seis vezes.','passado'],
    ['regar','Davi *rega* as plantas.','presente'],['ouvir_musica','Caio *ouve* rádio.','presente'],['relógio','O relógio *marca* quatro horas.','presente'],['coruja','A coruja *dorme* de dia.','presente'],
    ['plantar_arvore','Ana *plantará* uma muda.','futuro'],['trem','O trem *chegará* às dez.','futuro'],['bolo','Vovô *assará* um bolo.','futuro'],['presente','Bia *abrirá* o presente.','futuro']
  ],{q:'Quando acontece a ação destacada?',g:'Qual frase está no {}?',n:'Só uma frase não está no {}. Qual?'});

  const c1v4p = lacuna(a,8,'c1v4p','Verbos terminados em -AR','EF04LP06, EF05LP06',[
    ['Primeira conjugação','Cantar, andar e desenhar terminam em -AR. São verbos da 1ª conjugação.',['ouvir_musica','Eu *canto*. Ele *canta*. Nós *cantamos*.']],
    ['Mais de um','Com ELES e ELAS, o verbo no presente termina em -AM.',['aviões','Eles *voam* para o norte.']]
  ],[
    ['ouvir_musica','Eu ___ no coral da escola.','canto',['canta','cantamos'],'Com “eu”: canto.'],['amigos','Nós ___ no mesmo time.','jogamos',['joga','jogam'],'Com “nós”: jogamos.'],['aviões','Os aviões ___ sobre o mar.','voam',['voa','voamos'],'“Os aviões” são eles: voam.'],['regar','Davi ___ as plantas cedo.','rega',['rego','regam'],'“Davi” é ele: rega.'],['lápis','Eu ___ com lápis de cor.','desenho',['desenha','desenham'],'Com “eu”: desenho.'],['bicicleta','Bia e eu ___ de bicicleta.','andamos',['ando','andam'],'“Bia e eu” somos nós: andamos.'],['leões','As leoas ___ à noite.','caçam',['caça','caçamos'],'“As leoas” são elas: caçam.'],['Vovô','O vovô ___ muitas histórias.','conta',['contam','conto'],'“O vovô” é ele: conta.'],['trem','Ontem, nós ___ cedo à estação.','chegamos',['chegaram','chegou'],'Com “nós”: chegamos.'],['escovar_dentes','As crianças ___ os dentes.','escovam',['escova','escovo'],'“As crianças” são elas: escovam.']
  ],{q:'Que forma do verbo combina com quem faz a ação?',q4:'O verbo destacado não combina com o sujeito. Qual é o certo?'});

  const c2v4p = lacuna(a,8,'c2v4p','Verbos -ER e -IR','EF04LP06, EF05LP06',[
    ['Segunda conjugação: -ER','Correr, beber e comer. Eu corro, ele corre, nós corremos, eles correm.',['correr','Nós *corremos* no parque.']],
    ['Terceira conjugação: -IR','Partir, abrir e dormir. Eu parto, ele parte, nós partimos, eles partem.',['trem','O trem *parte* às oito.']]
  ],[
    ['correr','Eu ___ todas as manhãs.','corro',['corre','corremos'],'Com “eu”: corro.'],['beber_agua','Nós ___ muita água.','bebemos',['bebem','bebe'],'Com “nós”: bebemos.'],['trem','Os trens ___ às oito horas.','partem',['parte','partimos'],'“Os trens” são eles: partem.'],['porta','Eu ___ a porta devagar.','abro',['abre','abrem'],'Com “eu”: abro.'],['almoco','Bia e Caio ___ juntos.','comem',['come','comemos'],'“Bia e Caio” são eles: comem.'],['cachorro','O cachorro ___ no tapete.','dorme',['dormem','durmo'],'“O cachorro” é ele: dorme.'],['livro','Nós ___ os versos no caderno.','escrevemos',['escreve','escrevem'],'Com “nós”: escrevemos.'],['presente','As meninas ___ os presentes.','abrem',['abre','abrimos'],'“As meninas” são elas: abrem.'],['balao','O balão ___ bem alto.','sobe',['sobem','subo'],'“O balão” é ele: sobe.'],['Médica','A médica ___ os pacientes.','atende',['atendem','atendo'],'“A médica” é ela: atende.']
  ],{q:'Que forma do verbo combina com quem faz a ação?',q4:'O verbo destacado não combina com o sujeito. Qual é o certo?'});

  const am4p = lacuna(a,8,'am4p','-AM ou -ÃO, A ou HÁ','EF35LP07',[
    ['-AM já passou','No passado, o verbo termina em -AM: ontem eles cantaram.',['ouvir_musica','Ontem, eles *cantaram*.']],
    ['-ÃO ainda vem','No futuro, o verbo termina em -ÃO: amanhã eles cantarão.',['ouvir_musica','Amanhã, eles *cantarão*.']],
    ['HÁ ou A','HÁ: tempo que já passou, ou existe. A: tempo que ainda vem.',['relógio','*Há* dois dias choveu. Daqui *a* dois dias tem festa.']]
  ],[
    ['trem','Ontem, os trens ___ tarde.','partiram',['partirão','partirá'],'Ontem é passado: -AM.'],['aviões','Amanhã, os aviões ___ cedo.','pousarão',['pousaram','pousou'],'Amanhã é futuro: -ÃO.'],['presente','Na festa de ontem, elas ___ muito.','dançaram',['dançarão','dançará'],'Ontem é passado: -AM.'],['praia','Nas próximas férias, eles ___ à praia.','irão',['iram','foram'],'Próximas férias é futuro: -ÃO.'],['cachorro','Adotei o Pingo ___ dois anos.','há',['a','à'],'Tempo que já passou: há.'],['calendario','A festa será daqui ___ três dias.','a',['há','à'],'Tempo que ainda vem: a.'],['aquário','___ cinco peixes no aquário.','Há',['A','À'],'“Há” quer dizer “existem”.'],['ovo_ninho','Semana que vem, os pintinhos ___.','nascerão',['nasceram','nasceu'],'Semana que vem é futuro: -ÃO.'],['igreja','Construíram a igreja ___ cem anos.','há',['a','à'],'Tempo que já passou: há.']
  ]);
  MOD(4,'Módulo 8 · Verbo',[ver4p,c1v4p,c2v4p,am4p],'por');

  /* ---------- Módulo 9 · Oração e advérbio ---------- */
  const suj4p = forma(a,9,'suj4p','Sujeito','EF03LP08, EF04LP06',[
    ['Quem?','O sujeito é de quem ou do que a frase fala. Pergunte ao verbo: quem corre?',['correr','*Léo* corre no parque.']],
    ['Um ou mais','O sujeito pode ter uma palavra ou várias.',['amigos','*Bia e Caio* são amigos.']]
  ],{q:'“{}” Qual é o sujeito?',inv:'“{}” é o sujeito de qual frase?',ok:'“{b}” é o sujeito: a frase fala disso.',base:false,dica:'O sujeito responde: quem? ou o que é que...?'},[
    ['coruja','A coruja voou no escuro.','A coruja',['voou','no escuro'],'___ voou no escuro.'],['relógio','O relógio parou às duas.','O relógio',['parou','às duas'],'___ parou às duas.'],['amigos','Bia e Caio brincam na praça.','Bia e Caio',['brincam','na praça'],'___ brincam na praça.'],['chuva','A chuva forte molhou a rua.','A chuva forte',['molhou','a rua'],'___ molhou a rua.'],['cozinhar','O vovô prepara a sopa.','O vovô',['prepara','a sopa'],'___ prepara a sopa.'],['girassol','O girassol cresceu muito.','O girassol',['cresceu','muito'],'___ cresceu muito.'],['trem','O trem azul partiu cedo.','O trem azul',['partiu','cedo'],'___ partiu cedo.'],['leões','Os leões dormem de dia.','Os leões',['dormem','de dia'],'___ dormem de dia.']
  ]);

  const prd4p = forma(a,9,'prd4p','Predicado','EF03LP08, EF04LP06',[
    ['O que se conta','O predicado é o que a frase conta sobre o sujeito. O verbo sempre fica nele.',['coruja','A coruja *voou no escuro*.']],
    ['Como achar','Encontre o sujeito. O resto é o predicado.',['trem','O trem *partiu cedo*.']]
  ],{q:'“{}” Qual é o predicado?',inv:'“{}” é o predicado de qual frase?',ok:'“{b}” é o predicado: conta algo sobre o sujeito.',base:false,dica:'O predicado começa no verbo e conta algo sobre o sujeito.'},[
    ['coruja','A coruja voou no escuro.','voou no escuro',['A coruja','no escuro'],'A coruja ___.'],['barco','O barco balança nas ondas.','balança nas ondas',['O barco','nas ondas'],'O barco ___.'],['ler','Ana gosta de histórias.','gosta de histórias',['Ana','de histórias'],'Ana ___.'],['igreja','O sino tocou seis vezes.','tocou seis vezes',['O sino','seis vezes'],'O sino ___.'],['gato','Meu gato subiu no telhado.','subiu no telhado',['Meu gato','no telhado'],'Meu gato ___.'],['foguete','O foguete chegou à Lua.','chegou à Lua',['O foguete','à Lua'],'O foguete ___.'],['regar','Davi rega as plantas.','rega as plantas',['Davi','as plantas'],'Davi ___.'],['neve','A neve cobriu a montanha.','cobriu a montanha',['A neve','a montanha'],'A neve ___.']
  ]);

  const adv4p = classes(a,9,'adv4p','Advérbio','EF35LP07',{
    'tempo':'diz quando: hoje, ontem, cedo','lugar':'diz onde: aqui, longe, dentro','modo':'diz como: devagar, bem, calmamente','negação':'diz que não: não, nunca, jamais'
  },[
    ['trem','O trem chegou *cedo*.','tempo'],['chuva','*Ontem* choveu muito.','tempo'],['bolo','*Hoje* tem bolo de milho.','tempo'],
    ['gato','O gato dorme *aqui*.','lugar'],['barco','O barco está *longe*.','lugar'],['caixa','A chave está *dentro* da caixa.','lugar'],
    ['tartaruga','A tartaruga anda *devagar*.','modo'],['ler','Ana lê *bem*.','modo'],['sussurro','Bia falou *baixinho*.','modo'],
    ['porta','A porta *não* abriu.','negação'],['neve','*Nunca* vi neve.','negação'],['aranha','*Jamais* toque nessa aranha.','negação']
  ],{q:'O advérbio destacado indica o quê?',g:'Em qual frase o advérbio indica {}?',n:'Só em uma frase o advérbio não indica {}. Qual?'});

  const pqe4p = lacuna(a,9,'pqe4p','Por que, porque, mais, mas, mau, mal','EF35LP07, EF35LP12',[
    ['Por que e porque','POR QUE separado pergunta. PORQUE junto responde.',['','— *Por que* você riu?\n— *Porque* foi engraçado!']],
    ['Mais e mas','MAIS é o contrário de menos. MAS quer dizer porém.',['','Quero *mais* suco, *mas* acabou.']],
    ['Mau e mal','MAU é o contrário de bom. MAL é o contrário de bem.',['lobo','O lobo *mau* dormiu *mal*.']]
  ],[
    ['Léo','___ o céu é azul?','Por que',['Porque','Porquê'],'Na pergunta, separado: por que.'],['chuva','Não saí ___ choveu.','porque',['por que','por quê'],'Na resposta, junto: porque.'],['jarra','Quero ___ suco, por favor.','mais',['mas','más'],'“Mais” é o contrário de “menos”.'],['correr','Corri, ___ perdi o ônibus.','mas',['mais','más'],'“Mas” quer dizer “porém”.'],['lobo','O lobo da história era ___.','mau',['mal','mas'],'“Mau” é o contrário de “bom”.'],['ficar_sem_dormir','Davi dormiu ___ esta noite.','mal',['mau','mas'],'“Mal” é o contrário de “bem”.'],['Nina','___ você não veio à festa?','Por que',['Porque','Porquê'],'Na pergunta, separado: por que.'],['bolo','Comi dois pedaços ___ estava uma delícia.','porque',['por que','por quê'],'Dá um motivo: porque, junto.'],['girafa','A girafa é ___ alta do que o leão.','mais',['mas','mal'],'“Mais” é o contrário de “menos”.'],['violino','Cantou ___ porque estava rouco.','mal',['mau','mais'],'“Mal” é o contrário de “bem”.']
  ]);
  MOD(4,'Módulo 9 · Oração e advérbio',[suj4p,prd4p,adv4p,pqe4p],'por');
});

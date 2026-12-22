/* Língua Portuguesa · 5º ano. Plano: docs/PLANO-PORTUGUES.md, seção 7. Padrões de questão em letras.js.
   Frases e palavras próprias; a primeira coluna de cada linha é a figura. */
window.TRILHA_CONTEUDO.push(api => {
  const {MOD} = api, R = api.POR, a = 5;
  const {lacuna,grafia,forma,classes,mista} = R;
  const sep = {pal:1,nota:'Separando: {}.'};
  const sempre = ['x','x','x','x'];

  /* ---------- Módulo 1 · Sons da palavra ---------- */
  const dit5p = mista(a,1,'dit5p','Ditongos','EF05LP01',[
    ['Vogal e semivogal','No ditongo, duas vogais ficam na mesma sílaba. A mais forte é a vogal; a mais fraca é a semivogal.',['peixe:pei-xe','quadro:qua-dro']],
    ['Crescente e decrescente','Decrescente: a forte vem primeiro, como em pei-xe. Crescente: a forte vem depois, como em qua-dro.',['','p*ei*xe · q*ua*dro']],
    ['Oral e nasal','No ditongo nasal, o ar sai também pelo nariz: pão, mãe, leões.',['pão','mãe:mãe','leões']]
  ],()=>[
    classes(a,1,'','','',{'decrescente':'a vogal forte vem antes da fraca, como em pei-xe','crescente':'a vogal forte vem depois da fraca, como em qua-dro'},[
      ['peixe','p*ei*xe','decrescente','pei-xe'],['caixa','c*ai*xa','decrescente','cai-xa'],['cadeira','cad*ei*ra','decrescente','ca-dei-ra'],['chapéu','chap*éu*','decrescente','cha-péu'],['tesoura','tes*ou*ra','decrescente','te-sou-ra'],
      ['quadro','q*ua*dro','crescente','qua-dro'],['aquário','aq*uá*rio','crescente','a-quá-rio'],['agua','ág*ua*','crescente','á-gua'],['régua','rég*ua*','crescente','ré-gua'],['lingua','líng*ua*','crescente','lín-gua']
    ],{q:'O ditongo de “{}” é crescente ou decrescente?',g:'Qual palavra tem ditongo {}?',n:'Só um ditongo não é {}. Qual?'},sep),
    classes(a,1,'','','',{'oral':'o ar sai só pela boca','nasal':'o ar sai pela boca e pelo nariz'},[
      ['peixe','p*ei*xe','oral','pei-xe'],['degrau','degr*au*','oral','de-grau'],['chapéu','chap*éu*','oral','cha-péu'],['cenoura','cen*ou*ra','oral','ce-nou-ra'],
      ['pão','p*ão*','nasal','pão'],['mãe','m*ãe*','nasal','mãe'],['avião','avi*ão*','nasal','a-vi-ão'],['leões','le*ões*','nasal','le-ões'],['coração','coraç*ão*','nasal','co-ra-ção']
    ],{q:'O ditongo de “{}” é oral ou nasal?',g:'Qual palavra tem ditongo {}?',n:'Só um ditongo não é {}. Qual?'},sep)
  ],sempre);

  const hia5p = classes(a,1,'hia5p','Hiato e tritongo','EF05LP01',{
    'hiato':'duas vogais seguidas em sílabas diferentes, como em sa-ú-de','tritongo':'três vogais na mesma sílaba, como em U-ru-guai','ditongo':'duas vogais na mesma sílaba, como em cai-xa'
  },[
    ['navio','nav*io*','hiato','na-vi-o'],['coelho','c*oe*lho','hiato','co-e-lho'],['violino','v*io*lino','hiato','vi-o-li-no'],['cobra','jib*oi*a','ditongo','ji-boi-a'],['lua','l*ua*','hiato','lu-a'],
    ['mapa','Urug*uai*','tritongo','U-ru-guai'],['bandeira','Parag*uai*','tritongo','Pa-ra-guai'],['lavar_calcada','enxag*uou*','tritongo','en-xa-guou'],['dinheiro','ig*uai*s','tritongo','i-guais'],
    ['caixa','c*ai*xa','ditongo','cai-xa'],['tesoura','tes*ou*ra','ditongo','te-sou-ra'],['geladeira','gelad*ei*ra','ditongo','ge-la-dei-ra']
  ],{q:'O que há na parte destacada de “{}”?',g:'Qual palavra tem {}?',n:'Só uma palavra não tem {}. Qual?'},sep);

  const dig5p = classes(a,1,'dig5p','Dígrafo e encontro consonantal','EF05LP01, EF03LP02',{
    'dígrafo':'duas letras e um som só','encontro consonantal':'duas consoantes, e ouvimos o som das duas'
  },[
    ['chave','*ch*ave','dígrafo','CH faz um som só'],['espelho','espe*lh*o','dígrafo','LH faz um som só'],['guitarra','guita*rr*a','dígrafo','RR faz um som só'],['nascente','na*sc*ente','dígrafo','SC faz um som só aqui'],['foguete','fo*gu*ete','dígrafo','GU faz um som só'],['pássaro','pá*ss*aro','dígrafo','SS faz um som só'],
    ['escada','e*sc*ada','encontro consonantal','Ouvimos S e C'],['bicicleta','bici*cl*eta','encontro consonantal','Ouvimos C e L'],['presente','*pr*esente','encontro consonantal','Ouvimos P e R'],['barco','ba*rc*o','encontro consonantal','Ouvimos R e C'],['estrela','es*tr*ela','encontro consonantal','Ouvimos T e R'],['planta','*pl*anta','encontro consonantal','Ouvimos P e L']
  ],{q:'O destaque de “{}” é dígrafo ou encontro consonantal?',g:'Qual palavra tem {} no destaque?',n:'Só uma palavra não tem {} no destaque. Qual?'},{pal:1,nota:'{}.'});

  const gue5p = classes(a,1,'gue5p','GA, GUE, GUI, QUE, QUI','EF05LP01',{
    'o U não é falado':'o U só ajuda o G ou o Q, como em queijo','o U é falado':'ouvimos o som do U, como em pinguim'
  },[
    ['queijo','*que*ijo','o U não é falado','quei-jo'],['quiabo','*qui*abo','o U não é falado','qui-a-bo'],['foguete','fo*gue*te','o U não é falado','fo-gue-te'],['guitarra','*gui*tarra','o U não é falado','gui-tar-ra'],['mosquito_aedes','mos*qui*to','o U não é falado','mos-qui-to'],
    ['pinguim','pin*gui*m','o U é falado','pin-guim'],['aquário','a*quá*rio','o U é falado','a-quá-rio'],['quadro','*qua*dro','o U é falado','qua-dro'],['agua','á*gua*','o U é falado','á-gua'],['régua','ré*gua*','o U é falado','ré-gua']
  ],{q:'Leia “{}”. O que acontece com o U do destaque?',g:'Em qual palavra {}?',n:'Uma palavra é diferente: nas outras, {}. Qual é ela?'},sep);
  MOD(5,'Módulo 1 · Sons da palavra',[dit5p,hia5p,dig5p,gue5p],'por');

  /* ---------- Módulo 2 · Acentuação ---------- */
  const ton5p = classes(a,2,'ton5p','Sílaba tônica','EF05LP03, EF03LP06',{
    'oxítona':'a última sílaba é a mais forte','paroxítona':'a penúltima sílaba é a mais forte','proparoxítona':'a antepenúltima sílaba é a mais forte'
  },[
    ['chapéu','chapéu','oxítona','cha-PÉU'],['girassol','girassol','oxítona','gi-ras-SOL'],['tubarao','tubarão','oxítona','tu-ba-RÃO'],['pinguim','pinguim','oxítona','pin-GUIM'],['colher','colher','oxítona','co-LHER'],
    ['lápis','lápis','paroxítona','LÁ-pis'],['coruja','coruja','paroxítona','co-RU-ja'],['açúcar','açúcar','paroxítona','a-ÇÚ-car'],['berinjela','berinjela','paroxítona','be-rin-JE-la'],['bicicleta','bicicleta','paroxítona','bi-ci-CLE-ta'],
    ['microscopio','microscópio','paroxítona','mi-cros-CÓ-pio'],['helicóptero','helicóptero','proparoxítona','he-li-CÓP-te-ro'],['ônibus','ônibus','proparoxítona','Ô-ni-bus'],['brócolis','brócolis','proparoxítona','BRÓ-co-lis'],['lâmpada','lâmpada','proparoxítona','LÂM-pa-da']
  ],{q:'Ache a sílaba mais forte de “{}”. Como se classifica a palavra?',g:'Qual destas palavras é {}?',n:'Só uma palavra não é {}. Qual?'},{pal:1,nota:'{}.'});

  const ace5p = lacuna(a,2,'ace5p','Acentue as palavras','EF05LP03',[
    ['Proparoxítonas','Todas têm acento: música, médico, árvore.',['lâmpada','ônibus','árvore']],
    ['Paroxítonas','Têm acento as terminadas em L, R, X, I, IS, US, UM, ÃO e em ditongo: túnel, tórax, água.',['agua:água','táxi','régua']],
    ['Oxítonas','Têm acento as terminadas em A, E, O e EM, seguidas ou não de S: sofá, café, também.',['jacaré','dominó','chapéu']]
  ],[
    ['Médica','A ___ receitou repouso.','médica',['medica','medíca'],'Toda proparoxítona leva acento.'],['ouvir_musica','Caio ouve ___ calma.','música',['musica','musíca'],'Toda proparoxítona leva acento.'],['agua','Economize ___ em casa.','água',['agua','aguá'],'Paroxítona terminada em ditongo leva acento.'],['ler','Ana contou uma ___ antiga.','história',['historia','histôria'],'Paroxítona terminada em ditongo leva acento.'],['cafe_manha','Eu ___ quero café.','também',['tambem','tambêm'],'Oxítona terminada em EM leva acento.'],['mundo','O planeta é uma bola ___.','incrível',['incrivel','íncrivel'],'Paroxítona terminada em L leva acento.'],['consertar','O vovô é muito ___ com as mãos.','hábil',['habil','habíl'],'Paroxítona terminada em L leva acento.'],['Vovô','Meu ___ mora no sítio.','avô',['avo','avõ'],'Oxítona terminada em O leva acento.'],['pulmoes','O pulmão fica no ___.','tórax',['torax','toráx'],'Paroxítona terminada em X leva acento.'],['flor','A flor nasceu no ___ do jardim.','início',['inicio','inicío'],'Paroxítona terminada em ditongo leva acento.']
  ],{q:'Qual palavra está com a acentuação certa?'});

  const art5p = mista(a,2,'art5p','Artigos','EF04LP07, EF35LP14',[
    ['Definido e indefinido','O ônibus: aquele que conhecemos. Um ônibus: qualquer um.',['ônibus:o ônibus','barco:um barco']],
    ['O artigo muda o sentido','Falar “comprei um livro” é diferente de “comprei o livro”.',['livro','Comprei *o* livro que você indicou.']]
  ],()=>[
    lacuna(a,2,'','','',[],[
      ['livro','Comprei ___ livro que você indicou.','o',['um','a'],'É um livro que os dois conhecem: artigo definido.'],['ler','Era uma vez ___ menina que adorava ler.','uma',['a','um'],'A menina aparece pela primeira vez: artigo indefinido.'],['girassol','___ girassóis do meu quintal cresceram.','Os',['Uns','As'],'São girassóis conhecidos: artigo definido.'],['trem','Esperamos ___ trem das nove horas.','o',['um','a'],'Sabemos qual é o trem: artigo definido.'],['tesoura','Alguém tem ___ tesoura para emprestar?','uma',['a','um'],'Serve qualquer tesoura: artigo indefinido.'],['coruja','Um dia, ___ coruja pousou na janela. Ninguém a conhecia.','uma',['a','um'],'A coruja é desconhecida: artigo indefinido.'],['chave','Achei ___ chave da nossa casa.','a',['uma','o'],'É uma chave conhecida: artigo definido.']
    ],{q:'Que artigo combina com o sentido da frase?'}),
    classes(a,2,'','','',{'artigo definido':'fala de algo conhecido: o, a, os, as','artigo indefinido':'fala de algo qualquer: um, uma, uns, umas'},[
      ['relógio','*O* relógio da sala parou.','artigo definido'],['igreja','Visitamos *a* igreja da praça.','artigo definido'],['aviões','*Os* aviões da base pousaram.','artigo definido'],['camisa','Vesti *a* camisa do meu time.','artigo definido'],
      ['bicicleta','Sonhei com *uma* bicicleta nova.','artigo indefinido'],['barco','Avistamos *um* barco ao longe.','artigo indefinido'],['pedra','Achei *umas* pedrinhas na praia.','artigo indefinido'],['pássaro','*Uns* pássaros cantaram de manhã.','artigo indefinido']
    ],{q:'A palavra destacada é que tipo de artigo?',g:'Em qual frase há {} em destaque?',n:'Só em uma frase não há {} em destaque. Qual?'})
  ]);

  const ha5p = lacuna(a,2,'ha5p','Há ou a, traz ou atrás','EF05LP01, EF35LP07',[
    ['Há ou a','HÁ indica tempo passado ou quer dizer existe. A indica tempo futuro ou distância.',['relógio','Saiu *há* uma hora. Volta daqui *a* uma hora.']],
    ['Traz, trás ou atrás','TRAZ é do verbo trazer. ATRÁS e TRÁS indicam lugar.',['cachorro','Pingo *traz* a bola que estava *atrás* do sofá.']]
  ],[
    ['trem','O trem partiu ___ dez minutos.','há',['a','à'],'Tempo que já passou: há.'],['praia','Viajaremos daqui ___ uma semana.','a',['há','à'],'Tempo que ainda vem: a.'],['estrela','___ muitas estrelas no céu.','Há',['A','À'],'“Há” quer dizer “existem”.'],['igreja','A igreja fica ___ dois quilômetros daqui.','a',['há','à'],'Distância: a.'],['cachorro','Meu cachorro ___ o jornal todo dia.','traz',['trás','atrás'],'É do verbo trazer: traz.'],['cama','O gato se escondeu ___ da cama.','atrás',['traz','atraz'],'Indica lugar: atrás.'],['presente','Quem ___ os presentes é a vovó.','traz',['trás','atrás'],'É do verbo trazer: traz.'],['bicicleta','Olhei para ___ antes de virar.','trás',['traz','tras'],'Indica lugar: para trás.'],['coruja','Vi uma coruja ___ três noites.','há',['a','à'],'Tempo que já passou: há.']
  ]);
  MOD(5,'Módulo 2 · Acentuação',[ton5p,ace5p,art5p,ha5p],'por');

  /* ---------- Módulo 3 · Pontuação e sentido ---------- */
  const pon5p = mista(a,3,'pon5p','Pontuação e tipos de frase','EF05LP04',[
    ['Reticências e aspas','As reticências deixam a ideia no ar. As aspas mostram a fala ou as palavras de alguém.',['Nina','Eu queria tanto…']],
    ['Parênteses e dois-pontos','Os parênteses guardam uma explicação. Os dois-pontos anunciam uma lista ou uma fala.',['pinguim','O pinguim (uma ave) não voa.']],
    ['Quatro tipos de frase','Declarativa conta, interrogativa pergunta, exclamativa mostra emoção e imperativa pede ou manda.',['','*Feche* a porta, por favor.']]
  ],()=>[
    classes(a,3,'','','',{'reticências':'deixam a ideia no ar ou mostram dúvida','aspas':'mostram a fala ou as palavras de alguém','parênteses':'guardam uma explicação','dois-pontos':'anunciam uma lista ou uma fala'},[
      ['Davi','Não sei se vou*…*','reticências'],['bolo','E o bolo*…* quem comeu?','reticências'],['presente','Dentro da caixa havia*…*','reticências'],
      ['Vovô','Meu avô diz: *“*Devagar se vai ao longe.*”*','aspas'],['casa','Na porta estava escrito *“*Bem-vindos*”*.','aspas'],['ler','O poema se chama *“*Mar azul*”*.','aspas'],
      ['pinguim','O pinguim *(*uma ave*)* não voa.','parênteses'],['orion','Órion *(*uma constelação*)* aparece no verão.','parênteses'],['quiabo','O quiabo *(*que é um fruto*)* é verde.','parênteses'],
      ['mala','Leve na mala*:* camisa, meia e sapato.','dois-pontos'],['jarra','A receita pede*:* limão, água e gelo.','dois-pontos'],['Profa','A professora disse*:* boa prova!','dois-pontos']
    ],{q:'Que sinal está destacado?',g:'Em qual frase há {}?',n:'Só em uma frase não há {}. Qual?'}),
    classes(a,3,'','','',{'declarativa':'conta ou informa algo','interrogativa':'faz uma pergunta','exclamativa':'mostra uma emoção','imperativa':'dá uma ordem, um conselho ou um pedido'},[
      ['pinguim','O pinguim choca o ovo nos pés.','declarativa'],['microscopio','O microscópio aumenta a imagem.','declarativa'],['barco','O barco voltou antes da chuva.','declarativa'],
      ['orion','Quantas estrelas há no céu?','interrogativa'],['relógio','A que horas começa a prova?','interrogativa'],['coruja','Por que a coruja caça à noite?','interrogativa'],
      ['girassol','Que campo de girassóis lindo!','exclamativa'],['foguete','Conseguimos, ele subiu!','exclamativa'],['bolo','Como ficou gostoso!','exclamativa'],
      ['fechar_torneira','Feche bem a torneira.','imperativa'],['transito','Atravesse na faixa.','imperativa'],['livro','Leia mais um capítulo.','imperativa']
    ],{q:'Que tipo de frase é esta?',g:'Qual destas frases é {}?',n:'Só uma frase não é {}. Qual?'})
  ],sempre);

  const sin5p = mista(a,3,'sin5p','Sinônimo e antônimo','EF35LP06, EF35LP12',[
    ['Trocar sem mudar a ideia','Sinônimos têm sentido parecido: começar e iniciar.',['relógio','A aula vai *começar*. A aula vai *iniciar*.']],
    ['Ideias contrárias','Antônimos têm sentido contrário. IN-, IM- e DES- formam muitos deles.',['','*in*justo · *im*paciente · *des*montar']]
  ],()=>[
    forma(a,3,'','','',[],{q:'Qual palavra tem sentido parecido com “{}”?',inv:'“{}” tem sentido parecido com qual palavra?',ok:'“{a}” e “{b}” são sinônimos.',base:false},[
      ['foguete','imenso','enorme',['minúsculo','estreito','comum'],'O foguete é ___.'],['ajudar','auxiliar','ajudar',['atrapalhar','esperar','cansar'],'Nina gosta de ___ os amigos.'],['coruja','sábio','inteligente',['distraído','barulhento','jovem'],'Dizem que a coruja é um animal ___.'],['igreja','construir','erguer',['derrubar','pintar','visitar'],'Demoraram anos para ___ a igreja.'],['consertar','reparar','consertar',['quebrar','vender','perder'],'O vovô sabe ___ cadeiras.'],['Davi','cansado','exausto',['disposto','alegre','faminto'],'Depois da corrida, Davi ficou ___.'],['cobra','medroso','assustado',['corajoso','curioso','valente'],'O gato ___ fugiu da cobra.'],['relógio','iniciar','começar',['terminar','atrasar','parar'],'A sessão vai ___ às oito.']]),
    forma(a,3,'','','',[],{q:'Qual palavra tem o sentido contrário de “{}”?',inv:'“{}” tem o sentido contrário de qual palavra?',ok:'“{a}” e “{b}” são antônimos.',base:false},[
      ['Léo','paciente','impaciente',['calmo','tranquilo','sereno'],'Cansado de esperar, Léo ficou ___.'],['caixa','montar','desmontar',['construir','juntar','colar'],'Para guardar a barraca, vamos ___ tudo.'],['briga','justo','injusto',['certo','correto','honesto'],'Culpar quem não fez nada é ___.'],['foguete','visível','invisível',['claro','brilhante','aparente'],'O ar é ___: não conseguimos vê-lo.'],['lua','surgir','desaparecer',['aparecer','brilhar','nascer'],'As nuvens fizeram a Lua ___.'],['mala','leve','pesado',['macio','novo','pequeno'],'Este baú é ___ demais para carregar.'],['pássaro','prender','soltar',['amarrar','fechar','guardar'],'Abriu a gaiola para ___ o pássaro.'],['porta','dentro','fora',['acima','perto','atrás'],'Não fique preso aí dentro, venha para ___.']])
  ],sempre);

  const hom5p = lacuna(a,3,'hom5p','Homônimos','EF05LP02, EF35LP12',[
    ['Mesmo som, sentidos diferentes','CELA é um quarto de prisão; SELA vai no cavalo. O som é igual, a escrita não.',['cavalo','A *sela* do cavalo é de couro.']],
    ['Concerto e conserto','CONCERTO é uma apresentação de música; CONSERTO é o reparo de algo quebrado.',['violino:concerto','consertar:conserto']]
  ],[
    ['cavalo','O cavaleiro pôs a ___ no cavalo.','sela',['cela','çela'],'Sela é o assento do cavalo.'],['violino','A orquestra fez um lindo ___.','concerto',['conserto','consserto'],'Concerto, com C, é de música.'],['consertar','O ___ da cadeira ficou perfeito.','conserto',['concerto','conçerto'],'Conserto, com S, é o reparo.'],['cadeira','Guardei um ___ para você no ônibus.','assento',['acento','açento'],'Assento é o lugar de sentar.'],['lápis','A palavra “café” tem ___ no E.','acento',['assento','asento'],'Acento é o sinal sobre a vogal.'],['dinheiro','O livro custa ___ reais.','cem',['sem','sen'],'Cem é o número 100.'],['copo_vazio','O copo está ___ água.','sem',['cem','sen'],'Sem quer dizer que falta.'],['cozinhar','Ponha o feijão para ___.','cozer',['coser','cozêr'],'Cozer, com Z, é cozinhar.'],['camisa','A costureira vai ___ o botão.','coser',['cozer','cosser'],'Coser, com S, é costurar.'],['microfone','A ___ de cinema começa às oito.','sessão',['seção','cessão'],'Sessão é o tempo de um filme ou reunião.'],['livro','Os gibis ficam na ___ infantil.','seção',['sessão','cessão'],'Seção é uma parte de um lugar.']
  ]);

  const gjh5p = grafia(a,3,'gjh5p','G, J e H inicial','EF05LP01, EF35LP13',[
    ['G ou J','Antes de E e I, os dois têm o mesmo som. Guarde a escrita e pense na família da palavra.',['laranja','girassol','berinjela']],
    ['O H no começo','Ele não tem som, mas vem da história da palavra: hoje, horta, homem.',['horta','helicóptero','hoje:hoje']]
  ],[['girassol','gi',['ji','gui']],['garagem','gem',['jem','guem']],['relógio','gi',['ji','gui']],['tigela','ge',['je','gue']],['berinjela','je',['ge','gue']],['cobra:a jiboia','ji',['gi','gui']],['jegue','je',['ge','gue']],['horta','ho',['o','ó']],['helicóptero','he',['e','é']],['hipopótamo','hi',['i','í']]]);
  MOD(5,'Módulo 3 · Pontuação e sentido',[pon5p,sin5p,hom5p,gjh5p],'por');

  /* ---------- Módulo 4 · Substantivo ---------- */
  const tip5p = mista(a,4,'tip5p','Tipos de substantivo','EF05LP08',[
    ['Primitivo e derivado','O primitivo não vem de outra palavra: flor. O derivado vem: florista, floresta, floreira.',['flor:flor','floresta:floresta']],
    ['Simples e composto','O simples tem uma palavra só. O composto junta duas ou mais: guarda-chuva.',['chuva:chuva','guarda_chuva:guarda-chuva']]
  ],()=>[
    classes(a,4,'','','',{'primitivo':'não vem de outra palavra','derivado':'vem de outra palavra'},[
      ['flor','flor','primitivo','flor dá origem a florista'],['pedra','pedra','primitivo','pedra dá origem a pedreiro'],['livro','livro','primitivo','livro dá origem a livraria'],['dente','dente','primitivo','dente dá origem a dentista'],['barco','mar','primitivo','mar dá origem a marinheiro'],
      ['jardim','jardineiro','derivado','vem de jardim'],['laranja','laranjeira','derivado','vem de laranja'],['formigueiro','formigueiro','derivado','vem de formiga'],['geladeira','geladeira','derivado','vem de gelo'],['açucareiro','açucareiro','derivado','vem de açúcar']
    ],{q:'O substantivo “{}” é primitivo ou derivado?',g:'Qual destes substantivos é {}?',n:'Só um substantivo não é {}. Qual?'},{pal:1,nota:'Veja: {}.'}),
    classes(a,4,'','','',{'simples':'formado por uma palavra só','composto':'formado por duas ou mais palavras'},[
      ['guarda_chuva','guarda-chuva','composto','guarda + chuva'],['girassol','girassol','composto','gira + sol'],['bicho-pau','bicho-pau','composto','bicho + pau'],['água-viva','água-viva','composto','água + viva'],
      ['coruja','coruja','simples'],['tesoura','tesoura','simples'],['escada','escada','simples'],['igreja','igreja','simples'],['bicicleta','bicicleta','simples']
    ],{q:'O substantivo “{}” é simples ou composto?',g:'Qual destes substantivos é {}?',n:'Só um substantivo não é {}. Qual?'},{pal:1,nota:'Veja: {}.'})
  ],sempre);

  const col5p = forma(a,4,'col5p','Coletivo','EF35LP12',[
    ['Um nome para o grupo','O coletivo é singular, mas fala de muitos. Por isso, o verbo também fica no singular.',['lobo','A alcateia *uivou*.']],
    ['Coletivos de gente','Tripulação, júri, elenco, batalhão e plateia são grupos de pessoas.',['barco:tripulação','violino:orquestra']]
  ],{q:'Qual é o coletivo de {}?',inv:'{} é o coletivo de quê?',ok:'O coletivo de {a} é {b}.',base:false},[
    ['barco','marinheiros','tripulação',['plateia','júri','elenco'],'A ___ do navio içou as velas.'],['palhaço','atores','elenco',['tripulação','batalhão','júri'],'O ___ da peça foi aplaudido.'],['microfone','espectadores','plateia',['tripulação','elenco','arquipélago'],'A ___ aplaudiu de pé.'],['ilha','ilhas','arquipélago',['cordilheira','fauna','plateia'],'As ilhas formam um ___.'],['vulcão','montanhas','cordilheira',['arquipélago','flora','constelação'],'A ___ dos Andes tem neve no topo.'],['onca','animais de uma região','fauna',['flora','frota','júri'],'A ___ do Pantanal tem onças e capivaras.'],['floresta','plantas de uma região','flora',['fauna','cordilheira','elenco'],'A ___ da Mata Atlântica é muito rica.'],['avião','aviões','esquadrilha',['cáfila','matilha','plateia'],'A ___ fez acrobacias.'],['ônibus','ônibus','frota',['flora','cáfila','esquadrilha'],'A cidade renovou a ___ de ônibus.'],['mapa_parede','mapas','atlas',['álbum','acervo','elenco'],'Achei a Ásia no ___.'],['quadro','obras de um museu','acervo',['atlas','frota','elenco'],'O ___ do museu tem quadros antigos.']
  ]);

  const xch5p = grafia(a,4,'xch5p','X e CH','EF05LP01, EF35LP13',[
    ['Depois de ditongo, X','Peixe, caixa, ameixa e faixa se escrevem com X.',['peixe','caixa']],
    ['Depois de EN, quase sempre X','Enxada, enxame e enxugar têm X. Mas encher vem de cheio, com CH.',['formigueiro:enxame','copo:encher']],
    ['Família da palavra','Chave, chaveiro e chaveta: todas com CH.',['chave','chuva']]
  ],[['peixe','x',['ch','s']],['caixa','x',['ch','ss']],['lixeira','x',['ch','ss']],['xícara','x',['ch','s']],['xadrez','x',['ch','s']],['abelha:o enxame','x',['ch','s']],['toalha:enxugar','x',['ch','s'],'Use a toalha para ___ o rosto.'],['chinelo','ch',['x','s']],['chuva','ch',['x','s']],['concha','ch',['x','ss']],['cachorro','ch',['x','ss']],['borracha','ch',['x','ss']],['chaleira','ch',['x','s']]]);

  const sx5p = classes(a,4,'sx5p','Sons do X','EF05LP01, EF35LP13',{
    'som de CH':'como em xícara','som de Z':'como em exame','som de CS':'como em táxi','som de S':'como em texto'
  },[
    ['peixe','pei*x*e','som de CH'],['xadrez','*x*adrez','som de CH'],['abelha','en*x*ame','som de CH'],
    ['exame','e*x*ame','som de Z'],['correr','e*x*ercício','som de Z'],['pulmoes','e*x*istir','som de Z'],
    ['táxi','tá*x*i','som de CS'],['musculo','fle*x*ível','som de CS'],['bebida','tó*x*ico','som de CS'],
    ['ler','te*x*to','som de S'],['orion','e*x*plorar','som de S'],['nao_cacar','e*x*tinção','som de S']
  ],{q:'Que som o X tem em “{}”?',g:'Em qual palavra o X tem {}?',n:'Só em uma palavra o X não tem {}. Qual?'});
  MOD(5,'Módulo 4 · Substantivo',[tip5p,col5p,xch5p,sx5p],'por');

  /* ---------- Módulo 5 · Flexão do substantivo ---------- */
  const gen5p = classes(a,5,'gen5p','Gênero e epiceno','EF35LP07',{
    'muda a palavra':'há uma palavra para cada um: rei e rainha','só o artigo muda':'o estudante, a estudante','epiceno':'nome de bicho que usa macho ou fêmea: cobra macho, cobra fêmea'
  },[
    ['rei','o rei, a rainha','muda a palavra'],['cavalo','o cavalo, a égua','muda a palavra'],['galo','o galo, a galinha','muda a palavra'],['ovelha','o carneiro, a ovelha','muda a palavra'],['princesa','o príncipe, a princesa','muda a palavra'],
    ['ler','o estudante, a estudante','só o artigo muda'],['violino','o artista, a artista','só o artigo muda'],['atendimento','o dentista, a dentista','só o artigo muda'],['correr','o atleta, a atleta','só o artigo muda'],
    ['cobra','a cobra macho, a cobra fêmea','epiceno'],['jacaré','o jacaré macho, o jacaré fêmea','epiceno'],['coruja','a coruja macho, a coruja fêmea','epiceno'],['girafa','a girafa macho, a girafa fêmea','epiceno']
  ],{q:'Como este nome mostra o masculino e o feminino?',g:'Em qual exemplo temos: {}?',n:'Só um exemplo não é do tipo: {}. Qual?'});

  const num5p = forma(a,5,'num5p','Plural de substantivos','EF35LP07',[
    ['Compostos com verbo','Guarda-chuva: guarda é verbo e não muda. Só o segundo vai para o plural: guarda-chuvas.',['guarda_chuva:guarda-chuvas']],
    ['Compostos de dois nomes','Quando os dois variam, os dois vão para o plural: couve-flor, couves-flores.',['brócolis','A feira tem *couves-flores*.']],
    ['Simples','Farol, faróis. Lápis, lápis. Cidadão, cidadãos.',['lápis:os lápis','girassol:os girassóis']]
  ],{q:'Qual é o plural de “{}”?',inv:'“{}” é o plural de qual palavra?',ok:'O plural de “{a}” é “{b}”.',base:false},[
    ['guarda_chuva','guarda-chuva','guarda-chuvas',['guardas-chuvas','guardas-chuva'],'Dois ___ secavam na varanda.'],['pássaro','beija-flor','beija-flores',['beijas-flores','beijas-flor'],'Três ___ visitaram o jardim.'],['brócolis','couve-flor','couves-flores',['couve-flor-es','couve-flors'],'Lavei duas ___ para o almoço.'],['caracol','caracol','caracóis',['caracoles','caracols'],'Há dois ___ na folha.'],['lápis','lápis','lápis',['lápises','lápi'],'Ganhei doze ___ de cor.'],['cidade','cidadão','cidadãos',['cidadões','cidadães'],'Todos os ___ têm direitos.'],['pão','pão','pães',['pãos','pões'],'Comprei cinco ___.'],['balao','balão','balões',['balãos','balães'],'Os ___ enfeitaram a sala.'],['nariz','nariz','narizes',['narises','narizs'],'Os palhaços têm ___ enormes.'],['colher','mulher','mulheres',['mulhers','mulhéis'],'Duas ___ comandam o navio.'],['funil','réptil','répteis',['réptis','réptiles'],'As cobras são ___.']
  ]);

  const gra5p = classes(a,5,'gra5p','Grau do substantivo','EF03LP10, EF05LP08',{
    'aumentativo em uma palavra':'a terminação mostra o tamanho: casarão','aumentativo com adjetivo':'outra palavra mostra o tamanho: casa enorme','diminutivo em uma palavra':'a terminação mostra o tamanho: casinha','diminutivo com adjetivo':'outra palavra mostra o tamanho: casa pequena'
  },[
    ['casa','casarão','aumentativo em uma palavra'],['boca','bocarra','aumentativo em uma palavra'],['fogo','fogaréu','aumentativo em uma palavra'],
    ['barco','barco enorme','aumentativo com adjetivo'],['árvore','árvore gigante','aumentativo com adjetivo'],['igreja','igreja imensa','aumentativo com adjetivo'],
    ['gota','gotícula','diminutivo em uma palavra'],['casa','casebre','diminutivo em uma palavra'],['livro','livreto','diminutivo em uma palavra'],
    ['peixe','peixe pequeno','diminutivo com adjetivo'],['relógio','relógio minúsculo','diminutivo com adjetivo'],['caixa','caixa pequenina','diminutivo com adjetivo']
  ],{q:'Em que grau está “{}”?',g:'Em qual exemplo há {}?',n:'Só um exemplo não é {}. Qual?'});

  const sc5p = mista(a,5,'sc5p','-AM, -ÃO e SC','EF05LP01, EF35LP07',[
    ['-AM ou -ÃO','Ontem eles viajaram: já passou. Amanhã eles viajarão: ainda vai acontecer.',['trem','Ontem *viajaram*. Amanhã *viajarão*.']],
    ['SC com som de S','Antes de E e I, SC tem som de S: nascer, piscina, descer.',['ovo_ninho:nascer','escada:descer']]
  ],()=>[
    lacuna(a,5,'','','',[],[
      ['trem','No domingo passado, eles ___ de trem.','viajaram',['viajarão','viajará'],'Já passou: -AM.'],['foguete','Em 2050, os foguetes ___ mais longe.','irão',['iram','foram'],'Ainda vai acontecer: -ÃO.'],['bolo','Ontem, as crianças ___ o bolo todo.','comeram',['comerão','comerá'],'Já passou: -AM.'],['pintinho','Na próxima semana, os ovos ___.','racharão',['racharam','rachou'],'Ainda vai acontecer: -ÃO.'],['igreja','Há cem anos, eles ___ a igreja.','ergueram',['erguerão','erguerá'],'Já passou: -AM.']
    ],{q:'Que forma do verbo completa a frase?'}),
    lacuna(a,5,'','','',[],[
      ['ovo_ninho','Os filhotes vão ___ em maio.','nascer',['nacer','nasser'],'Nascer se escreve com SC.'],['escada','Vamos ___ pela escada.','descer',['decer','desser'],'Descer se escreve com SC.'],['crescendo','Léo vai ___ muito este ano.','crescer',['crecer','cresser'],'Crescer se escreve com SC.'],['adolescente','Minha irmã é ___.','adolescente',['adolecente','adolessente'],'Adolescente se escreve com SC.'],['riacho','A ___ do clube está cheia.','piscina',['picina','pissina'],'Piscina se escreve com SC.'],['livro','Matemática é a minha ___ preferida.','disciplina',['diciplina','dissiplina'],'Disciplina se escreve com SC.']
    ])
  ],sempre);
  MOD(5,'Módulo 5 · Flexão do substantivo',[gen5p,num5p,gra5p,sc5p],'por');

  /* ---------- Módulo 6 · Adjetivo e numeral ---------- */
  const adj5p = forma(a,6,'adj5p','Adjetivo e locução adjetiva','EF35LP06',[
    ['Duas palavras no lugar de uma','“De mãe” diz como é o amor. É uma locução adjetiva e pode virar um adjetivo: materno.',['mãe','amor *de mãe* = amor *materno*']],
    ['Procure a palavra parecida','Do sol: solar. Da lua: lunar. Da noite: noturno.',['sol:solar','lua:lunar','coruja:noturno']]
  ],{q:'Qual adjetivo quer dizer o mesmo que “{}”?',inv:'“{}” quer dizer o mesmo que qual locução?',ok:'“{a}” é o mesmo que “{b}”.',base:false},[
    ['mãe','de mãe','materno',['paterno','fraterno','infantil'],'O carinho da mamãe é um carinho ___.'],['sol','do sol','solar',['lunar','noturno','polar'],'O calor do sol é a energia ___.'],['lua','da lua','lunar',['solar','estelar','diurno'],'O solo da Lua é o solo ___.'],['coruja','da noite','noturno',['diurno','matinal','lunar'],'A coruja sai à noite: é um animal ___.'],['crianca','de criança','infantil',['juvenil','materno','idoso'],'O livro para crianças é um livro ___.'],['chuva','da chuva','pluvial',['fluvial','marítimo','polar'],'A água da chuva é a água ___.'],['barco','do mar','marítimo',['fluvial','aéreo','terrestre'],'O passeio pelo mar é um passeio ___.'],['avião','do ar','aéreo',['marítimo','terrestre','solar'],'O avião faz transporte ___.'],['cidade','da cidade','urbano',['rural','silvestre','marítimo'],'O ônibus da cidade é um transporte ___.'],['horta','do campo','rural',['urbano','marítimo','polar'],'A vida no campo é a vida ___.'],['coracao','do coração','cardíaco',['pulmonar','dental','cerebral'],'O batimento do coração é o batimento ___.']
  ]);

  const pat5p = forma(a,6,'pat5p','Adjetivo pátrio','EF05LP08, EF35LP12',[
    ['De onde é?','O adjetivo pátrio diz de que lugar a pessoa ou a coisa é.',['bandeira','Quem nasce no Brasil é *brasileiro*.']],
    ['Muitas terminações','-ano, -ense, -eiro, -ês: baiano, cearense, mineiro, português.',['mapa_parede','queijo *mineiro* · renda *cearense*']]
  ],{q:'Quem nasce {}, como se chama?',inv:'Quem é {} nasceu onde?',ok:'Quem nasce {a} é {b}.',base:false},[
    ['bandeira','no Brasil','brasileiro',['brasilense','brasiliano','brasilês'],'O futebol ___ é famoso.'],['praia','na Bahia','baiano',['baiense','baieiro','baianês'],'O acarajé é um prato ___.'],['queijo','em Minas Gerais','mineiro',['minense','minano','minês'],'Este queijo é ___.'],['sol','no Ceará','cearense',['cearano','cearês','ceareiro'],'O litoral ___ tem muito sol.'],['floresta','no Amazonas','amazonense',['amazoneiro','amazonês','amazônio'],'O povo ___ vive perto de grandes rios.'],['cavalo','no Rio Grande do Sul','gaúcho',['paulista','mineiro','baiano'],'O churrasco ___ é famoso.'],['cidade','no estado de São Paulo','paulista',['gaúcho','paulês','carioca'],'O trem ___ parou em Campinas.'],['barco','na cidade do Rio de Janeiro','carioca',['paulista','gaúcho','rioense'],'O samba ___ encanta turistas.'],['mapa_parede','em Portugal','português',['portugueiro','portugano','portuguense'],'O navegador ___ chegou em 1500.'],['peixe','no Japão','japonês',['japonense','japoneiro','japano'],'O sushi é um prato ___.'],['globo','na Argentina','argentino',['argentinês','argentinense','argentineiro'],'O tango ___ é uma dança.']
  ]);

  const gad5p = mista(a,6,'gad5p','Grau do adjetivo','EF03LP09, EF35LP07',[
    ['Comparativo','Compara dois seres: mais alto do que, menos alto do que, tão alto quanto.',['girafa','A girafa é *mais alta do que* o leão.']],
    ['Superlativo','Mostra o ponto máximo: altíssimo, muito alto, o mais alto de todos.',['foguete','O foguete é *velocíssimo*.']],
    ['Formas especiais','Mais bom vira MELHOR. Mais ruim, PIOR. Mais grande, MAIOR. Mais pequeno, MENOR.',['elefante','O elefante é *maior* do que o rato.']]
  ],()=>[
    classes(a,6,'','','',{'comparativo de igualdade':'tão... quanto','comparativo de superioridade':'mais... do que','comparativo de inferioridade':'menos... do que','superlativo':'o ponto máximo: altíssimo, muito alto'},[
      ['amigos','Bia é *tão esperta quanto* Caio.','comparativo de igualdade'],['limão','O limão é *tão azedo quanto* a acerola.','comparativo de igualdade'],['relógio','Este relógio é *tão caro quanto* aquele.','comparativo de igualdade'],
      ['coruja','A coruja é *mais silenciosa do que* o galo.','comparativo de superioridade'],['foguete','O foguete é *mais veloz do que* o avião.','comparativo de superioridade'],['elefante','O elefante é *mais pesado do que* o boi.','comparativo de superioridade'],
      ['tartaruga','A tartaruga é *menos ágil do que* a lebre.','comparativo de inferioridade'],['colher','A colher é *menos afiada do que* a faca.','comparativo de inferioridade'],['bicicleta','A bicicleta é *menos barulhenta do que* o trem.','comparativo de inferioridade'],
      ['igreja','A igreja é *antiquíssima*.','superlativo'],['pinguim','O polo é *muito frio*.','superlativo'],['formiga','A formiga é *fortíssima*.','superlativo']
    ],{q:'Em que grau está o adjetivo destacado?',g:'Em qual frase há {}?',n:'Só em uma frase não há {}. Qual?'}),
    lacuna(a,6,'','','',[],[
      ['elefante','O elefante é ___ do que o rato.','maior',['mais grande','menor'],'Em vez de “mais grande”, dizemos “maior”.'],['formiga','A formiga é ___ do que o besouro.','menor',['mais grande','maior'],'A formiga tem tamanho inferior: menor.'],['bolo','Este bolo ficou ___ do que o outro. Que delícia!','melhor',['mais bom','pior'],'Em vez de “mais bom”, dizemos “melhor”.'],['chuva','O tempo está ___ do que ontem: a chuva aumentou.','pior',['mais ruim','melhor'],'Em vez de “mais ruim”, dizemos “pior”.'],['tartaruga','A tartaruga é ___ lenta do que a lebre.','mais',['tão','menos'],'“Mais... do que” compara a superioridade.']
    ])
  ],[0,0,1,0]);

  const nml5p = mista(a,6,'nml5p','Tipos de numeral','EF35LP07',[
    ['Quantidade e ordem','Cardinal: um, dois, vinte. Ordinal: primeiro, segundo, vigésimo.',['correr','Léo correu *cinco* voltas e chegou em *segundo*.']],
    ['Vezes e partes','Multiplicativo: dobro, triplo. Fracionário: metade, um terço.',['bolo','Comi *um terço* do bolo. Ana comeu o *dobro*.']]
  ],()=>[
    classes(a,6,'','','',{'cardinal':'diz a quantidade','ordinal':'diz a posição na ordem','multiplicativo':'diz quantas vezes','fracionário':'diz a parte'},[
      ['barco','Avistei *quinze* barcos.','cardinal'],['lápis','A caixa tem *doze* lápis.','cardinal'],['dinheiro','O livro custa *trinta* reais.','cardinal'],
      ['correr','Léo ficou em *terceiro* lugar.','ordinal'],['igreja','Moro no *décimo* andar.','ordinal'],['calendario','É o *vigésimo* dia do mês.','ordinal'],
      ['leite','Hoje usei o *triplo* de leite.','multiplicativo'],['foguete','Ele voou o *dobro* da distância.','multiplicativo'],['dinheiro','Bia juntou o *quádruplo* do que eu tinha.','multiplicativo'],
      ['laranja','Usei *meia* laranja.','fracionário'],['jarra','Bebi *um quinto* do suco.','fracionário'],['bolo','Sobrou *um terço* do bolo.','fracionário']
    ],{q:'Que tipo de numeral está em destaque?',g:'Em qual frase há um numeral {}?',n:'Só em uma frase o numeral não é {}. Qual?'}),
    forma(a,6,'','','',[],{q:'Como se lê a posição número {}?',inv:'“{}” é a posição de qual número?',ok:'Na posição {a}, dizemos “{b}”.',base:false},[
      ['correr','10','décimo',['dezésimo','vigésimo','dez avos'],'Léo chegou em 10º, ou seja, em ___ lugar.'],['calendario','20','vigésimo',['vintésimo','trigésimo','décimo'],'É o 20º, ou seja, o ___ dia de aula.'],['igreja','30','trigésimo',['trintésimo','vigésimo','terceiro'],'É o 30º, ou seja, o ___ ano da festa.'],['relógio','50','quinquagésimo',['cinquentésimo','quinto','quadragésimo'],'É o 50º, ou seja, o ___ aniversário da escola.'],['foguete','100','centésimo',['cem avos','milésimo','décimo'],'Foi o 100º, ou seja, o ___ voo.']])
  ],[0,1,'x','x']);
  MOD(5,'Módulo 6 · Adjetivo e numeral',[adj5p,pat5p,gad5p,nml5p],'por');

  /* ---------- Módulo 7 · Pronomes ---------- */
  const pes5p = mista(a,7,'pes5p','Pronomes pessoais','EF35LP14',[
    ['Reto','Faz a ação: eu, tu, ele, ela, nós, vós, eles, elas.',['correr','*Ele* corre no parque.']],
    ['Oblíquo','Recebe a ação: me, te, o, a, lhe, nos, os, as, mim, comigo.',['cachorro','O cachorro *me* seguiu.']],
    ['De tratamento','Mostra respeito ou proximidade: você, senhor, senhora, Vossa Majestade.',['rei','*Vossa Majestade* deseja água?']]
  ],()=>[
    classes(a,7,'','','',{'pronome reto':'faz a ação','pronome oblíquo':'recebe a ação','pronome de tratamento':'mostra como tratamos a pessoa'},[
      ['ler','*Ela* leu dois capítulos.','pronome reto'],['amigos','*Nós* fomos ao parque.','pronome reto'],['bicicleta','*Eu* consertei a bicicleta.','pronome reto'],['leões','*Eles* rugiram alto.','pronome reto'],
      ['cozinhar','O vovô *me* chamou.','pronome oblíquo'],['Médica','A médica *nos* atendeu.','pronome oblíquo'],['chave','Achei a chave e *a* guardei.','pronome oblíquo'],['presente','Bia *lhe* deu um presente.','pronome oblíquo'],
      ['Vovô','O *senhor* quer sentar?','pronome de tratamento'],['rei','*Vossa Majestade* aceita chá?','pronome de tratamento'],['conversar','*Você* viu minha régua?','pronome de tratamento'],['microfone','*Vossa Excelência* tem a palavra.','pronome de tratamento']
    ],{q:'Que tipo de pronome está em destaque?',g:'Em qual frase há {}?',n:'Só em uma frase não há {}. Qual?'}),
    lacuna(a,7,'','','',[],[
      ['livro','Este livro é para ___ ler.','eu',['mim','me'],'Quem vai ler sou eu: “para eu ler”.'],['presente','Este presente é para ___.','mim',['eu','me'],'Sem verbo depois, usamos “para mim”.'],['amigos','Os amigos viajaram com a gente. Foram ___.','conosco',['com nós','nós'],'“Conosco” quer dizer “com a gente”.'],['cachorro','Encontrei o cachorro e ___ levei para casa.','o',['ele','lhe'],'“O” entra no lugar de “o cachorro”.'],['Vovô','Liguei para o vovô e ___ contei a novidade.','lhe',['o','ele'],'“Lhe” quer dizer “a ele”.']
    ],{q:'Que pronome completa a frase?'})
  ],[0,0,1,0]);

  const pos5p = lacuna(a,7,'pos5p','Pronomes possessivos','EF35LP14',[
    ['De quem é?','MEU, TEU, SEU, NOSSO e VOSSO mostram de quem é alguma coisa.',['Bia','Esta é a *minha* bola.']],
    ['Combina com a coisa','O possessivo combina com a coisa, não com o dono: minha bola, meus lápis.',['lápis','Léo perdeu *seus* lápis.']]
  ],[
    ['bola','Eu ganhei uma bola. A bola é ___.','minha',['meu','nossa'],'É de “eu” e combina com “bola”.'],['lápis','Eu tenho cinco lápis. São ___ lápis.','meus',['meu','minhas'],'É de “eu” e combina com “lápis”, no plural.'],['casa','Nós moramos aqui. Esta é a ___ casa.','nossa',['nosso','minhas'],'É de “nós” e combina com “casa”.'],['ler','Ana guardou o livro dela. Guardou o ___ livro.','seu',['sua','nossos'],'É de Ana e combina com “livro”.'],['camisa','Davi rasgou as camisas dele. Rasgou ___ camisas.','suas',['sua','seus'],'É de Davi e combina com “camisas”.'],['cachorro','Nós cuidamos dos cães. Eles são ___ cães.','nossos',['nosso','nossas'],'É de “nós” e combina com “cães”.'],['bicicleta','Tu tens uma bicicleta. A bicicleta é ___.','tua',['teu','minha'],'É de “tu” e combina com “bicicleta”.'],['amigos','Bia e Caio têm um clube. É o ___ clube.','seu',['sua','seus'],'É de Bia e Caio e combina com “clube”.']
  ],{q:'Que possessivo completa a frase?'});

  const dem5p = mista(a,7,'dem5p','Demonstrativos e indefinidos','EF35LP14',[
    ['Perto ou longe','ESTE: perto de quem fala. ESSE: perto de quem ouve. AQUELE: longe dos dois.',['Bia','*Este* livro aqui é meu. *Aquele* lá é seu.']],
    ['Sem dizer quem','ALGUÉM, NINGUÉM, TUDO, NADA, ALGUM e MUITOS são indefinidos: não dizem exatamente quem ou quanto.',['porta','*Alguém* bateu na porta.']]
  ],()=>[
    lacuna(a,7,'','','',[],[
      ['Ana','___ livro aqui na minha mão é ótimo.','Este',['Aquele','Esse'],'Está perto de quem fala: este.'],['Léo','Veja ___ barco lá no horizonte!','aquele',['este','esse'],'Está longe de quem fala e de quem ouve: aquele.'],['Nina','Léo, ___ mochila aí nas suas costas é nova?','essa',['esta','aquela'],'Está perto de quem ouve: essa.'],['Davi','___ relógio aqui no meu pulso parou.','Este',['Aquele','Esse'],'Está perto de quem fala: este.'],['Bia','Olhe ___ estrela lá no céu!','aquela',['esta','essa'],'Está longe dos dois: aquela.'],['Caio','Ana, ___ régua aí na sua mesa é minha.','essa',['esta','aquela'],'Está perto de quem ouve: essa.']
    ],{q:'Que demonstrativo completa a fala?'}),
    classes(a,7,'','','',{'demonstrativo':'mostra se está perto ou longe: este, esse, aquele','indefinido':'não diz exatamente quem ou quanto: alguém, tudo, muitos'},[
      ['camisa','*Esta* camisa é nova.','demonstrativo'],['igreja','*Aquela* igreja lá no alto é antiga.','demonstrativo'],['tesoura','*Essa* tesoura aí corta bem.','demonstrativo'],['barco','*Aqueles* barcos vão longe.','demonstrativo'],
      ['porta','*Ninguém* abriu a porta.','indefinido'],['caixa','Guardei *tudo* na caixa.','indefinido'],['pássaro','*Muitos* pássaros voltaram.','indefinido'],['presente','*Alguém* deixou um presente.','indefinido']
    ],{q:'Que tipo de pronome está em destaque?',g:'Em qual frase há um pronome {}?',n:'Só em uma frase o pronome não é {}. Qual?'})
  ],[1,0,'x','x']);

  const sob5p = mista(a,7,'sob5p','Sobre, sob, S e SS','EF05LP01, EF35LP12',[
    ['Sobre e sob','SOBRE quer dizer em cima. SOB quer dizer embaixo.',['','O livro está *sobre* a mesa. O gato está *sob* a mesa.']],
    ['S ou SS','Entre vogais, SS tem som de sapo e S tem som de Z.',['pássaro','casa']]
  ],()=>[
    lacuna(a,7,'','','',[],[
      ['prato','O prato está ___ a mesa, pronto para o almoço.','sobre',['sob','sôbre'],'Em cima da mesa: sobre.'],['guarda_chuva','Ficamos secos ___ o guarda-chuva.','sob',['sobre','sôb'],'Embaixo do guarda-chuva: sob.'],['chapéu','O chapéu está ___ a cabeça do vovô.','sobre',['sob','sôbre'],'Em cima da cabeça: sobre.'],['minhoca','A minhoca vive ___ a terra.','sob',['sobre','sôb'],'Embaixo da terra: sob.'],['avião','O avião voou ___ as nuvens e vimos tudo branco lá embaixo.','sobre',['sob','sôbre'],'Acima das nuvens: sobre.'],['livro','O livro fala ___ os dinossauros.','sobre',['sob','sôbre'],'“Sobre” também quer dizer “a respeito de”.'],['raiz','A raiz cresce ___ o solo.','sob',['sobre','sôb'],'Embaixo do solo: sob.']
    ],{q:'Que palavra completa a frase?'}),
    grafia(a,7,'','','',[],[['pássaro','ss',['s','ç']],['osso','ss',['s','ç']],['vassoura','ss',['s','ç']],['girassol','ss',['s','ç']],['sussurro','ss',['s','ç']],['casa','s',['ss','z'],'A ___ fica na praia.'],['camisa','s',['ss','z']],['tesoura','s',['ss','z']],['casaco','s',['ss','z']],['mesa','s',['ss','z']]])
  ],[0,0,1,'x']);
  MOD(5,'Módulo 7 · Pronomes',[pes5p,pos5p,dem5p,sob5p],'por');

  /* ---------- Módulo 8 · Verbos ---------- */
  const mod5p = classes(a,8,'mod5p','Infinitivo, modo e tempo','EF05LP05',{
    'infinitivo':'é o nome do verbo: termina em -AR, -ER ou -IR','indicativo':'mostra certeza: eu canto','subjuntivo':'mostra dúvida ou desejo: talvez eu cante','imperativo':'dá ordem, conselho ou pedido, como em “cante”'
  },[
    ['bicicleta','Gosto de *andar* de bicicleta.','infinitivo'],['praia','Vamos *correr* na areia.','infinitivo'],['presente','Quero *abrir* o presente.','infinitivo'],
    ['ouvir_musica','Caio *ouve* rádio todo dia.','indicativo'],['trem','O trem *partiu* às nove.','indicativo'],['regar','Davi *regará* a horta amanhã.','indicativo'],
    ['chuva','Talvez *chova* à tarde.','subjuntivo'],['praia','Tomara que *faça* sol.','subjuntivo'],['barco','Se eu *tivesse* um barco, viajaria.','subjuntivo'],
    ['apagar_luz','*Apague* a luz, por favor.','imperativo'],['transito','*Olhe* antes de atravessar.','imperativo'],['livro','*Leia* este conto.','imperativo']
  ],{q:'O verbo destacado está em qual forma?',g:'Em qual frase o verbo está no {}?',n:'Só em uma frase o verbo não está no {}. Qual?'});

  const reg5p = lacuna(a,8,'reg5p','Verbos regulares','EF05LP05, EF05LP06',[
    ['Verbos que seguem o modelo','Os regulares seguem sempre o mesmo modelo: cantar, correr e partir.',['ouvir_musica','eu *canto*, eu *cantei*, eu *cantarei*']],
    ['Tempo e pessoa','Olhe a pista de tempo e quem faz a ação.',['amigos','Amanhã, nós *cantaremos*.']]
  ],[
    ['ouvir_musica','Amanhã, nós ___ no festival.','cantaremos',['cantamos','cantarão'],'“Amanhã” pede futuro. Com “nós”: cantaremos.'],['correr','Ontem, eles ___ dez voltas.','correram',['correrão','corremos'],'“Ontem” pede passado. Com “eles”: correram.'],['trem','Todos os dias, os trens ___ às seis.','partem',['partiram','parte'],'“Todos os dias” pede presente. Com “os trens”: partem.'],['regar','Na semana passada, Davi ___ a horta.','regou',['regará','regaram'],'“Na semana passada” pede passado. Com “Davi”: regou.'],['porta','Todos os dias, eu ___ a porta da loja.','abro',['abre','abrem'],'“Todos os dias” pede presente. Com “eu”: abro.'],['livro','No ano que vem, vocês ___ um livro.','escreverão',['escreveram','escreverá'],'“No ano que vem” pede futuro. Com “vocês”: escreverão.'],['almoco','Ontem, nós ___ cedo.','almoçamos',['almoçaremos','almoçaram'],'“Ontem” pede passado. Com “nós”: almoçamos.'],['escada','Tomara que ele ___ devagar!','suba',['sobe','subiu'],'“Tomara que” mostra desejo: suba.'],['varrer','Se eu ___ a sala, você tira o pó?','varrer',['varro','varri'],'“Se” mostra uma possibilidade futura: varrer.']
  ],{q:'Que forma do verbo completa a frase?',q4:'O verbo destacado está errado. Qual é o certo?'});

  const irr5p = lacuna(a,8,'irr5p','Verbos irregulares','EF05LP05, EF05LP06',[
    ['Eles mudam muito','Ser, estar, ter, haver e pôr mudam de forma: eu sou, eu fui, eu serei.',['Ana','Eu *sou* alta. Eu já *fui* pequena.']],
    ['Pôr, ter e estar','Pôr: eu ponho, eu pus. Ter: eu tenho, eu tive. Estar: eu estou, eu estive.',['mala','Eu *pus* a camisa na mala.']]
  ],[
    ['Nina','Eu ___ dez anos.','tenho',['teno','tem'],'Verbo ter, com “eu”: tenho.'],['mala','Ontem, eu ___ tudo na mala.','pus',['ponhei','pôs'],'Verbo pôr, no passado, com “eu”: pus.'],['Vovô','Meu avô já ___ marinheiro.','foi',['fui','foram'],'Verbo ser, no passado, com “ele”: foi.'],['chuva','Ontem, nós ___ na chuva.','estivemos',['estemos','estiveram'],'Verbo estar, no passado, com “nós”: estivemos.'],['presente','No aniversário passado, ela ___ uma surpresa.','teve',['tive','tiveram'],'Verbo ter, no passado, com “ela”: teve.'],['prato','Todos os dias, eles ___ a mesa.','põem',['põe','ponham'],'Verbo pôr, com “eles”: põem.'],['aquário','___ muitos peixes neste aquário.','Há',['Hão','A'],'Haver com sentido de existir fica no singular: há.'],['amigos','Nós ___ amigos desde pequenos.','somos',['semos','são'],'Verbo ser, com “nós”: somos.'],['foguete','Um dia, eu ___ astronauta.','serei',['serai','será'],'Verbo ser, no futuro, com “eu”: serei.']
  ],{q:'Que forma do verbo completa a frase?',q4:'O verbo destacado está errado. Qual é o certo?'});

  const ger5p = classes(a,8,'ger5p','Gerúndio e particípio','EF05LP05',{
    'gerúndio':'a ação está acontecendo: termina em -NDO','particípio':'a ação já terminou: termina em -ADO ou -IDO','infinitivo':'é o nome do verbo: termina em -R'
  },[
    ['dormir','Davi está *dormindo*.','gerúndio'],['varrer','Léo está *varrendo* a sala.','gerúndio'],['ler','Ana passou a tarde *lendo*.','gerúndio'],['trem','O trem vem *chegando*.','gerúndio'],
    ['bolo','O bolo já foi *assado*.','particípio'],['porta','A porta estava *fechada*.','particípio'],['livro','Este livro foi *vendido*.','particípio'],['regar','As plantas foram *regadas*.','particípio'],
    ['correr','Léo gosta de *correr*.','infinitivo'],['cozinhar','O vovô vai *cozinhar*.','infinitivo'],['bicicleta','Aprendi a *andar* de bicicleta.','infinitivo'],['presente','Bia quer *abrir* o presente.','infinitivo']
  ],{q:'O verbo destacado está em qual forma?',g:'Em qual frase o verbo destacado está no {}?',n:'Só em uma frase o verbo não está no {}. Qual?'});
  MOD(5,'Módulo 8 · Verbos',[mod5p,reg5p,irr5p,ger5p],'por');

  /* ---------- Módulo 9 · Oração e ligações ---------- */
  const suj5p = mista(a,9,'suj5p','Sujeito e predicado','EF05LP06, EF35LP07',[
    ['Duas partes','Sujeito: de quem ou do que a frase fala. Predicado: o que se conta sobre ele.',['trem','*O trem azul* partiu cedo.']],
    ['Tipos de sujeito','Simples: um núcleo. Composto: dois ou mais. Oculto: não aparece, mas o verbo mostra quem é.',['amigos','*Bia e Caio* saíram. (Nós) *Voltamos* tarde.']]
  ],()=>[
    classes(a,9,'','','',{'sujeito':'de quem ou do que a frase fala','predicado':'o que a frase conta sobre o sujeito'},[
      ['coruja','*A coruja* caça à noite.','sujeito'],['microscopio','*O microscópio* aumenta a imagem.','sujeito'],['foguete','*O foguete prateado* decolou.','sujeito'],['pinguim','*Os pinguins* nadam bem.','sujeito'],
      ['relógio','O relógio *parou de repente*.','predicado'],['igreja','O sino *tocou ao meio-dia*.','predicado'],['barco','O barco *voltou ao porto*.','predicado'],['girassol','O girassol *acompanha o Sol*.','predicado']
    ],{q:'A parte destacada é o sujeito ou o predicado?',g:'Em qual frase o destaque é o {}?',n:'Só em uma frase o destaque não é o {}. Qual?'}),
    classes(a,9,'','','',{'sujeito simples':'tem um núcleo só','sujeito composto':'tem dois ou mais núcleos','sujeito oculto':'não aparece, mas o verbo mostra quem é'},[
      ['trem','*O trem azul* chegou.','sujeito simples'],['gato','*Meu gato* sumiu.','sujeito simples'],['girassol','*Os girassóis* abriram.','sujeito simples'],
      ['amigos','*Bia e Caio* saíram cedo.','sujeito composto'],['galo','*O galo e a galinha* ciscam.','sujeito composto'],['lua','*A Lua e as estrelas* brilham.','sujeito composto'],
      ['bicicleta','*Andamos* de bicicleta ontem.','sujeito oculto'],['livro','*Li* dois capítulos hoje.','sujeito oculto'],['praia','*Iremos* à praia no sábado.','sujeito oculto']
    ],{q:'Que tipo de sujeito tem esta frase?',g:'Qual frase tem {}?',n:'Só uma frase não tem {}. Qual?'})
  ],[0,0,1,1]);

  const adv5p = classes(a,9,'adv5p','Advérbio','EF35LP07',{
    'modo':'diz como: devagar, calmamente','intensidade':'diz quanto: muito, pouco, bastante','dúvida':'mostra incerteza: talvez, provavelmente','afirmação':'confirma: sim, certamente'
  },[
    ['tartaruga','A tartaruga andou *lentamente*.','modo'],['sussurro','Bia falou *baixinho*.','modo'],['violino','A menina toca violino *bem*.','modo'],
    ['cafe_manha','Caio comeu *bastante*.','intensidade'],['elefante','O elefante é *muito* pesado.','intensidade'],['correr','Léo correu *demais*.','intensidade'],
    ['chuva','*Talvez* chova hoje.','dúvida'],['coruja','*Provavelmente* a coruja voltará.','dúvida'],['trem','*Possivelmente* o trem vai atrasar.','dúvida'],
    ['amigos','*Certamente* seremos amigos.','afirmação'],['relógio','Ele *realmente* chegou na hora.','afirmação'],['regar','*Sim*, Davi regou a horta.','afirmação']
  ],{q:'O advérbio destacado indica o quê?',g:'Em qual frase o advérbio indica {}?',n:'Só em uma frase o advérbio não indica {}. Qual?'});

  const prp5p = lacuna(a,9,'prp5p','Preposição, crase e conjunção','EF05LP07, EF35LP07',[
    ['Preposição','Liga palavras: de, com, para, em, sem, até.',['caixa','caixa *de* lápis · suco *sem* gelo']],
    ['Crase','É a junção de A com A: vou à escola. Troque por uma palavra masculina: se virar AO, há crase.',['igreja','Vou *à* igreja. Vou *ao* parque.']],
    ['Conjunção','Liga ideias: mas (contrária), porque (motivo), portanto (conclusão), se (condição).',['chuva','Choveu, *mas* fomos à praia.']]
  ],[
    ['jarra','Quero um suco ___ gelo, porque não gosto de bebida fria.','sem',['com','até'],'“Sem” mostra que falta.'],['trem','Viajei de Recife ___ Olinda.','até',['sem','sobre'],'“Até” mostra onde a viagem termina.'],['igreja','Vou ___ igreja com meu avô.','à',['a','ao'],'Vou ao parque, vou à igreja: há crase.'],['correr','Fomos ___ parque correr.','ao',['à','a'],'Antes de palavra masculina: ao.'],['chuva','Choveu, ___ o jogo continuou.','mas',['porque','se'],'“Mas” liga ideias contrárias.'],['guarda_chuva','Levei o guarda-chuva ___ ia chover.','porque',['mas','embora'],'“Porque” mostra o motivo.'],['livro','Estudei bastante, ___ fui bem na prova.','por isso',['mas','porque'],'“Por isso” mostra o resultado.'],['girassol','A planta morre ___ ficar sem água.','se',['mas','portanto'],'“Se” mostra uma condição.'],['escada','Não corra ___ escada.','na',['à','no'],'“Na” é a junção de EM com A.'],['presente','Este presente é ___ minha mãe.','para',['sem','até'],'“Para” mostra a quem se destina.']
  ],{q:'Que palavra liga bem a frase?'});

  const pqe5p = lacuna(a,9,'pqe5p','Interjeição, porquês e tem ou têm','EF05LP01, EF35LP12',[
    ['Interjeição','Mostra emoção em uma palavrinha: oba, ufa, ai, psiu, cuidado.',['Bia','*Oba*! Hoje tem festa!']],
    ['Quatro porquês','POR QUE pergunta. POR QUÊ fecha a pergunta. PORQUE responde. O PORQUÊ é o motivo.',['','Você saiu *por quê*? Quero saber *o porquê*.']],
    ['Tem ou têm','Ele TEM: um só. Eles TÊM: mais de um.',['leões','O leão *tem* fome. Os leões *têm* fome.']]
  ],[
    ['Léo','___! Bati o pé na cadeira.','Ai',['Oba','Ufa'],'“Ai” mostra dor.'],['Nina','___! Que bom que você veio!','Oba',['Ai','Psiu'],'“Oba” mostra alegria.'],['Caio','___! O bebê está dormindo.','Psiu',['Oba','Ufa'],'“Psiu” pede silêncio.'],['Davi','___! Terminei a prova a tempo.','Ufa',['Ai','Psiu'],'“Ufa” mostra alívio.'],['Ana','___ a Lua muda de forma?','Por que',['Porque','Porquê'],'Começo de pergunta: por que, separado.'],['Bia','Você está rindo ___?','por quê',['porque','por que'],'No fim da pergunta: por quê, com acento.'],['guarda_chuva','Molhei-me ___ esqueci o guarda-chuva.','porque',['por que','por quê'],'Resposta ou motivo: porque, junto.'],['briga','Ninguém entendeu o ___ da briga.','porquê',['porque','por que'],'Depois de “o”: porquê, junto e com acento.'],['leões','Os leões ___ juba.','têm',['tem','teem'],'“Os leões” são mais de um: têm.'],['elefante','O elefante ___ uma tromba.','tem',['têm','teem'],'“O elefante” é um só: tem.']
  ]);
  MOD(5,'Módulo 9 · Oração e ligações',[suj5p,adv5p,prp5p,pqe5p],'por');
});

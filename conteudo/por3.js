/* Língua Portuguesa · 3º ano. Plano: docs/PLANO-PORTUGUES.md, seção 5. Padrões de questão em letras.js.
   Frases e palavras próprias; a primeira coluna de cada linha é a figura. */
window.TRILHA_CONTEUDO.push(api => {
  const {MOD} = api, R = api.POR, a = 3;
  const {ordem,lacuna,grafia,forma,classes,toca,mista} = R;

  /* ---------- Módulo 1 · Alfabeto e sílaba ---------- */
  const oab3p = ordem(a,1,'oab3p','Ordem até a 2ª letra','EF35LP12',[
    ['A ordem do dicionário','No dicionário, as palavras seguem a ordem do alfabeto: primeiro A, depois B, depois C.',['bola','casa','dado']],
    ['Começam com a mesma letra?','Compare a segunda letra. Em bico e bola, o I vem antes do O: bico vem primeiro.',['bico','bola']]
  ],[['balao:o balão','bebê','bico','bola','bule'],['casa','cebola','chave','cobra','cubo'],['faca','feijao:o feijão','fita','foca','funil'],['gato','gelo','girafa','golfinho','guitarra'],['maçã','mesa','milho','mola','muro'],['pato','peixe','pipa','pote','pulga'],['tatu','telefone','tijolo','tomate','tucano'],['lata','leão','limão','lobo','lua']]);

  const cls3p = classes(a,1,'cls3p','Quantidade de sílabas','EF03LP05',{
    'monossílaba':'palavra de uma sílaba','dissílaba':'palavra de duas sílabas','trissílaba':'palavra de três sílabas','polissílaba':'palavra de quatro sílabas ou mais'
  },[
    ['sol','sol','monossílaba','sol'],['pão','pão','monossílaba','pão'],['flor','flor','monossílaba','flor'],['trem','trem','monossílaba','trem'],
    ['bola','bola','dissílaba','bo-la'],['peixe','peixe','dissílaba','pei-xe'],['chave','chave','dissílaba','cha-ve'],['ninho','ninho','dissílaba','ni-nho'],
    ['janela','janela','trissílaba','ja-ne-la'],['cavalo','cavalo','trissílaba','ca-va-lo'],['girafa','girafa','trissílaba','gi-ra-fa'],['tomate','tomate','trissílaba','to-ma-te'],
    ['borboleta','borboleta','polissílaba','bor-bo-le-ta'],['elefante','elefante','polissílaba','e-le-fan-te'],['telefone','telefone','polissílaba','te-le-fo-ne'],['tartaruga','tartaruga','polissílaba','tar-ta-ru-ga']
  ],{q:'Conte as sílabas de “{}”. Como se chama essa palavra?',g:'Qual destas palavras é {}?',n:'Só uma palavra não é {}. Qual?'},{pal:1,nota:'Separando: {}.'});

  const ton3p = mista(a,1,'ton3p','Sílaba tônica','EF03LP06',[
    ['A sílaba mais forte','Em toda palavra de duas sílabas ou mais, uma sílaba é falada com mais força. Ela se chama sílaba tônica.',['janela:ja-NE-la','bule:BU-le']],
    ['Conte de trás para a frente','Oxítona: a última é a mais forte. Paroxítona: a penúltima. Proparoxítona: a antepenúltima.',['jacaré:ja-ca-RÉ','cavalo:ca-VA-lo','lâmpada:LÂM-pa-da']]
  ],()=>[
    forma(a,1,'','','',[],{q:'Qual é a sílaba mais forte de “{}”?',ok:'Em “{a}”, a sílaba mais forte é “{b}”.'},[
      ['jacaré','jacaré','ré',['ja','ca'],''],['janela','janela','ne',['ja','la'],''],['cavalo','cavalo','va',['ca','lo'],''],['lâmpada','lâmpada','lâm',['pa','da'],''],['tomate','tomate','ma',['to','te'],''],['girafa','girafa','ra',['gi','fa'],''],['pássaro','pássaro','pás',['sa','ro'],''],['coração','coração','ção',['co','ra'],''],['boneca','boneca','ne',['bo','ca'],''],['árvore','árvore','ár',['vo','re'],'']]),
    classes(a,1,'','','',{'oxítona':'a última sílaba é a mais forte','paroxítona':'a penúltima sílaba é a mais forte','proparoxítona':'a antepenúltima sílaba é a mais forte'},[
      ['jacaré','jacaré','oxítona','ja-ca-RÉ'],['coração','coração','oxítona','co-ra-ÇÃO'],['dominó','dominó','oxítona','do-mi-NÓ'],['funil','funil','oxítona','fu-NIL'],['tatu','tatu','oxítona','ta-TU'],
      ['janela','janela','paroxítona','ja-NE-la'],['cavalo','cavalo','paroxítona','ca-VA-lo'],['bola','bola','paroxítona','BO-la'],['girafa','girafa','paroxítona','gi-RA-fa'],
      ['lâmpada','lâmpada','proparoxítona','LÂM-pa-da'],['árvore','árvore','proparoxítona','ÁR-vo-re'],['pássaro','pássaro','proparoxítona','PÁS-sa-ro'],['xícara','xícara','proparoxítona','XÍ-ca-ra']
    ],{q:'{}',g:'Qual destas palavras é {}?',n:'Só uma palavra não é {}. Qual?'},{pal:1,nota:'{}.'})
  ]);

  const mpb3p = grafia(a,1,'mpb3p','M antes de P e B','EF03LP01',[
    ['M antes de P e B','Dentro da palavra, antes de P e de B, escrevemos M.',['tampa','bombom']],
    ['N antes das outras','Antes das outras consoantes, escrevemos N.',['pente','concha','planta']]
  ],[['tampa','m',['n','ã']],['lâmpada','m',['n','ã']],['empada','m',['n','i']],['bombom:o bombom','mb',['nb','bb']],['tambor','m',['n','ã']],['pombo','mb',['nb','bb']],['pente','n',['m','i']],['concha','n',['m','u']],['planta','nt',['mt','tt']],['elefante','n',['m','ã']],['dente','n',['m','i']],['laranja','n',['m','ã']]]);
  MOD(3,'Módulo 1 · Alfabeto e sílaba',[oab3p,cls3p,ton3p,mpb3p],'por');

  /* ---------- Módulo 2 · Encontros e dígrafos ---------- */
  const env3p = classes(a,2,'env3p','Encontro vocálico','EF03LP02',{
    'vogais na mesma sílaba':'as duas vogais são faladas juntas, como em pei-xe','vogais em sílabas separadas':'cada vogal fica em uma sílaba, como em lu-a'
  },[
    ['peixe','p*ei*xe','vogais na mesma sílaba','pei-xe'],['queijo','qu*ei*jo','vogais na mesma sílaba','quei-jo'],['cenoura','cen*ou*ra','vogais na mesma sílaba','ce-nou-ra'],['chapéu','chap*éu*','vogais na mesma sílaba','cha-péu'],['caixa','c*ai*xa','vogais na mesma sílaba','cai-xa'],['degrau','degr*au*','vogais na mesma sílaba','de-grau'],['vassoura','vass*ou*ra','vogais na mesma sílaba','vas-sou-ra'],
    ['lua','l*ua*','vogais em sílabas separadas','lu-a'],['navio','nav*io*','vogais em sílabas separadas','na-vi-o'],['coelho','c*oe*lho','vogais em sílabas separadas','co-e-lho'],['violino','v*io*lino','vogais em sílabas separadas','vi-o-li-no'],['joaninha','j*oa*ninha','vogais em sílabas separadas','jo-a-ni-nha'],['quiabo','qu*ia*bo','vogais em sílabas separadas','qui-a-bo'],['toalha','t*oa*lha','vogais em sílabas separadas','to-a-lha']],
    {q:'Em “{}”, como ficam as vogais destacadas?',g:'Qual palavra tem {}?',n:'Só uma palavra não tem {}. Qual?'},{pal:1,nota:'Separando: {}.'});

  const enc3p = grafia(a,2,'enc3p','Encontro consonantal','EF03LP02',[
    ['Duas consoantes, dois sons','No encontro consonantal, as consoantes ficam lado a lado e ouvimos o som das duas.',['prato','blusa','trem']],
    ['O R e o L ajudam','Muitos encontros têm R ou L: br, cr, dr, fr, gr, pr, tr, bl, cl, fl, gl, pl.',['zebra','flor','globo']]
  ],[['prato','pr',['p','pl']],['blusa','bl',['b','br']],['trem','tr',['t','tl']],['flor','fl',['f','fr']],['globo','gl',['g','gr']],['zebra','br',['b','bl']],['dragão','dr',['d','tr']],['grilo','gr',['g','cr']],['fralda','fr',['f','fl']],['planta','pl',['p','pr']],['cravo','cr',['c','cl']],['estrela','tr',['t','tl']]]);

  const dig3p = mista(a,2,'dig3p','Dígrafos','EF03LP03',[
    ['Duas letras, um som só','Dígrafo é quando duas letras juntas fazem um som só, como CH em chave.',['chave','ninho','folha']],
    ['Outros dígrafos','RR, SS, QU e GU também podem fazer um som só.',['carro','osso','queijo','foguete']]
  ],()=>[
    grafia(a,2,'','','',[],[['chave','ch',['x','c']],['ninho','nh',['n','lh']],['folha','lh',['l','li']],['carro','rr',['r','h']],['osso','ss',['s','ç']],['queijo','qu',['q','c']],['foguete','gu',['g','j']],['chinelo','ch',['x','s']],['galinha','nh',['n','ni']],['coelho','lh',['l','li']],['pássaro','ss',['s','ç']],['cachorro','rr',['r','h']]]),
    classes(a,2,'','','',{'dígrafo':'duas letras que fazem um som só','encontro consonantal':'duas consoantes juntas, e ouvimos o som das duas'},[
      ['chave','*ch*ave','dígrafo','CH faz um som só'],['ninho','ni*nh*o','dígrafo','NH faz um som só'],['folha','fo*lh*a','dígrafo','LH faz um som só'],['carro','ca*rr*o','dígrafo','RR faz um som só'],['osso','o*ss*o','dígrafo','SS faz um som só'],
      ['prato','*pr*ato','encontro consonantal','Ouvimos P e R'],['blusa','*bl*usa','encontro consonantal','Ouvimos B e L'],['zebra','ze*br*a','encontro consonantal','Ouvimos B e R'],['trem','*tr*em','encontro consonantal','Ouvimos T e R'],['flor','*fl*or','encontro consonantal','Ouvimos F e L']
    ],{q:'{}',g:'Qual palavra tem {} na parte destacada?',n:'Só uma palavra não tem {}. Qual?'},{pal:1,nota:'{}.'})
  ]);

  const eio3p = grafia(a,2,'eio3p','E ou I, O ou U, EI, OU','EF03LP01, EF04LP02',[
    ['Falamos de um jeito, escrevemos de outro','No fim da palavra, o E pode soar como I, e o O pode soar como U.',['dente','bolo','pente']],
    ['Não esqueça a vogal','Na fala rápida, some o I de EI e o U de OU. Na escrita, eles aparecem.',['peixe','queijo','cenoura']]
  ],[['peixe','ei',['e','i']],['queijo','ei',['e','i']],['cenoura','ou',['o','u']],['vassoura','ou',['o','u']],['dente','te',['ti','tê'],'A escova limpa o ___.'],['bolo','lo',['lu','lô'],'Vovô assou um ___.'],['tomate','te',['ti','tê']],['pato','to',['tu','tô']],['caixa','ai',['a','ae']],['chave','ve',['vi','vê']],['gato','to',['tu','tô']],['estrela','es',['is','ês']],['feijao:o feijão','ei',['e','i']]],{fim:1});
  MOD(3,'Módulo 2 · Encontros e dígrafos',[env3p,enc3p,dig3p,eio3p],'por');

  /* ---------- Módulo 3 · Frases e pontuação ---------- */
  const pon3p = lacuna(a,3,'pon3p','Sinais de pontuação','EF03LP07',[
    ['Ponto final','Fecha uma frase que conta alguma coisa.',['Ana','O pato nadou no lago.']],
    ['Ponto de interrogação','Fecha uma pergunta.',['Léo','Onde está o pato?']],
    ['Ponto de exclamação','Mostra alegria, susto ou admiração.',['Bia','Que pato lindo!']]
  ],[
    ['Léo','Onde está a minha bola___','?',['.',','],'É uma pergunta.'],['Bia','Que flor linda___','!',['?',','],'Bia mostra admiração.'],['Ana','Eu li um livro ontem___','.',['?',','],'Ana só conta o que fez.'],['Davi','Quem quer brincar comigo___','?',['.',','],'Davi quer uma resposta.'],['Nina','Ai, que susto___','!',['?',','],'Nina mostra susto.'],['Caio','O ônibus passa às sete horas___','.',['?',','],'Caio dá uma informação.'],['Léo','Quantos anos você tem___','?',['.',','],'É uma pergunta.'],['Ana','Viva, ganhamos o jogo___','!',['?',','],'Ana mostra alegria.'],['Bia','Meu gato dorme na caixa___','.',['?',','],'Bia conta uma coisa.'],['Davi','Por que o céu é azul___','?',['.',','],'Davi quer saber o motivo.']
  ],{q:'Que sinal termina a fala?',q4:'O sinal destacado está errado. Qual é o certo?'});

  const vir3p = mista(a,3,'vir3p','Vírgula em listas','EF04LP05, EF03LP07',[
    ['A vírgula separa a lista','Quando falamos vários itens, a vírgula separa um do outro.',['','Comprei banana, pera e uva.']],
    ['Antes do último, vem o E','Antes do último item, usamos E no lugar da vírgula.',['banana','pera','uva']],
    ['No endereço e na data','A vírgula separa a rua do número, e a cidade da data.',['casa','Rua das Flores, 25']]
  ],()=>[
    lacuna(a,3,'','','',[],[
      ['fruta','Comprei maçã___ pera e uva.',',',['.','?'],'A vírgula separa os itens da lista.'],['gato','Vi um gato___ um pato e um sapo.',',',['.','!'],'A vírgula separa os itens da lista.'],['caixa','Na caixa há fita___ cola e papel.',',',['.','?'],'A vírgula separa os itens da lista.'],['casa','Moro na Rua do Sol___ 120.',',',['.','!'],'A vírgula separa a rua do número.'],['calendario','Recife___ 5 de maio.',',',['.','?'],'A vírgula separa a cidade da data.'],['Léo','Jogo bola___ peteca e dominó.',',',['.','?'],'A vírgula separa os itens da lista.'],['Nina','Quero suco___ pão e queijo.',',',['!','?'],'A vírgula separa os itens da lista.']
    ],{q:'Que sinal falta na frase?'}),
    classes(a,3,'','','',{'certa':'a vírgula separa os itens, e o E vem antes do último','errada':'a vírgula está fora do lugar ou faltando'},[
      ['fruta','Comi uva, pera e maçã.','certa'],['gato','Vi gato, pato e sapo.','certa'],['livro','Levei livro, lápis e régua.','certa'],['flor','Plantei rosa, cravo e margarida.','certa'],['Bia','Ana, Bia e Léo chegaram.','certa'],
      ['bola','Levei, bola pipa e corda.','errada'],['peixe','Vi peixe polvo, e tubarão.','errada'],['pão','Comprei pão leite, e ovo.','errada'],['sapo','Desenhei, sapo cobra e rã.','errada'],['carro','Vi carro trem, e navio.','errada']
    ],{q:'A vírgula desta frase está certa ou errada?',g:'Em qual frase a vírgula está {}?',n:'Só em uma frase a vírgula não está {}. Qual?'})
  ],[0,0,1,1]);

  const afn3p = classes(a,3,'afn3p','Afirmativa e negativa','EF03LP07',{
    'afirmativa':'diz que algo é ou acontece','negativa':'diz que algo não é ou não acontece'
  },[
    ['gato','O gato dorme na caixa.','afirmativa'],['regar','Davi rega as plantas.','afirmativa'],['sol','Hoje faz sol.','afirmativa'],['ler','Ana leu o livro todo.','afirmativa'],['cachorro','O cachorro latiu à noite.','afirmativa'],['bolo','O bolo ficou pronto.','afirmativa'],
    ['chuva','Hoje não choveu.','negativa'],['peixe','O peixe não vive fora da água.','negativa'],['mala','Ninguém abriu a mala.','negativa'],['tomate','Bia nunca comeu tomate.','negativa'],['bola','Léo não achou a bola.','negativa'],['caixa','Não há nada na caixa.','negativa']
  ],{q:'Esta frase é afirmativa ou negativa?',g:'Qual destas frases é {}?',n:'Só uma frase não é {}. Qual?'});

  const exi3p = classes(a,3,'exi3p','Exclamar ou perguntar','EF03LP07',{
    'interrogativa':'faz uma pergunta e termina com ponto de interrogação','exclamativa':'mostra emoção e termina com ponto de exclamação','declarativa':'conta alguma coisa e termina com ponto final'
  },[
    ['pipa','Quem fez esta pipa?','interrogativa'],['cachorro','Onde o cachorro dorme?','interrogativa'],['livro','Você já leu este livro?','interrogativa'],['peixe','Como o peixe respira?','interrogativa'],
    ['flor','Que flor cheirosa!','exclamativa'],['aranha','Socorro, uma aranha!','exclamativa'],['bolo','Que delícia de bolo!','exclamativa'],['foguete','Uau, que foguete alto!','exclamativa'],
    ['trem','O trem chegou cedo.','declarativa'],['galinha','A galinha botou um ovo.','declarativa'],['lua','A Lua apareceu no céu.','declarativa'],['sapo','O sapo pulou na lagoa.','declarativa']
  ],{q:'Que tipo de frase é esta?',g:'Qual destas frases é {}?',n:'Só uma frase não é {}. Qual?'});
  MOD(3,'Módulo 3 · Frases e pontuação',[pon3p,vir3p,afn3p,exi3p],'por');

  /* ---------- Módulo 4 · Ortografia I ---------- */
  const lu3p = grafia(a,4,'lu3p','L ou U no fim da sílaba','EF35LP13',[
    ['O mesmo som','No fim da sílaba, L e U têm o mesmo som. É preciso observar e guardar a escrita.',['anel','chapéu']],
    ['Uma dica','Pense em uma palavra da família: sol vem com L, como em solar; funil, como em afunilar.',['sol','funil']]
  ],[['anel','el',['eu','éu']],['funil','il',['iu','io']],['sol:o sol','ol',['ou','or']],['pulga','ul',['ou','ol']],['alface','al',['au','ao']],['sal','al',['au','ao'],'Vovô pôs ___ na comida.'],['chapéu','éu',['él','el']],['degrau','au',['al','ao']],['mel','el',['eu','éu'],'A abelha faz ___.'],['golfinho','ol',['ou','or']],['polvo','ol',['ou','or']]]);

  const gue3p = grafia(a,4,'gue3p','GA, GO, GU, GUE, GUI','EF03LP01',[
    ['GA, GO e GU','Antes de A, O e U, a letra G já tem o som de gato.',['gato','golfinho']],
    ['GUE e GUI','Antes de E e I, colocamos um U para o som continuar igual.',['foguete','guitarra']],
    ['GE e GI','Sem o U, o som muda e fica igual ao de J.',['gelo','girafa']]
  ],[['gato','ga',['gua','ja']],['golfinho','go',['guo','jo']],['foguete','gue',['ge','je']],['guitarra','gui',['gi','ji']],['gelo','ge',['gue','je']],['girafa','gi',['gui','ji']],['formiga','ga',['gua','ja']],['galinha','ga',['gua','ja']],['fogo','go',['guo','jo']],['geladeira','ge',['gue','je']],['pulga','ga',['gua','ja']],['formigueiro','gue',['ge','je']]]);

  const h3p = grafia(a,4,'h3p','H inicial e LH','EF35LP13, EF03LP03',[
    ['O H no começo é mudo','No começo da palavra, o H não tem som, mas precisa ser escrito.',['helicóptero','hipopótamo']],
    ['LH faz um som só','Com L antes, o H forma o dígrafo LH.',['folha','coelho','milho']]
  ],[['helicóptero','he',['e','é']],['hipopótamo','hi',['i','í']],['horta','ho',['o','ó']],['folha','lh',['l','li']],['coelho','lh',['l','li']],['milho','lh',['l','li']],['abelha','lh',['l','li']],['rolha','lh',['l','li']],['colher','lh',['l','li']],['orelha','lh',['l','li']],['espelho','lh',['l','li']]]);

  const xch3p = grafia(a,4,'xch3p','X ou CH','EF35LP13',[
    ['O mesmo som','X e CH podem ter o mesmo som. É preciso guardar a escrita de cada palavra.',['xícara','chave']],
    ['Uma dica','Depois de EI e AI, quase sempre usamos X.',['peixe','caixa']]
  ],[['xícara','x',['ch','s']],['xadrez','x',['ch','s']],['peixe','x',['ch','s']],['caixa','x',['ch','ss']],['lixeira','x',['ch','ss']],['chave','ch',['x','s']],['chinelo','ch',['x','s']],['chuva','ch',['x','s']],['cachorro','ch',['x','ss']],['chapéu','ch',['x','s']],['concha','ch',['x','ss']]]);
  MOD(3,'Módulo 4 · Ortografia I',[lu3p,gue3p,h3p,xch3p],'por');

  /* ---------- Módulo 5 · Acento e artigo ---------- */
  const ace3p = grafia(a,5,'ace3p','Acento agudo e circunflexo','EF03LP04',[
    ['Acento agudo','Marca a sílaba forte e deixa a vogal com som aberto.',['jacaré','dominó']],
    ['Acento circunflexo','Marca a sílaba forte e deixa a vogal com som fechado.',['bebê','lâmpada']],
    ['Oxítonas','Quando a palavra termina em A, E ou O e a última sílaba é a mais forte, ela leva acento.',['jacaré','bebê','dominó']]
  ],[['jacaré','é',['e','ê']],['dominó','ó',['o','ô']],['bebê','ê',['e','é']],['lâmpada','â',['a','á']],['pássaro','á',['a','â']],['xícara','í',['i','î']],['árvore','á',['a','â']],['oculos:os óculos','ó',['o','ô'],'Vovô usa ___ para ler.'],['chapéu','é',['e','ê']],['hipopótamo','ó',['o','ô']],['helicóptero','ó',['o','ô']],['açúcar','ú',['u','û'],'O bolo leva ___.']]);

  const til3p = forma(a,5,'til3p','Til e plural de -ão','EF03LP01',[
    ['O til','O til mostra que o som sai pela boca e pelo nariz ao mesmo tempo.',['pão','leão','maçã']],
    ['Plural de -ão','A maioria vira -ões: leão, leões. Algumas viram -ães: pão, pães. Outras viram -ãos: mão, mãos.',['leões','aviões']]
  ],{q:'Qual é o plural de “{}”?',inv:'“{}” é o plural de qual palavra?',ok:'Um {a}, mais de um: {b}.'},[
    ['leão','leão','leões',['leãos','leães'],'Dois ___ dormem na sombra.'],['avião','avião','aviões',['aviãos','aviães'],'Três ___ cruzaram o céu.'],['pão','pão','pães',['pãos','pões'],'Vovô comprou seis ___.'],['coração','coração','corações',['coraçãos','coraçães'],'Bia desenhou dois ___.'],['limão','limão','limões',['limãos','limães'],'O suco leva três ___.'],['cachorro','cão','cães',['cãos','cões'],'Os ___ latiram à noite.'],['balao','balão','balões',['balãos','balães'],'A festa tem vinte ___.'],['dragão','dragão','dragões',['dragãos','dragães'],'O livro fala de dois ___.'],['botijao','botijão','botijões',['botijãos','botijães'],'Há dois ___ de gás no depósito.'],['tubarao','tubarão','tubarões',['tubarãos','tubarães'],'Vimos dois ___ no aquário.']
  ]);

  const art3p = mista(a,5,'art3p','Artigos','EF03LP08',[
    ['Palavrinhas antes do nome','O, A, OS, AS, UM, UMA, UNS e UMAS são artigos. Eles vêm antes do substantivo.',['gato:o gato','bola:uma bola']],
    ['Definido','O, A, OS e AS falam de algo que já conhecemos.',['Bia','O gato fugiu! (O meu gato.)']],
    ['Indefinido','UM, UMA, UNS e UMAS falam de um qualquer.',['Bia','Um gato fugiu! (Não sei qual.)']]
  ],()=>[
    lacuna(a,5,'','','',[],[
      ['bola','___ bola rolou na calçada.','A',['O','Os'],'“Bola” é feminino e está no singular.'],['gato','___ gato subiu no muro.','O',['A','As'],'“Gato” é masculino e está no singular.'],['leões','___ leões dormem.','Os',['O','As'],'“Leões” é masculino e está no plural.'],['flor','Colhi ___ flor.','uma',['um','uns'],'“Flor” é feminino e está no singular.'],['sapo','Vi ___ sapo na lagoa.','um',['uma','umas'],'“Sapo” é masculino e está no singular.'],['borboleta','___ borboletas voaram.','As',['Os','A'],'“Borboletas” é feminino e está no plural.'],['aviões','___ aviões pousaram.','Os',['As','O'],'“Aviões” é masculino e está no plural.'],['chave','Perdi ___ chave da porta.','a',['o','os'],'“Chave” é feminino e está no singular.'],['pão','Comi ___ pão quente.','um',['uma','umas'],'“Pão” é masculino e está no singular.']
    ],{q:'Que artigo completa a frase?'}),
    classes(a,5,'','','',{'artigo definido':'fala de algo que já conhecemos: o, a, os, as','artigo indefinido':'fala de um qualquer: um, uma, uns, umas'},[
      ['bola','*A* bola é da Bia.','artigo definido'],['trem','*O* trem das oito partiu.','artigo definido'],['leões','*Os* leões do circo dormem.','artigo definido'],['chave','Achei *a* chave da minha casa.','artigo definido'],
      ['pato','*Um* pato qualquer passou.','artigo indefinido'],['flor','Quero *uma* flor, pode ser qualquer uma.','artigo indefinido'],['carro','*Uns* carros buzinaram ao longe.','artigo indefinido'],['caixa','Preciso de *uma* caixa vazia.','artigo indefinido']
    ],{q:'{}',g:'Em qual frase a palavra destacada é {}?',n:'Só em uma frase a palavra destacada não é {}. Qual?'})
  ]);

  const sz3p = lacuna(a,5,'sz3p','AS, ES, IS ou AZ, EZ, IZ','EF35LP13',[
    ['O mesmo som no fim','No fim da palavra, S e Z têm o mesmo som.',['nariz','oculos:os óculos']],
    ['Uma dica','Pense na família: nariz, narizes, narigudo; raiz, raízes; feliz, felizes. No plural, o Z aparece.',['nariz','raiz','xadrez']]
  ],[
    ['nariz','O palhaço tem um ___ vermelho.','nariz',['naris','narís'],'O plural é narizes, com Z.'],['raiz','A ___ da planta fica na terra.','raiz',['rais','raís'],'O plural é raízes, com Z.'],['xadrez','Ana joga ___ com o vovô.','xadrez',['xadres','xadrês'],'A palavra xadrez termina com Z.'],['Bia','Estou muito ___ hoje!','feliz',['felis','felís'],'O plural é felizes, com Z.'],['lanterna','A lanterna faz ___ no escuro.','luz',['lus','lús'],'O plural é luzes, com Z.'],['porta','O gato ficou ___ da porta.','atrás',['atraz','atraiz'],'A palavra atrás termina com S.'],['calendario','O ano tem doze meses. Este é o ___ de maio.','mês',['mez','mêz'],'A palavra mês termina com S.'],['lápis','Escrevo com um ___.','lápis',['lápiz','lapiz'],'A palavra lápis termina com S.'],['copo','Ganhei ___ copos novos.','dez',['des','déis'],'O número dez termina com Z.'],['pato','Vi ___ patos no lago.','três',['trez','trêz'],'O número três termina com S.'],['pombo','A pomba branca é símbolo da ___.','paz',['pas','pás'],'A palavra paz termina com Z.']
  ]);
  MOD(3,'Módulo 5 · Acento e artigo',[ace3p,til3p,art3p,sz3p],'por');

  /* ---------- Módulo 6 · Substantivo ---------- */
  const pc3p = classes(a,6,'pc3p','Próprio e comum','EF03LP08',{
    'substantivo próprio':'nome só daquela pessoa, bicho ou lugar, com letra maiúscula','substantivo comum':'nome de qualquer coisa do mesmo tipo, com letra minúscula'
  },[
    ['cachorro','O cachorro se chama *Pingo*.','substantivo próprio'],['Ana','*Ana* gosta de ler.','substantivo próprio'],['bandeira','Eu moro no *Brasil*.','substantivo próprio'],['praia','Fomos à praia em *Salvador*.','substantivo próprio'],['gato','O nome do gato é *Mingau*.','substantivo próprio'],
    ['bola','A *bola* rolou na rua.','substantivo comum'],['livro','Li um *livro* de aventura.','substantivo comum'],['cidade','A *cidade* tem muitos prédios.','substantivo comum'],['peixe','O *peixe* nada no aquário.','substantivo comum'],['árvore','A *árvore* deu sombra.','substantivo comum']],
    {q:'A palavra destacada é substantivo próprio ou comum?',g:'Em qual frase a palavra destacada é {}?',n:'Só em uma frase a palavra destacada não é {}. Qual?'});

  const col3p = forma(a,6,'col3p','Coletivos','EF35LP12',[
    ['Uma palavra para o grupo todo','O coletivo está no singular, mas fala de muitos.',['peixe:muitos peixes: cardume']],
    ['Veja outros','Muitas abelhas: enxame. Muitas ovelhas: rebanho. Muitos lobos: alcateia.',['abelha:enxame','ovelha:rebanho','lobo:alcateia']]
  ],{q:'Que nome damos a um grupo de {}?',inv:'{} é um grupo de quê?',ok:'Um grupo de {a} é {b}.',base:false},[
    ['peixe','peixes','cardume',['enxame','rebanho','alcateia'],'O barco passou por um ___ de sardinhas.'],['abelha','abelhas','enxame',['cardume','rebanho','matilha'],'Um ___ voou perto da colmeia.'],['ovelha','ovelhas','rebanho',['cardume','enxame','biblioteca'],'O pastor cuida do ___ de ovelhas.'],['lobo','lobos','alcateia',['cardume','ramalhete','rebanho'],'A ___ de lobos uivou à noite.'],['cachorro','cães','matilha',['enxame','cardume','constelação'],'Uma ___ de cães correu pelo campo.'],['flor','flores','ramalhete',['cardume','pomar','matilha'],'A noiva levou um ___ de rosas.'],['estrela','estrelas','constelação',['enxame','frota','rebanho'],'O Cruzeiro do Sul é uma ___.'],['livro','livros','biblioteca',['pomar','cardume','frota'],'Peguei um livro na ___ da escola.'],['navio','navios','frota',['matilha','ramalhete','enxame'],'A ___ de navios saiu do porto.'],['pássaro','pássaros','bando',['cardume','biblioteca','pomar'],'Um ___ de pássaros pousou na árvore.'],['árvore','árvores frutíferas','pomar',['frota','matilha','constelação'],'Colhi laranjas no ___ do sítio.']
  ]);

  const gen3p = forma(a,6,'gen3p','Gênero','EF03LP08, EF04LP07',[
    ['Masculino e feminino','Antes do masculino cabe O; antes do feminino cabe A.',['gato:o gato','galinha:a galinha']],
    ['Às vezes a palavra muda toda','O cavalo, a égua. O boi, a vaca. O galo, a galinha.',['galo','galinha','vaca']]
  ],{q:'Qual é o feminino de “{}”?',inv:'“{}” é o feminino de qual palavra?',ok:'O feminino de “{a}” é “{b}”.'},[
    ['gato','gato','gata',['gatos','gatinho'],'A ___ teve quatro filhotes.'],['leão','leão','leoa',['leona','leões'],'A ___ caça para os filhotes.'],['cavalo','cavalo','égua',['cavala','cavalos'],'A ___ corre ao lado do potro.'],['galo','galo','galinha',['gala','galos'],'A ___ botou um ovo.'],['vaca','boi','vaca',['boia','bois'],'A ___ dá leite.'],['ovelha','carneiro','ovelha',['carneira','carneiros'],'A lã veio da ___.'],['cachorro','cachorro','cachorra',['cachorrão','cachorros'],'A ___ cuida dos filhotes.'],['Vovô','avô','avó',['avôs','ava'],'Minha ___ conta histórias.'],['Médica','médico','médica',['médicos','medicina'],'A ___ examinou a garganta de Nina.'],['Profa','professor','professora',['professores','professoria'],'A ___ leu um poema.'],['mãe','pai','mãe',['paia','pais'],'Minha ___ chegou do trabalho.']
  ]);

  const grn3p = classes(a,6,'grn3p','Número e grau','EF02LP11, EF03LP10',{
    'plural':'mais de um, como gatos','diminutivo':'tamanho pequeno ou carinho, como gatinho','aumentativo':'tamanho grande, como gatão'
  },[
    ['gato','gatos','plural'],['flor','flores','plural'],['pão','pães','plural'],['leões','leões','plural'],
    ['pato','patinho','diminutivo'],['pão','pãozinho','diminutivo'],['casa','casinha','diminutivo'],['flor','florzinha','diminutivo'],
    ['gato','gatão','aumentativo'],['casa','casarão','aumentativo'],['carro','carrão','aumentativo'],['peixe','peixão','aumentativo']],
    {q:'A palavra “{}” está em qual forma?',g:'Qual palavra está no {}?',n:'Só uma palavra não está no {}. Qual?'},{pal:1});
  MOD(3,'Módulo 6 · Substantivo',[pc3p,col3p,gen3p,grn3p],'por');

  /* ---------- Módulo 7 · Palavras que qualificam ---------- */
  const par = (q,ok,bncc,id,title,m,regras,linhas,inv) => forma(a,m,id,title,bncc,regras,{q,ok,inv,base:false},linhas);
  const sin3p = mista(a,7,'sin3p','Sinônimo e antônimo','EF02LP10, EF35LP12',[
    ['Sinônimo','Palavras de sentido parecido são sinônimos: alegre e feliz.',['Bia','Estou alegre. Estou feliz.']],
    ['Antônimo','Palavras de sentido contrário são antônimos: quente e frio.',['fogo:quente','gelo:frio']]
  ],()=>[
    par('Qual palavra tem sentido parecido com “{}”?','“{a}” e “{b}” são sinônimos.','','','',7,[],[
      ['Bia','alegre','feliz',['triste','brava','cansada'],'Bia ficou ___ com o presente.'],['cavalo','veloz','rápido',['lento','parado','pesado'],'O cavalo é ___ e ganhou a corrida.'],['elefante','enorme','gigante',['pequeno','magro','leve'],'O elefante é ___.'],['flor','bela','bonita',['feia','suja','velha'],'Que flor ___!'],['casa','lar','moradia',['rua','escola','estrada'],'Esta casa é a ___ da família.'],['Léo','começar','iniciar',['terminar','parar','perder'],'Vamos ___ o jogo!'],['correr','depressa','rapidamente',['devagar','nunca','longe'],'Léo corre ___.'],['caixa','achar','encontrar',['perder','esconder','jogar'],'Quero ___ a caixa de lápis.']],'“{}” tem sentido parecido com qual palavra?'),
    par('Qual palavra tem o sentido contrário de “{}”?','“{a}” e “{b}” são antônimos.','','','',7,[],[
      ['fogo','quente','frio',['morno','aceso','claro'],'O fogo é quente, e o gelo é ___.'],['elefante','grande','pequeno',['enorme','alto','largo'],'O elefante é grande, e o rato é ___.'],['tartaruga','lento','rápido',['calmo','parado','baixo'],'A tartaruga é lenta, e o cavalo é ___.'],['girafa','alto','baixo',['comprido','magro','grande'],'O muro não é alto, é ___.'],['porta','abrir','fechar',['empurrar','bater','entrar'],'Entrou vento. Vou ___ a porta.'],['dia_claro','dia','noite',['manhã','tarde','sol'],'O Sol se pôs e chegou a ___.'],['copo','cheio','vazio',['fundo','limpo','molhado'],'Bebi toda a água, e o copo ficou ___.'],['toalha','molhado','seco',['úmido','limpo','sujo'],'Ficou no Sol e agora está ___.'],['mala','leve','pesado',['macio','fino','novo'],'Não consigo carregar: o pacote é muito ___.']],'“{}” tem o sentido contrário de qual palavra?')
  ],['x','x','x','x']);

  const adj3p = toca(a,7,'adj3p','Adjetivo','EF03LP09',[
    ['Como é?','O adjetivo diz como é uma pessoa, um bicho ou uma coisa.',['bola','A bola *vermelha* rolou.']],
    ['Encontre o adjetivo','Pergunte: como é o gato? O gato é curioso. “Curioso” é o adjetivo.',['gato','O gato *curioso* entrou na caixa.']]
  ],{p:'Toque no adjetivo da frase.',alvo:'um adjetivo',um:'um adjetivo',exp:'O adjetivo responde: como é?',ok:'“{}” diz como é.',fora:['mesa','correr','ontem','porta','cantar','aqui']},[
    ['bola','A bola é *leve*.'],['gelo','O gelo é *frio*.'],['girafa','A girafa é *alta*.'],['limão','O limão é *azedo*.'],['gato','O gato *curioso* entrou na caixa.'],['flor','Colhi uma flor *cheirosa* no jardim.'],['tartaruga','A tartaruga *lenta* chegou ao rio.'],['casa','Vovô mora em uma casa *antiga*.'],['sopa','A sopa *quente* está na mesa.'],['cachorro','O cachorro *bravo* latiu para o carteiro.'],['chinelo','Achei um chinelo *velho* na praia.']
  ]);

  const pro3p = mista(a,7,'pro3p','Pronome no lugar do nome','EF35LP14',[
    ['Para não repetir','O pronome entra no lugar do nome: Bia correu. Ela caiu.',['Bia','Bia correu. *Ela* caiu.']],
    ['Quem é quem','ELE: um menino ou um bicho macho. ELA: uma menina. ELES e ELAS: mais de um.',['','Ana e Léo leram. *Eles* gostaram.']],
    ['Eu e nós','EU sou quem fala. NÓS somos eu e mais alguém.',['amigos','*Nós* somos amigos.']]
  ],()=>[
    lacuna(a,7,'','','',[],[
      ['ler','Ana pegou um livro. ___ gosta de ler.','Ela',['Ele','Elas'],'“Ela” entra no lugar de Ana.'],['correr','Léo saiu cedo. ___ foi correr.','Ele',['Ela','Eles'],'“Ele” entra no lugar de Léo.'],['amigos','Bia e Caio são amigos. ___ brincam juntos.','Eles',['Elas','Ele'],'“Eles” entra no lugar de Bia e Caio.'],['galinha','A galinha botou um ovo. ___ cacarejou.','Ela',['Ele','Eles'],'“Ela” entra no lugar da galinha.'],['leões','Os leões comeram. ___ foram dormir.','Eles',['Ele','Elas'],'“Eles” entra no lugar dos leões.'],['flor','As flores abriram. ___ são amarelas.','Elas',['Eles','Ela'],'“Elas” entra no lugar das flores.'],['regar','Davi molhou o jardim. ___ cuida das plantas.','Ele',['Ela','Elas'],'“Ele” entra no lugar de Davi.'],['Nina','Meu irmão e eu chegamos. ___ trouxemos o bolo.','Nós',['Eles','Eu'],'“Nós” é quem fala e mais alguém.'],['Caio','Meu nome é Caio. ___ gosto de música.','Eu',['Ele','Nós'],'“Eu” é quem fala.']
    ],{q:'Que pronome completa o texto?'}),
    forma(a,7,'','','',[],{q:'{}',ok:'No lugar de “{a}” usamos “{b}”.',inv:'“{}” pode entrar no lugar de quê?',base:false},[
      ['ler','Ana','ela',['ele','eles','nós'],'Ana leu o livro. Depois, ___ dormiu.'],['correr','Léo','ele',['ela','elas','nós'],'Léo correu tanto que ___ cansou.'],['amigos','Bia e Caio','eles',['elas','ele','eu'],'Bia e Caio riram porque ___ são amigos.'],['Nina','minha irmã e eu','nós',['elas','ela','eles'],'Minha irmã e eu saímos, e ___ voltamos tarde.'],['borboleta','as borboletas','elas',['eles','ela','nós'],'As borboletas pousaram, e ___ descansaram.']])
  ],[0,0,1,0]);

  const sz23p = grafia(a,7,'sz23p','S com som de Z, -ESA e -EZA','EF03LP01, EF35LP13',[
    ['S entre vogais','Quando o S fica entre duas vogais, ele tem som de Z.',['casa','rosa','mesa']],
    ['Mas algumas têm Z','Outras palavras com o mesmo som se escrevem com Z.',['buzina','cozinhar','zebra']]
  ],[['casa','s',['z','ss'],'A ___ tem janela azul.'],['rosa','s',['z','ss']],['mesa','sa',['za','ssa'],'O prato está na ___.'],['blusa','sa',['za','ssa']],['casaco','s',['z','ss']],['buzina','z',['s','ss'],'O motorista tocou a ___.'],['cozinhar','z',['s','ss'],'Vovô gosta de ___.'],['casulo','s',['z','ss']],['vaso_barro:o vaso','so',['zo','sso']],['jardim:a beleza','eza',['esa','essa'],'A ___ do jardim encantou a turma.'],['princesa:a princesa','esa',['eza','essa']]]);
  MOD(3,'Módulo 7 · Palavras que qualificam',[sin3p,adj3p,pro3p,sz23p],'por');

  /* ---------- Módulo 8 · Verbo ---------- */
  const ver3p = toca(a,8,'ver3p','Verbo: ação ou fenômeno','EF03LP08',[
    ['O que acontece?','O verbo mostra uma ação, um estado ou um fenômeno da natureza.',['correr','Léo *corre* no parque.']],
    ['Fenômeno da natureza','Chover, ventar, trovejar e nevar também são verbos.',['chuva','*Choveu* a noite toda.']]
  ],{p:'Toque no verbo da frase.',alvo:'um verbo',um:'um verbo',exp:'O verbo mostra o que alguém faz ou o que acontece.',ok:'“{}” mostra o que acontece.',fora:['bonito','mesa','casa','azul','menina','alto']},[
    ['correr','Léo *corre* muito.'],['dormir','Davi *dorme* cedo.'],['chuva','*Choveu* bastante hoje.'],['trovao','*Trovejou* ontem à noite.'],['regar','Davi *rega* as plantas do jardim.'],['ler','Ana *lê* um livro de aventura.'],['cozinhar','Vovô *prepara* a sopa do almoço.'],['sapo','O sapo *pula* na lagoa.'],['varrer','Léo *varre* o chão da sala.'],['neve','*Neva* muito no inverno do Chile.'],['ouvir_musica','Caio *ouve* uma música calma.'],['vento','*Ventou* forte na praia.']
  ]);

  const tempos = [ // figura, infinitivo, quem, resto, passado, presente, futuro
    ['correr','correr','Léo','no parque','correu','corre','correrá'],['regar','regar','Davi','as plantas','regou','rega','regará'],['ler','ler','Ana','um livro','leu','lê','lerá'],['varrer','varrer','Léo','a sala','varreu','varre','varrerá'],['cozinhar','cozinhar','o vovô','o feijão','cozinhou','cozinha','cozinhará'],['ouvir_musica','ouvir','Caio','uma música','ouviu','ouve','ouvirá'],['plantar_arvore','plantar','Ana','uma árvore','plantou','planta','plantará'],['beber_agua','beber','Nina','água','bebeu','bebe','beberá'],['lavar_maos','lavar','Bia','as mãos','lavou','lava','lavará'],['escovar_dentes','escovar','Ana','os dentes','escovou','escova','escovará']];
  const verbo = (id,title,k,quando,regras,exp) => lacuna(a,8,id,title,'EF05LP05, EF03LP08',regras,tempos.map((t,i)=>{ const c=t[4+k], err=t.slice(4).filter(x=>x!==c); return [t[0],`${quando[i%quando.length]}, ${t[2]} ___ ${t[3]}.`,c,err,`${exp} Verbo ${t[1]}.`]; }),{q:'Que forma do verbo completa a frase?',q4:'O verbo destacado está no tempo errado. Qual é o certo?'});
  const pre3p = verbo('pre3p','Presente',1,['Neste momento','Todos os dias'],[
    ['Agora','O presente mostra o que acontece agora ou todos os dias.',['correr','Neste momento, Léo *corre* no parque.']],
    ['Pistas','“Agora”, “neste momento” e “todos os dias” são pistas do presente.',['regar','Todos os dias, Davi *rega* as plantas.']]
  ],'O verbo está no presente.');
  const pas3p = verbo('pas3p','Pretérito',0,['Ontem','No mês passado','Na semana passada'],[
    ['Já aconteceu','O pretérito é o passado: mostra o que já aconteceu.',['ler','Ontem, Ana *leu* um livro.']],
    ['Pistas','“Ontem”, “no mês passado” e “na semana passada” são pistas do passado.',['varrer','Na semana passada, Léo *varreu* a sala.']]
  ],'O verbo está no passado.');
  const fut3p = verbo('fut3p','Futuro',2,['Amanhã','No mês que vem','Na próxima semana'],[
    ['Ainda vai acontecer','O futuro mostra o que ainda vai acontecer.',['plantar_arvore','Amanhã, Ana *plantará* uma árvore.']],
    ['Pistas','“Amanhã”, “no mês que vem” e “na próxima semana” são pistas do futuro.',['cozinhar','Na próxima semana, o vovô *cozinhará* o feijão.']]
  ],'O verbo está no futuro.');
  MOD(3,'Módulo 8 · Verbo',[ver3p,pre3p,pas3p,fut3p],'por');

  /* ---------- Módulo 9 · Oração e ortografia II ---------- */
  const suj3p = classes(a,9,'suj3p','Sujeito e predicado','EF03LP08',{
    'sujeito':'de quem ou do que a frase fala','predicado':'o que a frase conta sobre o sujeito'
  },[
    ['gato','*O gato* dormiu na caixa.','sujeito'],['correr','*Léo* corre no parque.','sujeito'],['trem','*O trem azul* chegou cedo.','sujeito'],['amigos','*Bia e Caio* são amigos.','sujeito'],['flor','*As flores* abriram.','sujeito'],
    ['sapo','O sapo *pulou na lagoa*.','predicado'],['ler','Ana *leu um livro*.','predicado'],['foguete','O foguete *subiu bem alto*.','predicado'],['regar','Davi *regou as plantas*.','predicado'],['galinha','A galinha *botou um ovo*.','predicado']
  ],{q:'A parte destacada é o sujeito ou o predicado?',g:'Em qual frase o destaque está no {}?',n:'Só em uma frase o destaque não está no {}. Qual?'});

  const rr3p = grafia(a,9,'rr3p','R e RR','EF03LP01',[
    ['R no começo','No começo da palavra, um R só já tem som forte.',['rato','rosa']],
    ['Entre vogais','Entre vogais, um R tem som fraco e RR tem som forte.',['arara','carro']],
    ['Depois de consoante','Depois de consoante, e no fim da sílaba, usamos um R só.',['porta','formiga']]
  ],[['rato','ra',['rra','la']],['rosa','ro',['rro','lo']],['carro','rr',['r','h']],['cachorro','rr',['r','h']],['guitarra','rr',['r','h']],['arara','rar',['rrar','lar']],['girafa','ra',['rra','la']],['arroz','rr',['r','h'],'Comi ___ com feijão.'],['porta','r',['rr','l']],['formiga','r',['rr','l']],['borracha','rr',['r','h']],['cenoura','ra',['rra','la']]]);

  const xs3p = classes(a,9,'xs3p','Sons do X','EF35LP13',{
    'som de CH':'como em xícara','som de Z':'como em exame','som de CS':'como em táxi','som de S':'como em texto'
  },[
    ['xícara','*x*ícara','som de CH'],['peixe','pei*x*e','som de CH'],['xadrez','*x*adrez','som de CH'],['caixa','cai*x*a','som de CH'],
    ['exame','e*x*ame','som de Z'],['doar_roupa','e*x*emplo','som de Z'],['correr','e*x*ercício','som de Z'],
    ['táxi','tá*x*i','som de CS'],['musculo','fle*x*ão','som de CS'],['mapa','fi*x*o','som de CS'],
    ['ler','te*x*to','som de S'],['guarda_chuva','se*x*ta-feira','som de S'],['mundo','e*x*plorar','som de S']],
    {q:'Que som o X tem em “{}”?',g:'Em qual palavra o X tem {}?',n:'Só em uma palavra o X não tem {}. Qual?'},{pal:0});

  const ao3p = mista(a,9,'ao3p','Plural de -ão, QUE e QUI','EF03LP01',[
    ['Três plurais para -ão','Leão, leões. Pão, pães. Mão, mãos.',['leões','aviões']],
    ['QUE e QUI','Antes de E e I, usamos QU para manter o som de casa.',['queijo','quiabo']],
    ['CA, CO e CU','Antes de A, O e U, usamos só o C.',['casa','copo','cubo']]
  ],()=>[
    lacuna(a,9,'','','',[],[
      ['leão','Dois ___ dormiam na sombra.','leões',['leãos','leães'],'Leão, leões.'],['mao_suja','Lave as ___ antes de comer.','mãos',['mões','mães'],'Mão, mãos.'],['pão','Vovó assou seis ___.','pães',['pãos','pões'],'Pão, pães.'],['amigos','Meus dois ___ são mais velhos.','irmãos',['irmões','irmães'],'Irmão, irmãos.'],['cachorro','Os ___ latiram para a Lua.','cães',['cãos','cões'],'Cão, cães.'],['limão','Espremi três ___.','limões',['limãos','limães'],'Limão, limões.'],['caminhao_lixo','Passaram dois ___ na rua.','caminhões',['caminhãos','caminhães'],'Caminhão, caminhões.']],{q:'Que plural completa a frase?'}),
    grafia(a,9,'','','',[],[['queijo','quei',['cei','qei']],['quiabo','qui',['ci','qi']],['mosquito_aedes:o mosquito','qui',['ci','qi']],['casa','ca',['qua','ka']],['copo','co',['quo','ko']],['cubo','cu',['qu','ku']],['macaco','ca',['qua','ka']],['cobra','co',['quo','ko']],['esqueleto:o esqueleto','que',['ce','qe']]])
  ],[0,1,'x','x']);
  MOD(3,'Módulo 9 · Oração e ortografia II',[suj3p,rr3p,xs3p,ao3p],'por');
});

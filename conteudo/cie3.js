/* Ciências · 3º ano. Ordem e IDs: docs/PLANO-CIENCIAS.md, seção 5. */
window.TRILHA_CONTEUDO.push(api=>{
  const {MOD,CIE}=api,ano=3;
  const C=(...a)=>CIE.conceitos(ano,...a), K=(...a)=>CIE.classifica(ano,...a), P=(...a)=>CIE.preve(ano,...a), S=(...a)=>CIE.sequencia(ano,...a), T=(...a)=>CIE.toque(ano,...a);

  const vib3c=P(1,'vib3c','O som vem da vibração','EF03CI01',[
    ['tambor:','Léo bate no tambor e a pele treme.','Ouvimos um som',['A pele vira luz','Tudo fica em silêncio'],'A pele do tambor vibra e faz o ar vibrar.'],
    ['corda_vibrando:','Nina puxa e solta uma corda bem esticada.','A corda vibra e faz som',['A corda some','A corda fica molhada'],'Corda esticada vibra quando é puxada.'],
    ['regua_vibrando:','Davi prende a régua na mesa e solta a ponta.','A ponta treme e faz som',['A ponta esquenta','A régua vira ímã'],'A ponta solta da régua vibra depressa.'],
    ['garganta:','Ana põe a mão no pescoço e fala alto.','Ela sente o pescoço tremer',['Ela sente cheiro','O pescoço cresce'],'As pregas vocais vibram quando falamos.'],
    ['sino:','Caio toca o sino e segura o metal com a mão.','O som para',['O som fica mais forte','O sino acende'],'Sem vibração não há som.'],
    ['violao:','Bia toca as cordas do violão.','As cordas vibram e fazem música',['As cordas viram ar','O violão fica sem peso'],'O som do violão nasce nas cordas.']]);
  const alt3c=K(1,'alt3c','Forte, fraco, agudo e grave','EF03CI01',
    {'forte':'som de volume alto','fraco':'som de volume baixo','agudo':'som fino','grave':'som grosso'},
    [['grito:o grito','forte'],['buzina:a buzina','forte'],['som_alto_perto:a caixa de som no máximo','forte'],['sussurro:o cochicho','fraco'],['bebe_dormindo:a respiração do bebê','fraco'],['folhas_caindo:a folha caindo','fraco'],
     ['apito:o apito','agudo'],['pintinho:o piado do pintinho','agudo'],['violino:a nota fina do violino','agudo'],['trovao:o trovão','grave'],['leão:o rugido do leão','grave'],['tambor:o tambor grande','grave']],
    {q:'Como é mais fácil descrever o som: {}?',g:'Qual destes sons é {}?',n:'Só um não é um som {}. Qual?'});
  const fon3c=K(1,'fon3c','De onde vem o som','EF03CI01',
    {'de instrumento':'a pessoa toca para fazer música','da natureza':'vem de um bicho, da chuva ou do vento','de aparelho':'usa energia elétrica para fazer som'},
    [['violao:o violão','de instrumento'],['tambor:o tambor','de instrumento'],['violino','de instrumento'],['apito:o apito','de instrumento'],['pássaro:o canto do pássaro','da natureza'],['trovao:o trovão','da natureza'],['chuva:a chuva no telhado','da natureza'],['sapo:o coaxar do sapo','da natureza'],
     ['rádio','de aparelho'],['caixa_som:a caixa de som','de aparelho'],['celular:o toque do celular','de aparelho']],
    {q:'De onde vem este som: {}?',g:'Qual destes sons vem {}?',n:'Só um som não vem {}. Qual?'});
  const ouv3c=CIE.visual(ano,1,'ouv3c','Cuidar da audição','EF03CI03','O que protege a audição?','O que prejudica a audição?',
    ['fone_baixo:ouvir fone em volume baixo','longe_som:ficar longe da caixa de som','protetor_ouvido:usar protetor no barulho','ler:descansar em silêncio'],['fone_max:ouvir fone no máximo','som_alto_perto:ficar perto da caixa de som'],
    'Som baixo e pausas protegem os ouvidos.',{sim:'O que protege',nao:'O que prejudica',porque:'Som muito alto machuca o ouvido, e a perda pode ser para sempre.'});
  MOD(ano,'Módulo 1 · Som',[vib3c,alt3c,fon3c,ouv3c],'cie');

  const tra3c=K(2,'tra3c','A luz atravessa?','EF03CI02',
    {'transparente':'a luz passa e vemos tudo do outro lado','translúcido':'a luz passa, mas a imagem fica embaçada','opaco':'a luz não passa'},
    [['vidro_janela:o vidro da janela','transparente'],['copo:o copo com água','transparente'],['aquário','transparente'],['oculos:a lente dos óculos','transparente'],['papel_vegetal:o papel vegetal','translúcido'],['vidro_fosco:o vidro fosco do banheiro','translúcido'],
     ['madeira','opaco'],['caixa:a caixa de papelão','opaco'],['tijolo','opaco'],['lata','opaco'],['livro','opaco']],
    {q:'{}: a luz atravessa?',g:'Qual destes é {}?',n:'Só um não é {}. Qual?'});
  const esp3c=P(2,'esp3c','Espelho e sombra','EF03CI02',[
    ['espelho_luz:','A luz da lanterna bate no espelho.','A luz volta',['A luz atravessa o espelho','A luz vira som'],'O espelho reflete a luz.'],
    ['sombra_parede:','Uma bola fica entre a lanterna e a parede.','Aparece uma sombra',['A parede some','A bola acende'],'A bola é opaca e tampa a luz.'],
    ['lanterna_vidro:','A lanterna ilumina um vidro limpo.','A luz passa pelo vidro',['Surge uma sombra escura','O vidro faz barulho'],'O vidro limpo é transparente.'],
    ['espelho:','Ana olha para o espelho.','Ela vê a própria imagem',['Ela vê o outro lado da parede','Ela não vê nada'],'O espelho devolve a luz que sai de nós.'],
    ['ceu_escuro:','Acabou a luz do quarto à noite.','Fica difícil enxergar',['As cores ficam mais fortes','Os objetos brilham'],'Precisamos de luz para enxergar.'],
    ['sombra_arvore:','No Sol forte, Caio fica embaixo da árvore.','Ele fica na sombra',['Ele fica mais iluminado','A árvore some'],'As folhas da árvore tampam a luz do Sol.']]);
  const vis3c=CIE.visual(ano,2,'vis3c','Cuidar da visão','EF03CI03','O que protege os olhos?','O que prejudica os olhos?',
    ['ler_claro:ler com boa luz','tela_longe:ficar longe da tela','pausa_tela:fazer pausa das telas','oculos:usar óculos quando precisa'],['olhar_sol:olhar direto para o Sol','tela_perto:ficar grudado na tela','ler_escuro:ler no escuro'],
    'Boa luz, distância da tela e pausas ajudam os olhos.',{sim:'O que protege',nao:'O que prejudica',porque:'Olhar para o Sol queima os olhos. Tela muito perto cansa a vista.'});
  const som3c=C(2,'som3c','Como se forma a sombra','EF03CI02',[
    ['sombra_arvore:a sombra','a parte escura que aparece quando algo tampa a luz','No Sol, a árvore deixa uma mancha escura no chão.'],
    ['lanterna:a fonte de luz','aquilo que produz luz','O Sol, a vela e a lanterna são exemplos.'],
    ['caixa:o objeto opaco','o objeto que não deixa a luz passar','Uma caixa de papelão tampa toda a luz.'],
    ['espelho_luz:o reflexo','a volta da luz que bate no espelho','A luz bateu no espelho e mudou de direção.'],
    ['copo:o objeto transparente','o objeto que deixa a luz passar inteira','Vemos tudo do outro lado do copo com água.']]);
  MOD(ano,'Módulo 2 · Luz',[tra3c,esp3c,vis3c,som3c],'cie');

  const VERT={'mamífero':'tem pelos e mama quando é filhote','ave':'tem penas, asas e bico','réptil':'tem escamas secas ou casco','anfíbio':'tem a pele úmida e vive na água e na terra','peixe':'tem nadadeiras e respira na água'};
  const ani3c=K(3,'ani3c','Grupos de vertebrados','EF03CI06',VERT,
    [['cachorro','mamífero'],['baleia','mamífero'],['morcego','mamífero'],['golfinho','mamífero'],['galinha','ave'],['pinguim','ave'],['tucano','ave'],['pombo','ave'],['jacaré','réptil'],['cobra','réptil'],['tartaruga','réptil'],['sapo','anfíbio'],['girino:o filhote do sapo','anfíbio'],['tubarao','peixe'],['peixe:o peixe do rio','peixe']],
    {q:'Em que grupo fica {}?',g:'Qual destes é {}?',n:'Só um não é {}. Qual?'});
  const inv3c=K(3,'inv3c','Grupos de invertebrados','EF03CI06',
    {'inseto':'tem seis pernas','aracnídeo':'tem oito pernas','anelídeo':'tem o corpo em anéis','molusco':'tem o corpo mole; alguns têm concha'},
    [['formiga','inseto'],['borboleta','inseto'],['abelha','inseto'],['joaninha','inseto'],['gafanhoto','inseto'],['aranha','aracnídeo'],['escorpiao','aracnídeo'],['minhoca','anelídeo'],['caracol','molusco'],['polvo','molusco']],
    {q:'Em que grupo fica {}?',g:'Qual destes é {}?',n:'Só um não é {}. Qual?'});
  const aqt3c=K(3,'aqt3c','Aquático ou terrestre','EF03CI04',
    {'aquático':'vive na água','terrestre':'vive na terra'},
    [['tubarao','aquático'],['golfinho','aquático'],['água-viva','aquático'],['polvo','aquático'],['baleia','aquático'],['peixe','aquático'],['cavalo','terrestre'],['onca','terrestre'],['formiga','terrestre'],['girafa','terrestre'],['galinha','terrestre'],['tatu','terrestre']],
    {q:'Onde vive {}?',g:'Qual destes animais é {}?',n:'Só um não é {}. Qual?'});
  const utn3c=C(3,'utn3c','Os animais e nós','EF03CI04',[
    ['abelha','o inseto que leva o pólen das flores e faz mel','Ela visita as flores do jardim e volta para a colmeia.'],
    ['minhoca','o animal que abre túneis e deixa a terra fofa','Ela vive na terra e ajuda a horta.'],
    ['mosquito_aedes','o inseto que passa a dengue','Ele nasce na água parada do vaso e do pneu.'],
    ['escorpiao','o animal que tem um ferrão com veneno na cauda','Ele se esconde em sapatos e em pilhas de tijolo.'],
    ['vaca','o animal criado para dar leite','Ela come capim e vive no pasto.'],
    ['sapo','o animal que come muitos mosquitos','Ele pega insetos com a língua comprida.']]);
  MOD(ano,'Módulo 3 · Animais',[ani3c,inv3c,aqt3c,utn3c],'cie');

  const cic3c=S(4,'cic3c','Ciclos de vida','EF03CI05',[['ovo_borboleta:os ovos','lagarta','casulo','borboleta'],['ovos_sapo:os ovos','girino','girino_pernas','sapo'],['ovo','pintinho','galinha']],'O animal nasce, cresce e vira adulto. Alguns mudam muito de forma.');
  const des3c=C(4,'des3c','Como nascem os filhotes','EF03CI04',[
    ['ovo:o animal ovíparo','o animal que nasce de um ovo','O pintinho quebra a casca para sair.'],
    ['cachorra_filhotes:o animal vivíparo','o animal que se forma na barriga da mãe','O filhote do cachorro nasce assim e depois mama.'],
    ['girino_pernas:a metamorfose','a grande mudança de forma durante a vida','O girino perde a cauda, ganha pernas e vira sapo.'],
    ['ninho_filhotes:o cuidado com os filhotes','a proteção que os adultos dão aos pequenos','O pássaro leva comida para o ninho.'],
    ['casulo:a crisálida','a fase em que a lagarta fica parada dentro de uma capa','Depois dela sai uma borboleta.']]);
  const equ3c=C(4,'equ3c','Equilíbrio e extinção','EF03CI04',[
    ['mata_ciliar:o habitat','o lugar onde um ser vivo mora','A mata é a casa da onça e do macaco.'],
    ['queimar_floresta:o desmatamento','a destruição das florestas','As árvores foram derrubadas e queimadas.'],
    ['cacar:a caça','a perseguição e a morte de animais','Pessoas armadas perseguiam a onça na mata.'],
    ['nao_cacar:a proteção dos animais','o cuidado para que nenhuma espécie desapareça','A lei proíbe matar e prender animais silvestres.'],
    ['abelha_flor:a polinização','a viagem do pólen de uma flor para outra','A abelha sai de uma flor e pousa em outra.'],
    ['mico-leão-dourado:o animal ameaçado','o animal que corre risco de extinção','Restam poucos micos na Mata Atlântica.']]);
  const car3c=C(4,'car3c','O que todo ser vivo faz','EF03CI04',[
    ['crescendo:o crescimento','o aumento do corpo ao longo da vida','Léo era bebê e hoje é um menino alto.'],
    ['almoco:a alimentação','a busca de energia para viver','O coelho come folhas todos os dias.'],
    ['cachorra_filhotes:a reprodução','o nascimento de novos seres da mesma espécie','A cachorra teve três filhotes.'],
    ['pulmoes:a respiração','a entrada e a saída de ar do corpo','Isso acontece até quando estamos dormindo.'],
    ['folha_seca:a morte','o fim da vida','Todo ser vivo passa por isso um dia.'],
    ['semente:o nascimento','o começo da vida','Um broto saiu da semente.']]);
  MOD(ano,'Módulo 4 · Vida dos animais',[cic3c,des3c,equ3c,car3c],'cie');

  const par3c=T(5,'par3c','Partes da planta','EF02CI06','planta',
    {raiz:'puxa a água e os sais do solo',caule:'sustenta a planta e leva a água às folhas',folha:'produz o alimento com a luz',flor:'faz a reprodução e vira fruto',fruta:'protege as sementes'},'Cada parte da planta tem uma função.');
  const rep3c=S(5,'rep3c','Da flor à nova planta','EF03CI04',['flor','fruto_semente:o fruto','semente','broto','muda:a planta jovem'],'A flor vira fruto. No fruto há sementes, e delas nascem novas plantas.');
  const fot3c=C(5,'fot3c','O que a planta precisa','EF02CI05',[
    ['planta_luz:a luz do Sol','a energia que a folha usa para fazer alimento','Por causa dela pusemos o vaso perto da janela.'],
    ['planta_agua:a água','o líquido que entra pela raiz','Quando ela falta, a planta murcha.'],
    ['vento:o ar','a mistura de gases que a folha absorve','A folha tira dele o gás carbônico.'],
    ['solo:o solo','o lugar onde a raiz se prende','A raiz tira dele os sais minerais.'],
    ['folha:a fotossíntese','a produção de alimento com luz, água e ar','Ela acontece nas folhas verdes, durante o dia.']]);
  const uso3c=K(5,'uso3c','Para que usamos as plantas','EF03CI04',
    {'alimento':'nós comemos parte da planta','material':'a planta vira objeto ou roupa','enfeite':'a planta deixa o lugar bonito'},
    [['alface','alimento'],['banana','alimento'],['cenoura','alimento'],['arroz','alimento'],['mesa:a mesa de madeira','material'],['algodao:o algodão da roupa','material'],['livro:o papel do livro','material'],['violao:o violão de madeira','material'],['rosa:a rosa no vaso','enfeite'],['jardim:as flores do jardim','enfeite'],['planta:o vasinho da sala','enfeite']],
    {q:'Para que serve {}?',g:'Qual destes serve de {}?',n:'Só um não serve de {}. Qual?'});
  MOD(ano,'Módulo 5 · Plantas',[par3c,rep3c,fot3c,uso3c],'cie');

  const for3c=C(6,'for3c','A forma da Terra','EF03CI07',[
    ['globo:o globo terrestre','o modelo redondo da Terra','Ele gira e mostra a Terra com a forma de bola.'],
    ['mapa:o mapa','o desenho plano da Terra ou de um lugar','Ele pode ser dobrado e guardado na mochila.'],
    ['continente:o continente','a grande parte de terra firme do planeta','A América do Sul fica em um deles.'],
    ['oceano:o oceano','a imensa massa de água salgada','O Atlântico banha as praias do Brasil.'],
    ['foguete:a foto do espaço','a imagem que mostra a Terra inteira e redonda','Os astronautas fizeram isso de dentro da nave.']]);
  const ceu3c=K(6,'ceu3c','O céu de dia e de noite','EF03CI08',
    {'dia':'o Sol ilumina o céu','noite':'o céu fica escuro e vemos as estrelas'},
    [['ceu_azul:o céu azul','dia'],['sombra_arvore:a sombra feita pelo Sol','dia'],['nascente:o Sol nascendo','dia'],['sol_alto:o Sol lá no alto','dia'],['cruzeiro:as constelações','noite'],['ceu_escuro:o céu escuro','noite'],['estrela:as estrelas','noite'],['morcego_noite:o morcego caçando','noite']],
    {q:'Quando vemos melhor: {}?',g:'O que vemos melhor de {}?',n:'Só um não é visto de {}. Qual?'});
  const LUA=['lua_nova','lua_crescente','lua_cheia','lua_minguante'];
  const lua3c=S(6,'lua3c','Fases da Lua','EF03CI08',LUA,'A Lua leva quase um mês para passar por todas as fases.',{ciclo:1});
  const ori3c=C(6,'ori3c','Orientação pelo Sol','EF03CI08',[
    ['nascente:o leste','o lado onde o Sol aparece de manhã','Bia acordou cedo e viu o Sol surgindo desse lado.'],
    ['poente:o oeste','o lado onde o Sol some no fim da tarde','No fim da tarde, o Sol desce desse lado.'],
    ['rosa_ventos:a rosa dos ventos','o desenho que mostra norte, sul, leste e oeste','Ela parece uma estrela no canto do mapa.'],
    ['bussola:a bússola','o instrumento que tem uma agulha que aponta o norte','O explorador olhou para a agulha antes de andar.'],
    ['casa:o ponto de referência','o lugar conhecido que ajuda a achar o caminho','“Vire à direita depois da padaria.”']]);
  MOD(ano,'Módulo 6 · Terra e céu',[for3c,ceu3c,lua3c,ori3c],'cie');

  const tso3c=C(7,'tso3c','Tipos de solo','EF03CI09',[
    ['solo_arenoso:o solo arenoso','o solo de grãos soltos, que a água atravessa depressa','É claro, parece areia de praia e seca rápido.'],
    ['solo_argiloso:o solo argiloso','o solo que segura a água e vira barro','É avermelhado e serve para fazer vasos e tijolos.'],
    ['solo_humifero:o solo humífero','o solo escuro, cheio de restos de folhas e bichos','É o melhor para plantar uma horta.'],
    ['minhoca:o húmus','o adubo natural formado por restos de plantas e animais','As minhocas ajudam a formar esse adubo.'],
    ['pedra:a rocha','a pedra que se quebra aos poucos e forma o solo','Chuva, vento e Sol quebram essa pedra durante muitos anos.']]);
  const uss3c=K(7,'uss3c','Usos do solo','EF03CI10',
    {'plantar':'as raízes crescem no solo','construir':'o solo apoia casas e ruas','extrair':'tiramos materiais do solo'},
    [['horta:fazer uma horta','plantar'],['milho:cultivar milho','plantar'],['plantar_arvore:plantar uma árvore','plantar'],['trigo:cultivar trigo','plantar'],['construcao:levantar uma casa','construir'],['estrada:abrir uma estrada','construir'],['muro:fazer um muro','construir'],['minerio:tirar minério','extrair'],['vaso_barro:tirar argila para vasos','extrair'],['pedra:tirar pedras','extrair']],
    {q:'Que uso do solo é este: {}?',g:'Qual destes é um exemplo de {}?',n:'Só um não é exemplo de {}. Qual?'});
  const rec3c=C(7,'rec3c','Recursos naturais','EF03CI10',[
    ['vento:o ar','a mistura de gases que respiramos','Ele não tem cor, mas o sentimos no vento.'],
    ['riacho:a água','o recurso que bebemos e que enche os rios','Sem ela, nenhum ser vivo sobrevive.'],
    ['solo:o solo','a camada de terra onde as plantas crescem','A horta e a floresta precisam dele.'],
    ['minerio:o subsolo','a parte que fica embaixo do solo','Dele tiramos o ferro, o ouro e o petróleo.'],
    ['mata_ciliar:a floresta','o conjunto de muitas árvores e animais','Ela protege os rios e refresca o ar.']]);
  const hum3c=CIE.visual(ano,7,'hum3c','Pessoas e natureza','EF03CI10','O que cuida da natureza?','O que prejudica a natureza?',
    ['plantar_arvore','fechar_torneira','reusar_agua','proteger_floresta','caminhao_lixo:recolher o lixo'],['oleo_rio:jogar óleo no rio','torneira_aberta','queimar_floresta','rio_poluido:jogar esgoto no rio','lixo_chao'],
    'Usar só o necessário e não poluir protege a natureza.',{sim:'O que cuida',nao:'O que prejudica',porque:'Lixo, óleo e fogo destroem a água, o solo e a vida.'});
  MOD(ano,'Módulo 7 · Solo',[tso3c,uss3c,rec3c,hum3c],'cie');

  const crp3c=T(8,'crp3c','Órgãos do corpo','EF05CI06','corpo',
    {cerebro:'comanda o corpo e guarda as lembranças',pulmoes:'recebem o ar que respiramos',coracao:'bombeia o sangue',estomago:'ajuda a digerir a comida'},'O cérebro fica na cabeça. Pulmões, coração e estômago ficam no tronco.');
  const res3c=S(8,'res3c','O caminho do ar','EF03CI03',['nariz','traqueia','bronquios','pulmoes'],'O ar entra pelo nariz e chega aos pulmões.');
  const dig3c=S(8,'dig3c','O caminho da comida','EF03CI03',['boca','esofago','estomago','intestino'],'A comida é mastigada na boca e segue até o intestino.');
  const ali3c=K(8,'ali3c','Origem dos alimentos','EF03CI03',
    {'animal':'vem de um animal','vegetal':'vem de uma planta','mineral':'vem da parte da natureza que não é viva'},
    [['leite','animal'],['ovo','animal'],['mel','animal'],['queijo','animal'],['carne','animal'],['maçã','vegetal'],['arroz','vegetal'],['alface','vegetal'],['feijao','vegetal'],['açúcar','vegetal'],['agua','mineral'],['sal','mineral']],
    {q:'Qual é a origem {de}?',g:'Qual destes tem origem {}?',n:'Só um não tem origem {}. Qual?'});
  MOD(ano,'Módulo 8 · Corpo',[crp3c,res3c,dig3c,ali3c],'cie');

  const hig3c=CIE.visual(ano,9,'hig3c','Higiene e saúde','EF03CI03','O que protege a saúde?','O que põe a saúde em risco?',
    ['lavar_maos','escovar_dentes','dormir','banho','lavar_verdura','tomar_vacina'],['comer_sujo','lixo_chao','comida_aberta','agua_suja:beber água suja','comida_estragada:comer comida estragada'],
    'Higiene, sono, vacina e comida limpa protegem a saúde.',{sim:'O que protege',nao:'O que é arriscado',porque:'Sujeira, água suja e comida estragada levam micróbios ao corpo.'});
  const ver3c=C(9,'ver3c','Vermes e prevenção','EF03CI03',[
    ['verme:a verminose','a doença causada por vermes','Eles vivem no intestino e roubam os nutrientes.'],
    ['mao_suja:a contaminação','a entrada de micróbios ou ovos de vermes no corpo','Ela acontece quando comemos com a mão suja.'],
    ['lavar_verdura:a prevenção','o cuidado que evita a doença','Lavar as mãos e os alimentos é um exemplo.'],
    ['chinelo:o uso de calçados','o cuidado que evita vermes que entram pelo pé','É importante na terra onde pode haver fezes de animais.'],
    ['Médica:o tratamento','o cuidado indicado pelo médico para curar','A doutora receitou o remédio certo.']]);
  const san3c=C(9,'san3c','Saneamento básico','EF03CI03',[
    ['agua_tratada:a água tratada','a água limpa que chega às casas pelos canos','Ela passa por limpeza antes de sair da torneira.'],
    ['esgoto:a rede de esgoto','a tubulação que leva a água suja das casas','Ela recebe a água do vaso, da pia e do banho.'],
    ['caminhao_lixo:a coleta de lixo','a retirada do lixo das ruas e das casas','O caminhão passa em dias marcados.'],
    ['bueiro:o bueiro','a abertura por onde a água da chuva escoa','Com lixo dentro dele, a rua alaga.']]);
  const agf3c=CIE.visual(ano,9,'agf3c','Água boa para beber','EF03CI03','Qual água é segura para beber?','Qual água não devemos beber?',
    ['filtro:a água do filtro','chaleira:a água fervida','agua_tratada:a água tratada','plastico:a água da garrafa fechada'],['poca:a água da poça','riacho:a água do riacho','agua_parada:a água parada','agua_suja:a água turva','rio_poluido:a água do rio poluído'],
    'Filtrar, ferver e tratar a água mata micróbios.',{sim:'Água segura',nao:'Água perigosa',porque:'Mesmo limpa por fora, a água sem tratamento pode ter micróbios.'});
  MOD(ano,'Módulo 9 · Saúde',[hig3c,ver3c,san3c,agf3c],'cie');
});

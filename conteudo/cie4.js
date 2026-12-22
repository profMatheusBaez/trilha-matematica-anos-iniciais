/* Ciências · 4º ano. Ordem e IDs: docs/PLANO-CIENCIAS.md, seção 6. */
window.TRILHA_CONTEUDO.push(api=>{
  const {MOD,CIE,D}=api,ano=4;
  const C=(...a)=>CIE.conceitos(ano,...a), K=(...a)=>CIE.classifica(ano,...a), P=(...a)=>CIE.preve(ano,...a), S=(...a)=>CIE.sequencia(ano,...a), T=(...a)=>CIE.toque(ano,...a), V=(...a)=>CIE.visual(ano,...a);

  const mis4c=V(1,'mis4c','Misturas do dia a dia','EF04CI01','Em qual mistura dá para ver as partes?','Em qual mistura não dá para ver as partes?',
    ['agua_areia:água com areia','agua_oleo:água com óleo','salada_frutas:salada de frutas','feijao:feijão com caldo','solo:terra com pedrinhas'],['agua_sal:água com sal','leite:leite','balao:o ar do balão','liquido:água com açúcar'],
    'Na água com areia, vemos a água e a areia.',{sim:'Dá para ver as partes',nao:'Parece uma coisa só',porque:'O sal e o açúcar se dissolvem: a mistura parece uma coisa só.'});
  const aqr4c=P(1,'aqr4c','Aquecer e resfriar','EF04CI02',[
    ['gelo_derretendo:','O gelo ficou fora do congelador.','Ele derrete',['Ele vira pedra','Ele fica mais duro'],'O gelo recebe calor e vira água líquida.'],
    ['congelador:','Pusemos um copo com água no congelador.','A água vira gelo',['A água ferve','A água vira vapor'],'A água perde calor e congela.'],
    ['tampa_gotas:','O vapor da panela tocou a tampa fria.','Aparecem gotinhas na tampa',['A tampa pega fogo','A tampa derrete'],'O vapor esfria e volta a ser água líquida.'],
    ['panela_quente:','A água ficou muito tempo no fogo.','Ela ferve e vira vapor',['Ela vira gelo','Ela muda de cor'],'Com muito calor, a água líquida vira vapor.'],
    ['bombom:','O chocolate ficou no Sol.','Ele amolece e derrete',['Ele congela','Ele vira fruta'],'O calor do Sol derrete o chocolate.'],
    ['roupa_leve:','A roupa molhada ficou no varal, ao Sol.','Ela seca',['Ela fica mais molhada','Ela encolhe até sumir'],'A água da roupa evapora com o calor.']]);
  const rev4c=K(1,'rev4c','Mudanças reversíveis','EF04CI03',
    {'reversível':'dá para voltar ao que era antes','irreversível':'não dá para voltar ao que era antes'},
    [['gelo_derretendo:o gelo derretendo','reversível'],['congelador:a água congelando','reversível'],['tampa_gotas:o vapor virando gotas','reversível'],['elastico:o elástico esticado','reversível'],['agua_sal:o sal dissolvido na água','reversível'],
     ['papel_queimando:o papel queimando','irreversível'],['ovo_frito:o ovo fritando','irreversível'],['bolo:o bolo assando','irreversível'],['fogo:a lenha virando cinza','irreversível'],['comida_estragada:a comida estragando','irreversível']],
    {q:'Que tipo de mudança é {}?',g:'Qual destas mudanças é {}?',n:'Só uma mudança não é {}. Qual?'});
  const est4c=K(1,'est4c','Sólido, líquido, gasoso','EF04CI02',
    {'sólido':'tem forma própria','líquido':'escorre e toma a forma do copo','gasoso':'se espalha por todo o espaço'},
    [['gelo','sólido'],['pedra','sólido'],['madeira','sólido'],['prego','sólido'],['copo:a água do copo','líquido'],['leite','líquido'],['refrigerante','líquido'],['mel','líquido'],['vapor:o vapor da panela','gasoso'],['balao:o ar do balão','gasoso'],['vento:o ar do vento','gasoso'],['botijao:o gás do botijão','gasoso']],
    {q:'Em que estado está {}?',g:'Qual destes está no estado {}?',n:'Só um não está no estado {}. Qual?'});
  MOD(ano,'Módulo 1 · Misturas e transformações',[mis4c,aqr4c,rev4c,est4c],'cie');

  const cic4c=T(2,'cic4c','O ciclo da água','EF04CI02','cicloAgua',
    {evaporacao:'transforma a água dos rios em vapor',condensacao:'transforma o vapor em gotinhas de nuvem',precipitacao:'faz a água cair como chuva',infiltracao:'leva a água para dentro do solo'},'O Sol aquece a água, ela sobe, forma nuvens e volta como chuva.',{parte:'etapa'});
  const mud4c=C(2,'mud4c','Mudanças de estado','EF04CI02',[
    ['gelo_derretendo:a fusão','a passagem do sólido para o líquido','O sorvete derreteu na mão de Bia.'],
    ['congelador:a solidificação','a passagem do líquido para o sólido','A água da forminha virou gelo.'],
    ['panela_quente:a vaporização','a passagem do líquido para o gasoso','A água da panela virou vapor.'],
    ['tampa_gotas:a condensação','a passagem do gasoso para o líquido','O espelho do banheiro ficou cheio de gotinhas.']]);
  const atm4c=C(2,'atm4c','O ar que nos envolve','EF04CI02',[
    ['continente:a atmosfera','a camada de ar que envolve a Terra','Ela fica em volta de todo o planeta.'],
    ['pulmoes:o oxigênio','o gás do ar que usamos para respirar','O mergulhador leva esse gás no cilindro.'],
    ['vento:o vento','o ar em movimento','Ele balança as folhas e empurra a pipa.'],
    ['folha:o gás carbônico','o gás do ar que as plantas usam na fotossíntese','Nós soltamos esse gás quando respiramos.'],
    ['balao:o volume do ar','o espaço que o ar ocupa','Ao soprar, o balão fica cheio e cresce.']]);
  const ven4c=S(2,'ven4c','Como nasce o vento','EF04CI02',['sol_solo:o aquecimento do chão','ar_sobe:a subida do ar quente','ar_desloca:a chegada do ar frio','vento_forma:o vento'],'O ar quente é mais leve e sobe. O ar frio vem no lugar dele: isso é o vento.');
  MOD(ano,'Módulo 2 · Água e ar',[cic4c,mud4c,atm4c,ven4c],'cie');

  const cad4c=S(3,'cad4c','Quem come quem','EF04CI04',[['capim','gafanhoto','sapo','cobra'],['folha','lagarta','pássaro','cobra'],['alga','peixe','foca','tubarao'],['milho','galinha','lobo']],'A seta vai do alimento para quem come.',{dep:'Quem come {}?',ant:'Quem é comido por {}?',elo:(a,b)=>`${D.Cap(b)} come ${a}.`});
  const pcd4c=K(3,'pcd4c','Papéis na cadeia alimentar','EF04CI04',
    {'produtor':'faz o próprio alimento com a luz do Sol','consumidor':'come outros seres vivos','decompositor':'transforma restos de seres vivos em adubo'},
    [['capim','produtor'],['árvore','produtor'],['alga','produtor'],['flor','produtor'],['coelho','consumidor'],['sapo','consumidor'],['gafanhoto','consumidor'],['onca','consumidor'],['cobra','consumidor'],['cogumelo','decompositor'],['fungo_tronco','decompositor'],['bacteria','decompositor']],
    {q:'Na cadeia alimentar, qual é o papel {de}?',g:'Qual destes é {}?',n:'Só um não é {}. Qual?'});
  const dec4c=C(3,'dec4c','Os decompositores','EF04CI06',[
    ['fungo_tronco:o decompositor','o ser vivo que transforma restos em adubo','Os fungos cresceram no tronco caído.'],
    ['folha_seca:a matéria orgânica','o conjunto de restos de plantas e animais','Folhas caídas e cascas de fruta são exemplos.'],
    ['solo_humifero:o húmus','o adubo que surge dos restos decompostos','A terra ficou escura e boa para plantar.'],
    ['muda:o nutriente','a substância do solo que ajuda a planta a crescer','A raiz absorve isso junto com a água.'],
    ['comida_estragada:o mofo','o fungo que cresce na comida velha','Apareceram manchas verdes no pão.']]);
  const nut4c=K(3,'nut4c','Herbívoro, carnívoro, onívoro','EF04CI04',
    {'herbívoro':'come plantas','carnívoro':'come outros animais','onívoro':'come plantas e animais'},
    [['vaca','herbívoro'],['gafanhoto','herbívoro'],['girafa','herbívoro'],['capivara','herbívoro'],['coelho','herbívoro'],['onca','carnívoro'],['jacaré','carnívoro'],['sapo','carnívoro'],['tubarao','carnívoro'],['cobra','carnívoro'],['urso','onívoro'],['galinha','onívoro'],['macaco','onívoro'],['Bia:o ser humano','onívoro']],
    {q:'Pela alimentação, {} é o quê?',g:'Qual destes é {}?',n:'Só um não é {}. Qual?'});
  MOD(ano,'Módulo 3 · Cadeias alimentares',[cad4c,pcd4c,dec4c,nut4c],'cie');

  const mic4c=C(4,'mic4c','Microrganismos úteis','EF04CI07',[
    ['pao_crescendo:o fermento','o fungo minúsculo que faz a massa do pão crescer','A massa ficou fofa e dobrou de tamanho.'],
    ['iogurte:o iogurte','o alimento feito quando bactérias transformam o leite','É cremoso, azedinho e feito de leite.'],
    ['queijo','o alimento sólido feito de leite com a ajuda de bactérias','É amarelo e alguns têm furinhos.'],
    ['microscopio:o microscópio','o aparelho que mostra seres muito pequenos','O cientista olhou nele e viu bactérias.'],
    ['bacteria:o microrganismo','o ser vivo tão pequeno que não vemos a olho nu','Milhões deles cabem na ponta do dedo.'],
    ['vacina','o preparado que ensina o corpo a se defender','Ela pode ser feita com vírus enfraquecidos.']]);
  const mdo4c=C(4,'mdo4c','Micróbios e doenças','EF04CI08',[
    ['virus','o micróbio que só se multiplica dentro de células','Ele causa a gripe, o sarampo e a dengue.'],
    ['dente:a cárie','o buraco no dente causado por bactérias','Ela aparece em quem come doce e não escova.'],
    ['mosquito_aedes:o transmissor','o animal que leva a doença de uma pessoa para outra','O mosquito picou um doente e depois picou outra pessoa.'],
    ['mao_suja:o contágio','a passagem do micróbio para outra pessoa','Ele acontece pela tosse e pela mão suja.'],
    ['comida_estragada:a contaminação','a presença de micróbios no alimento ou na água','A comida ficou fora da geladeira e estragou.']]);
  const pre4c=V(4,'pre4c','Prevenir doenças','EF04CI08','O que previne doenças?','O que aumenta o risco de doenças?',
    ['lavar_maos','cozinhar:cozinhar bem os alimentos','tomar_vacina','secar_poca','lavar_verdura','geladeira:guardar comida na geladeira'],['comer_sujo','comida_estragada:comer comida estragada','agua_suja:beber água suja','agua_parada:deixar água parada','comida_aberta'],
    'Lavar, cozinhar, guardar no frio e vacinar evitam micróbios.',{sim:'O que previne',nao:'O que é arriscado',porque:'Sujeira, água parada e comida estragada espalham doenças.'});
  const con4c=K(4,'con4c','Conservar alimentos','EF04CI08',
    {'pelo frio':'no frio os micróbios crescem devagar','pela secagem':'sem água os micróbios não crescem','pelo sal':'o sal tira a água do alimento'},
    [['geladeira:guardar na geladeira','pelo frio'],['congelador:guardar no congelador','pelo frio'],['gelo:deixar o peixe no gelo','pelo frio'],['fruta_seca:fazer uva-passa','pela secagem'],['feijao:secar o feijão ao Sol','pela secagem'],['milho:secar o milho','pela secagem'],['peixe_salgado:salgar o peixe','pelo sal'],['carne:fazer carne-seca salgada','pelo sal'],['sal:cobrir a carne com sal','pelo sal']],
    {q:'{}: como isso conserva o alimento?',g:'O que conserva o alimento {}?',n:'Só um não conserva {}. Qual?'});
  MOD(ano,'Módulo 4 · Microrganismos',[mic4c,mdo4c,pre4c,con4c],'cie');

  const ndu4c=K(5,'ndu4c','Silvestre, doméstico, urbano','EF04CI04',
    {'silvestre':'vive livre na natureza','doméstico':'vive com as pessoas e recebe cuidados','urbano':'vive solto na cidade, sem ser criado'},
    [['mico-leão-dourado','silvestre'],['onca','silvestre'],['capivara','silvestre'],['arara','silvestre'],['cachorro','doméstico'],['galinha','doméstico'],['vaca','doméstico'],['cavalo','doméstico'],['pombo','urbano'],['rato','urbano']],
    {q:'Que tipo de animal é {}?',g:'Qual destes animais é {}?',n:'Só um não é {}. Qual?'});
  const pec4c=C(5,'pec4c','Animais peçonhentos','EF04CI08',[
    ['escorpiao:o animal peçonhento','o animal que injeta veneno com ferrão ou dentes','O escorpião e a jararaca são exemplos.'],
    ['sapo:o animal venenoso','o animal que tem veneno na pele, mas não o injeta','Alguns sapos têm veneno atrás dos olhos.'],
    ['conferir_sapato:a prevenção','o cuidado que evita o acidente','Vovô olha dentro do calçado antes de usar.'],
    ['picada:a picada','o ferimento feito pelo ferrão do animal','O braço ficou vermelho e dolorido.'],
    ['atendimento:o atendimento médico','a ajuda que devemos procurar logo depois do acidente','Nina foi levada depressa ao posto de saúde.']]);
  const cpt4c=C(5,'cpt4c','Comportamento animal','EF04CI04',[
    ['bicho_pau:a camuflagem','a capacidade de se confundir com o ambiente','O bicho-pau parece um galho.'],
    ['migracao:a migração','a viagem que animais fazem em certa época do ano','No frio, as aves voam para lugares quentes.'],
    ['formigueiro:a vida em grupo','a união de animais que dividem tarefas','No formigueiro, cada formiga tem um trabalho.'],
    ['morcego_noite:o hábito noturno','o costume de sair à noite e dormir de dia','O morcego sai para comer quando escurece.'],
    ['ninho_filhotes:o cuidado com os filhotes','a proteção que os pais dão aos pequenos','O pássaro leva comida para o ninho.']]);
  const uti4c=C(5,'uti4c','Seres vivos e ambiente','EF04CI04',[
    ['abelha_flor:a polinização','a viagem do pólen de uma flor para outra','A abelha leva o pó amarelo nas patas.'],
    ['passaro_semente:a dispersão de sementes','o espalhamento das sementes por novos lugares','O pássaro come o fruto e solta a semente longe.'],
    ['fungo_tronco:a decomposição','a transformação de restos em adubo','O tronco caído virou alimento de fungos.'],
    ['sapo_mosca:o controle de insetos','o trabalho dos animais que comem insetos','Onde há sapos, há menos mosquitos.'],
    ['mata_ciliar:a mata ciliar','a mata que protege a beira dos rios','As raízes seguram a terra da margem.']]);
  MOD(ano,'Módulo 5 · Animais',[ndu4c,pec4c,cpt4c,uti4c],'cie');

  const dig4c=S(6,'dig4c','Sistema digestório','EF05CI06',['boca','esofago','estomago','intestino'],'A comida vai da boca ao intestino, onde os nutrientes são absorvidos.');
  const cir4c=C(6,'cir4c','Sistema circulatório','EF05CI07',[
    ['coracao','o órgão que bombeia o sangue','Ele bate mais depressa quando corremos.'],
    ['sangue','o líquido que leva oxigênio e nutrientes ao corpo','É vermelho e sai quando nos cortamos.'],
    ['arteria:a artéria','o vaso que leva o sangue para fora do coração','O sangue sai do coração por esse vaso.'],
    ['veia:a veia','o vaso que traz o sangue de volta ao coração','O sangue volta ao coração por esse vaso.'],
    ['capilares:o capilar','o vaso mais fino do corpo','É mais fino que um fio de cabelo.']]);
  const res4c=S(6,'res4c','Sistema respiratório','EF05CI06',['nariz','traqueia','bronquios','pulmoes'],'O ar entra pelo nariz. Nos pulmões, o oxigênio passa para o sangue.');
  const uri4c=C(6,'uri4c','Sistema urinário e movimento','EF05CI07',[
    ['rins:o rim','o órgão que filtra o sangue e forma a urina','Temos dois, com forma de feijão.'],
    ['bexiga','a bolsa que guarda a urina','Quando ela enche, sentimos vontade de ir ao banheiro.'],
    ['esqueleto:o esqueleto','o conjunto dos ossos que sustenta o corpo','Ele é formado por mais de 200 ossos.'],
    ['musculo:o músculo','a parte que se contrai para mover o corpo','Ao dobrar o braço, ele fica duro.'],
    ['osso:a articulação','o ponto onde os ossos se encontram','O joelho e o cotovelo são exemplos.']]);
  MOD(ano,'Módulo 6 · Corpo',[dig4c,cir4c,res4c,uri4c],'cie');

  const fun4c=K(7,'fun4c','O que o alimento faz','EF05CI08',
    {'dá energia':'é energético: dá força para correr e brincar','constrói o corpo':'é construtor: forma músculos e ossos','protege o corpo':'é regulador: tem vitaminas que protegem'},
    [['arroz','dá energia'],['pão','dá energia'],['batata','dá energia'],['mel','dá energia'],['ovo','constrói o corpo'],['feijao','constrói o corpo'],['leite','constrói o corpo'],['carne','constrói o corpo'],['laranja','protege o corpo'],['cenoura','protege o corpo'],['brócolis','protege o corpo'],['alface','protege o corpo']],
    {q:'O que {} mais faz?',g:'Qual destes mais {}?',n:'Só um tem outra função. Os outros têm esta: {}. Qual?'});
  const vit4c=K(7,'vit4c','Vitaminas e minerais','EF05CI08',
    {'vitamina C':'ajuda na defesa do corpo','vitamina A':'faz bem para os olhos e a pele','cálcio':'deixa os ossos e os dentes fortes'},
    [['laranja','vitamina C'],['limão','vitamina C'],['tomate','vitamina C'],['cenoura','vitamina A'],['abobora','vitamina A'],['leite','cálcio'],['queijo','cálcio'],['iogurte:o iogurte','cálcio']],
    {q:'{}: boa fonte de quê?',g:'Qual destes é boa fonte de {}?',n:'Qual destes não é conhecido como fonte de {}?'});
  const org4c=K(7,'org4c','Origem dos alimentos','EF05CI08',
    {'animal':'vem de um animal','vegetal':'vem de uma planta','mineral':'vem da natureza que não é viva'},
    [['leite','animal'],['ovo','animal'],['mel','animal'],['queijo','animal'],['carne','animal'],['pão:o pão de trigo','vegetal'],['açúcar:o açúcar de cana','vegetal'],['arroz','vegetal'],['feijao','vegetal'],['banana','vegetal'],['agua','mineral'],['sal','mineral']],
    {q:'Qual é a origem {de}?',g:'Qual destes tem origem {}?',n:'Só um não tem origem {}. Qual?'});
  const sau4c=V(7,'sau4c','Alimentação e saúde','EF05CI08','O que é bom comer ou beber todo dia?','O que deve ficar só para de vez em quando?',
    ['prato_misto:arroz, feijão, carne e salada','frutas_variadas','vegetais_variados','agua:água','salada_frutas:salada de frutas'],['refrigerante','salgadinho','prato_doces','biscoito:biscoito recheado'],
    'Comida variada e água todos os dias dão saúde.',{sim:'Todo dia',nao:'De vez em quando',porque:'Estes têm muito açúcar, sal ou gordura.'});
  MOD(ano,'Módulo 7 · Alimentação',[fun4c,vit4c,org4c,sau4c],'cie');

  const gno4c=P(8,'gno4c','A sombra da vareta','EF04CI09',[
    ['sombra_manha:','De manhã, o Sol está a leste da vareta.','A sombra aponta para o oeste',['A sombra aponta para o leste','Não há sombra'],'A sombra fica do lado contrário ao Sol.'],
    ['sombra_tarde:','No fim da tarde, o Sol está a oeste da vareta.','A sombra aponta para o leste',['A sombra aponta para o oeste','A sombra some'],'O Sol mudou de lado, e a sombra também.'],
    ['sombra_meio_dia:','Perto do meio-dia, o Sol está bem alto.','A sombra fica curta',['A sombra fica muito comprida','A sombra fica colorida'],'Sol alto faz sombra curta.'],
    ['sombra_longa:','No começo da manhã, o Sol está baixo.','A sombra fica comprida',['A sombra fica curta','A vareta cresce'],'Sol baixo faz sombra comprida.'],
    ['haste:','Uma nuvem cobriu o Sol.','A sombra quase some',['A sombra fica mais escura','A sombra anda sozinha'],'Sem luz direta, não há sombra nítida.'],
    ['rosa_ventos:','Marcamos a sombra de manhã e à tarde.','Descobrimos o leste e o oeste',['Descobrimos a temperatura','Descobrimos o peso da vareta'],'As sombras mostram os lados onde o Sol nasce e se põe.']]);
  const bus4c=C(8,'bus4c','A bússola','EF04CI10',[
    ['bussola:a bússola','o instrumento que mostra a direção norte','O explorador a usou para não se perder.'],
    ['imã:o ímã','o objeto que atrai ferro','A agulha da bússola é feita com um pedacinho dele.'],
    ['rosa_ventos:a rosa dos ventos','o desenho que mostra os pontos cardeais','Está no canto do mapa e parece uma estrela.'],
    ['nascente:o leste','o ponto cardeal do lado onde o Sol nasce','De manhã, a claridade vem desse lado.'],
    ['poente:o oeste','o ponto cardeal do lado onde o Sol se põe','No fim da tarde, o Sol desce desse lado.']]);
  const LUA=['lua_nova','lua_crescente','lua_cheia','lua_minguante'];
  const lua4c=S(8,'lua4c','Fases da Lua','EF04CI11',LUA,'O ciclo das fases leva cerca de 29 dias e meio, quase um mês.',{ciclo:1});
  const cal4c=C(8,'cal4c','Calendário e ciclos','EF04CI11',[
    ['planeta_inclinado:o dia','o tempo de uma volta da Terra em torno de si mesma','Dura cerca de 24 horas.'],
    ['dia_dom:a semana','o conjunto de sete dias','Vai de domingo a sábado.'],
    ['lua_cheia:o mês','o período parecido com o ciclo das fases da Lua','Janeiro e fevereiro são exemplos.'],
    ['continente:o ano','o tempo de uma volta da Terra em torno do Sol','Dura cerca de 365 dias.'],
    ['calendario:o calendário','o quadro que organiza dias, semanas e meses','Nele marcamos aniversários e feriados.']]);
  MOD(ano,'Módulo 8 · Céu e orientação',[gno4c,bus4c,lua4c,cal4c],'cie');

  const sol4c=C(9,'sol4c','Solo e erosão','EF03CI10',[
    ['erosao:a erosão','o desgaste do solo pela chuva e pelo vento','A enxurrada abriu um buraco no barranco.'],
    ['mata_ciliar:a mata ciliar','a vegetação que protege a margem do rio','As raízes seguram a terra e evitam que ela caia na água.'],
    ['horta:o solo fértil','o solo bom para o crescimento das plantas','Nele, a horta cresce bonita e forte.'],
    ['queimar_floresta:a queimada','o fogo que destrói plantas e empobrece o solo','A fumaça cobriu a cidade, e a terra ficou preta.'],
    ['regar:a irrigação','a rega das plantações','Na seca, o agricultor leva água até a plantação.']]);
  const slz4c=K(9,'slz4c','Som, luz ou sombra','EF03CI01, EF03CI02',
    {'som':'nasce da vibração','luz':'ilumina os objetos','sombra':'aparece onde a luz não chega'},
    [['violao:a corda do violão vibrando','som'],['tambor:a batida do tambor','som'],['sino:o toque do sino','som'],['lanterna:a lanterna acesa','luz'],['vela:a chama da vela','luz'],['sol:o brilho do Sol','luz'],['sombra_arvore:o escuro embaixo da árvore','sombra'],['sombra_parede:a mancha escura na parede','sombra'],['sombra_manha:o risco escuro da vareta no chão','sombra']],
    {q:'{}: isso é som, luz ou sombra?',g:'Qual destes é exemplo de {}?',n:'Só um não é exemplo de {}. Qual?'});
  const cmb4c=C(9,'cmb4c','Fogo e combustíveis','EF04CI03',[
    ['fogo:a combustão','a queima que solta calor e luz','A lenha virou brasa e depois cinza.'],
    ['posto:o combustível','o material que queima e dá energia','Gasolina, álcool e lenha são exemplos.'],
    ['botijao:o gás de cozinha','o combustível do fogão','Ele vem dentro de um botijão.'],
    ['vela_copo:o oxigênio','o gás do ar que alimenta a chama','Tampamos a vela com um copo e ela se apagou.'],
    ['mao_panela:a queimadura','o ferimento causado pelo calor','Davi encostou a mão na panela quente.']]);
  const ene4c=V(9,'ene4c','Economizar água e energia','EF05CI04','O que economiza água ou energia?','O que desperdiça água ou energia?',
    ['apagar_luz:apagar a luz ao sair','fechar_torneira','consertar:consertar o vazamento','banho_curto','balde:lavar o quintal com balde','reusar_agua'],['luz_vazia:deixar a luz acesa à toa','torneira_pingando:deixar a torneira pingando','lavar_calcada','banho_longo','torneira_aberta'],
    'Usar só o necessário economiza e protege a natureza.',{sim:'O que economiza',nao:'O que desperdiça',porque:'Água e energia gastas à toa fazem falta depois.'});
  MOD(ano,'Módulo 9 · Solo, som e energia',[sol4c,slz4c,cmb4c,ene4c],'cie');
});

/* Ciências · 5º ano. Ordem e IDs: docs/PLANO-CIENCIAS.md, seção 7. */
window.TRILHA_CONTEUDO.push(api=>{
  const {U,MOD,CIE,D,pick,shuffle,rnd}=api,ano=5;
  const C=(...a)=>CIE.conceitos(ano,...a), K=(...a)=>CIE.classifica(ano,...a), P=(...a)=>CIE.preve(ano,...a), S=(...a)=>CIE.sequencia(ano,...a), V=(...a)=>CIE.visual(ano,...a);
  const {txt,q,Ofig,Otxt,falso}=CIE;

  const pro5c=C(1,'pro5c','Propriedades dos materiais','EF05CI01',[
    ['pedra:a dureza','a resistência do material a riscos','O prego risca a madeira, mas a madeira não risca o prego.'],
    ['elastico:a elasticidade','a capacidade de esticar e voltar ao normal','O elástico esticou e voltou ao tamanho de antes.'],
    ['agua_sal:a solubilidade','a capacidade de se dissolver em um líquido','O sal sumiu na água depois de mexer.'],
    ['rolha:a densidade','a propriedade que explica por que alguns objetos flutuam','A rolha flutua, e a pedra afunda.'],
    ['imã:o magnetismo','a capacidade de atrair ferro','O clipe grudou no ímã.'],
    ['fio_cobre:a condutibilidade','a facilidade de deixar passar calor ou eletricidade','O cobre do fio leva a energia até a lâmpada.']]);
  const cnd5c=K(1,'cnd5c','Condutor ou isolante','EF05CI01',
    {'condutor':'deixa passar bem o calor e a eletricidade','isolante':'dificulta a passagem do calor e da eletricidade'},
    [['fio_cobre:o fio de cobre','condutor'],['colher','condutor'],['prego:o prego de ferro','condutor'],['panela:a panela de alumínio','condutor'],['chave:a chave de metal','condutor'],['lata:a lata de alumínio','condutor'],
     ['colher_pau','isolante'],['borracha','isolante'],['pote_plastico','isolante'],['madeira:a madeira seca','isolante'],['la:a lã','isolante'],['copo:o copo de vidro','isolante']],
    {q:'{}: é condutor ou isolante?',g:'Qual destes é {}?',n:'Só um não é {}. Qual?'});
  const ima5c=K(1,'ima5c','O que o ímã atrai','EF05CI01',
    {'gruda no ímã':'tem ferro ou aço','não gruda no ímã':'não tem ferro'},
    [['prego:o prego de ferro','gruda no ímã'],['clipe:o clipe de aço','gruda no ímã'],['metal:o parafuso de aço','gruda no ímã'],['borracha','não gruda no ímã'],['madeira:o pedaço de madeira','não gruda no ímã'],['plastico:a garrafa plástica','não gruda no ímã'],['papel:a folha de papel','não gruda no ímã'],['copo:o copo de vidro','não gruda no ímã'],['fio_cobre:o fio de cobre','não gruda no ímã']],
    {q:'O ímã chega perto {de}. O que acontece?',g:'Qual destes objetos {}?',n:'Perto do ímã, um age diferente dos outros. Qual?'});
  const fla5c=P(1,'fla5c','Afunda ou flutua','EF05CI01',[
    ['flutua:','Um bloco de madeira foi posto na água.','Ele flutua',['Ele afunda','Ele se dissolve'],'A madeira é menos densa que a água.'],
    ['afunda:','Uma pedra foi posta na água.','Ela afunda',['Ela flutua','Ela derrete'],'A pedra é mais densa que a água.'],
    ['rolha:','Uma rolha de cortiça foi posta na água.','Ela flutua',['Ela afunda','Ela se dissolve'],'A cortiça é cheia de ar e pouco densa.'],
    ['prego:','Um prego de ferro foi posto na água.','Ele afunda',['Ele flutua','Ele se dissolve'],'O ferro é bem mais denso que a água.'],
    ['agua_oleo:','Misturamos óleo e água no copo.','O óleo fica em cima',['O óleo fica embaixo','O óleo some'],'O óleo é menos denso que a água.'],
    ['navio:','Um navio de aço, cheio de ar por dentro, entra no mar.','Ele flutua',['Ele afunda na hora','Ele voa'],'O ar dentro do navio deixa o conjunto menos denso que a água.']]);
  MOD(ano,'Módulo 1 · Propriedades dos materiais',[pro5c,cnd5c,ima5c,fla5c],'cie');

  const AGU={evaporacao:'transforma a água em vapor',condensacao:'transforma o vapor em gotinhas',precipitacao:'faz a água cair das nuvens',infiltracao:'leva a água para dentro do solo'};
  const MUD=[['gelo_derretendo','sólido','líquido','fusão','O gelo derrete fora do congelador.'],['congelador','líquido','sólido','solidificação','A água vira gelo no congelador.'],['panela_quente','líquido','gasoso','vaporização','A água ferve e vira vapor.'],['roupa_leve','líquido','gasoso','vaporização','A roupa molhada seca no varal.'],['tampa_gotas','gasoso','líquido','condensação','Aparecem gotinhas na tampa fria.'],['espelho','gasoso','líquido','condensação','O espelho embaça durante o banho quente.']];
  const nomesM=['fusão','solidificação','vaporização','condensação'];
  const agu5c=U({ano,id:'agu5c',title:'O ciclo da água',bncc:'EF05CI02',color:CIE.cores[1],intro:[
    txt('O ciclo da água',D.cicloAgua(true),'A água evapora, forma nuvens, cai como chuva e entra no solo.'),
    txt('Fusão e solidificação',D.faixa(['gelo_derretendo:fusão','congelador:solidificação'],true,''),'Fusão: o sólido vira líquido. Solidificação: o líquido vira sólido.'),
    txt('Vaporização e condensação',D.faixa(['panela_quente:vaporização','tampa_gotas:condensação'],true,''),'Vaporização: o líquido vira gás. Condensação: o gás vira líquido.')
  ],gen(l){
    if (l<=2) { const c=pick(Object.keys(AGU)), n=D.comArt(c), ok=`${D.Cap(n)} ${AGU[c]}.`;
      return q({p:l===1?`Toque ${D.em(n)}.`:`Toque na etapa que ${AGU[c]}.`,pic:D.cicloAgua(false),ans:c,ok,dica:ok,ajuda:l===1?ok:''}); }
    const [f,de,para,c,ex]=pick(MUD), ok=`Do ${de} para o ${para}: ${c}.`;
    return q({p:l===3?`${ex} Como se chama essa mudança?`:`Como se chama a passagem do ${de} para o ${para}?`,pic:l===3?CIE.fig(f):D.faixa([{'sólido':'solido','líquido':'liquido','gasoso':'gasoso'}[de],{'sólido':'solido','líquido':'liquido','gasoso':'gasoso'}[para]]),opts:falso(c,nomesM,l===3?3:4).map(Otxt),ans:c,cls:'txt',ok,dica:ok});
  }});
  const veg5c=P(2,'veg5c','Vegetação, chuva e rios','EF05CI03',[
    ['infiltracao:','Chove em um terreno coberto de plantas.','A água entra devagar no solo',['A água vira gelo','A água some no ar'],'As raízes deixam o solo fofo, e a água infiltra.'],
    ['asfalto:','Chove forte em uma rua toda asfaltada.','A água corre por cima da rua',['A água entra no asfalto','A água volta para a nuvem'],'O asfalto não deixa a água entrar no solo.'],
    ['erosao:','As árvores do barranco foram cortadas e choveu.','A terra desliza e cai',['A terra fica mais firme','Nascem árvores na hora'],'Sem raízes, o solo se solta: é a erosão.'],
    ['mata_ciliar:','As margens do rio continuam com árvores.','A margem fica protegida',['O rio seca','O rio fica poluído'],'A mata ciliar segura a terra da margem.'],
    ['bueiro:','Os bueiros ficaram cheios de lixo.','A rua alaga na chuva',['A rua fica mais limpa','A chuva para'],'A água não tem por onde escoar.'],
    ['evaporacao:','A floresta solta vapor de água no ar.','Formam-se nuvens e chove mais',['O rio vira deserto','O ar some'],'As plantas também ajudam a formar as chuvas.']]);
  const eco5c=V(2,'eco5c','Uso consciente da água','EF05CI04','O que economiza água?','O que desperdiça água?',
    ['fechar_torneira','consertar:consertar o vazamento','balde:limpar o quintal com balde','banho_curto','reusar_agua'],['lavar_calcada','torneira_pingando:deixar a torneira pingando','banho_longo','torneira_aberta'],
    'Uma torneira aberta gasta muitos litros por minuto.',{sim:'O que economiza',nao:'O que desperdiça',porque:'Até uma torneira pingando gasta muitos litros por dia.'});
  const cur5c=C(2,'cur5c','Mudanças nos rios','EF05CI03',[
    ['represa','a barreira que segura a água do rio','Ela forma um lago e pode gerar energia.'],
    ['desvio_rio:o desvio','a mudança do caminho do rio','Um canal levou a água para outro lugar.'],
    ['rio_poluido:a poluição','a sujeira que estraga a água e mata os peixes','O esgoto foi jogado direto no rio.'],
    ['mata_ciliar:a mata ciliar','a vegetação que protege as margens','Suas raízes evitam que a terra caia no rio.'],
    ['esgoto:o esgoto','a água suja que sai das casas','Ela precisa ser tratada antes de voltar ao rio.']]);
  MOD(ano,'Módulo 2 · Água',[agu5c,veg5c,eco5c,cur5c],'cie');

  const rrr5c=K(3,'rrr5c','Reduzir, reutilizar, reciclar','EF05CI05',
    {'reduzir':'gerar menos lixo','reutilizar':'usar de novo, sem transformar','reciclar':'transformar o material em algo novo'},
    [['compra_consciente:comprar só o necessário','reduzir'],['copo_caneca:usar caneca, e não copo descartável','reduzir'],['sacola_retornavel:levar sacola de pano','reduzir'],['reusar_pote:guardar lápis no pote vazio','reutilizar'],['pano_camiseta:fazer pano com camiseta velha','reutilizar'],['garrafa_vaso:fazer vaso com garrafa','reutilizar'],['doar_roupa:doar a roupa que não serve','reutilizar'],['papel_reciclado:fazer papel novo com papel usado','reciclar'],['pet_reciclada:fazer tecido com garrafa PET','reciclar'],['lata:derreter latas para fazer latas novas','reciclar']],
    {q:'Que atitude é {}?',g:'Qual destes é um exemplo de {}?',n:'Só um não é exemplo de {}. Qual?'});
  const sep5c=C(3,'sep5c','Separar misturas','EF04CI01',[
    ['catar_feijao:a catação','a separação feita com as mãos','Vovó tira as pedrinhas do feijão com os dedos.'],
    ['peneira:a peneiração','a separação feita com uma peneira','O pedreiro separa a areia fina das pedrinhas.'],
    ['coador:a filtração','a separação feita com um filtro','O pó fica no papel, e o café passa.'],
    ['imã:a separação magnética','a separação feita com um ímã','No ferro-velho, o ferro é puxado do meio do lixo.'],
    ['evaporacao:a evaporação','a saída da água, que deixa o sal no lugar','Nas salinas, o Sol seca a água do mar e sobra o sal.']]);
  const sol5c=C(3,'sol5c','Solo fértil e minerais','EF05CI03',[
    ['horta:o solo fértil','o solo bom para plantar','Nele, as verduras crescem fortes.'],
    ['solo_humifero:o húmus','o adubo natural feito de restos de seres vivos','Folhas e cascas apodreceram e deixaram a terra escura.'],
    ['minerio:o minério','a rocha de onde tiramos metais','Dele vem o ferro do prego e o alumínio da panela.'],
    ['erosao:a erosão','a perda de solo levado pela chuva e pelo vento','O barranco sem plantas desmoronou.'],
    ['regar:a irrigação','a rega das plantações','O agricultor leva água até a lavoura.']]);
  const CIRC={bateria:'fornece a energia do circuito',fio:'leva a corrente elétrica',lampada:'transforma a energia em luz',interruptor:'abre e fecha o circuito'};
  const SIT=[[true,'O interruptor está aberto.','A lâmpada fica apagada','O caminho da corrente está interrompido.'],[false,'O interruptor está fechado.','A lâmpada acende','A corrente dá a volta completa.']];
  const ele5c=U({ano,id:'ele5c',title:'Circuito elétrico',bncc:'EF05CI01',color:CIE.cores[2],intro:[
    txt('As partes do circuito',D.circuito(false,true),'A pilha dá energia, os fios levam a corrente e a lâmpada acende.'),
    txt('Circuito aberto',D.circuito(true,true),'Com o interruptor aberto, a corrente não passa e a lâmpada apaga.')
  ],gen(l){
    if (l<=2) { const c=pick(Object.keys(CIRC)), n=D.comArt(c), ok=`${D.Cap(n)} ${CIRC[c]}.`; return q({p:l===1?`Toque ${D.em(n)}.`:`Toque na parte que ${CIRC[c]}.`,pic:D.circuito(false,false),ans:c,ok,dica:ok,ajuda:l===1?ok:''}); }
    if (l===4&&rnd(0,2)>0) { const [f,p,c,err,por]=pick([
      ['pilha','A pilha acabou. O que acontece com a lâmpada?','Ela apaga',['Ela brilha mais','Ela vira pilha'],'Sem energia, não há corrente.'],['fio','O fio se partiu ao meio. O que acontece com a lâmpada?','Ela apaga',['Ela brilha mais','Nada muda'],'O caminho da corrente foi interrompido.'],
      ['fio_cobre','Por que o fio tem uma capa de plástico?','Para isolar a corrente',['Para ficar mais pesado','Para acender a lâmpada'],'O plástico é isolante e evita choques.'],['colher','Trocamos um pedaço do fio por uma colher de metal. A lâmpada acende?','Sim, o metal conduz',['Não, o metal isola','Só acende à noite'],'O metal deixa a corrente passar.'],['colher_pau','Trocamos um pedaço do fio por uma colher de pau. A lâmpada acende?','Não, a madeira isola',['Sim, a madeira conduz','Só acende de dia'],'A madeira seca não deixa a corrente passar.']]);
      return q({p,pic:CIE.fig(f==='pilha'?'bateria':f),opts:shuffle([c,...err]).map(Otxt),ans:c,cls:'txt cie-txt',ok:por,dica:por}); }
    const [ab,sit,c,por]=pick(SIT), porque=rnd(0,1)===1;
    return porque?q({p:`${sit} ${c}. Por quê?`,pic:D.circuito(ab,true),opts:falso(por,[SIT[0][3],SIT[1][3],'A pilha virou fio.'],3).map(Otxt),ans:por,cls:'txt cie-txt',ok:por,dica:por})
      :q({p:`${sit} O que acontece?`,pic:D.circuito(ab,true),opts:[Otxt('A lâmpada acende'),Otxt('A lâmpada fica apagada')],ans:c,cls:'txt cie-txt',ok:por,dica:por});
  }});
  MOD(ano,'Módulo 3 · Consumo e materiais',[rrr5c,sep5c,sol5c,ele5c],'cie');

  const OF={cerebro:'comanda o corpo',pulmoes:'fazem a troca de gases',coracao:'bombeia o sangue',estomago:'ajuda a digerir a comida',figado:'produz a bile, que ajuda na digestão',rins:'filtram o sangue',intestino:'absorve os nutrientes',bexiga:'guarda a urina'};
  const OUP=['cerebro','pulmoes','coracao','estomago'], ODN=['figado','rins','intestino','bexiga'], TOD=[...OUP,...ODN];
  const plural=k=>/^os |^as /.test(D.comArt(k));
  const org5c=U({ano,id:'org5c',title:'Órgãos do corpo',bncc:'EF05CI06',color:CIE.cores[3],intro:[
    txt('Órgãos do corpo',D.corpo(OUP,true),'O cérebro comanda, os pulmões respiram, o coração bombeia e o estômago digere.'),
    txt('Outros órgãos',D.corpo(ODN,true),'O fígado e o intestino ajudam na digestão. Os rins e a bexiga cuidam da urina.')
  ],gen(l){
    const c=pick(TOD), n=D.comArt(c), ok=`${D.Cap(n)} ${OF[c]}.`, perg=plural(c)?`Quais órgãos ${OF[c]}?`:`Qual órgão ${OF[c]}?`;
    if (l===4) { const ops=falso(c,TOD,4); return q({p:perg,opts:ops.map(t=>Ofig(t)),ans:D.cieNome(c),cls:'figs q4',ok,dica:ok}); }
    return q({p:l===3?`${perg} Toque no desenho.`:`Toque ${D.em(n)}.`,pic:D.corpo(OUP.includes(c)?OUP:ODN,false),ans:c,ok,dica:ok,ajuda:l===1?ok:''});
  }});
  const sis5c=K(4,'sis5c','Sistemas do corpo','EF05CI06, EF05CI07',
    {'digestório':'transforma a comida em nutrientes','respiratório':'leva o oxigênio do ar para o sangue','circulatório':'leva o sangue para todo o corpo','urinário':'filtra o sangue e elimina a urina'},
    [['estomago','digestório'],['intestino','digestório'],['esofago','digestório'],['figado','digestório'],['pulmoes','respiratório'],['traqueia','respiratório'],['bronquios','respiratório'],['coracao','circulatório'],['arteria:as artérias','circulatório'],['veia:as veias','circulatório'],['rins','urinário'],['bexiga','urinário']],
    {q:'De qual sistema {} faz parte?',g:'O que faz parte do sistema {}?',n:'Só um não é do sistema {}. Qual?'});
  const cir5c=S(4,'cir5c','O caminho do sangue','EF05CI07',['coracao','arteria:as artérias','capilares','veia:as veias'],'O coração bombeia. As artérias levam o sangue, e as veias o trazem de volta.',{ciclo:1});
  const car5c=K(4,'car5c','Cardápio equilibrado','EF05CI08',
    {'energético':'dá energia para as atividades','construtor':'forma músculos, ossos e pele','regulador':'tem vitaminas e fibras que protegem'},
    [['arroz','energético'],['batata','energético'],['pão','energético'],['milho','energético'],['ovo','construtor'],['feijao','construtor'],['peixe','construtor'],['leite','construtor'],['carne','construtor'],['laranja','regulador'],['cenoura','regulador'],['brócolis','regulador'],['alface','regulador']],
    {q:'Qual é o grupo {de}?',g:'Qual destes alimentos é {}?',n:'Só um não é {}. Qual?'});
  MOD(ano,'Módulo 4 · Nutrição do corpo',[org5c,sis5c,cir5c,car5c],'cie');

  const dis5c=C(5,'dis5c','Nutrição e saúde','EF05CI09',[
    ['copo_vazio:a desidratação','a falta de água no corpo','O menino brincou no Sol e não bebeu nada.'],
    ['prato:a desnutrição','a falta de nutrientes no corpo','A criança come pouco e não cresce bem.'],
    ['salgadinho:o ultraprocessado','o alimento de fábrica com muito sal, açúcar e gordura','Vem no pacote e tem uma lista enorme de ingredientes.'],
    ['prato_misto:a alimentação equilibrada','a comida variada e na quantidade certa','O prato tem arroz, feijão, carne e salada.'],
    ['correr:a atividade física','o movimento que faz bem ao corpo','Léo joga bola e anda de bicicleta.'],
    ['Médica:o acompanhamento de saúde','a orientação dada por médicos e nutricionistas','A doutora mede, pesa e conversa sobre a saúde.']]);
  const med5c=V(5,'med5c','Uso correto de remédios','EF05CI09','Qual é a atitude segura?','Qual é a atitude perigosa?',
    ['remedio_medico:tomar o remédio que o médico receitou','remedio_alto:guardar o remédio no alto','chamar_adulto:perguntar a um adulto','atendimento:ir ao posto de saúde'],['remedio_outro:tomar remédio de outra pessoa','dose_exagerada:tomar mais do que o indicado','comprimidos:tomar comprimido desconhecido'],
    'Remédio só com orientação de um médico e de um adulto.',{sim:'Atitudes seguras',nao:'Atitudes perigosas',porque:'Remédio errado ou em excesso pode envenenar.'});
  const fum5c=C(5,'fum5c','Cigarro e álcool','EF05CI09',[
    ['cigarro:o cigarro','o produto que tem nicotina e causa vício','Ele estraga os pulmões e o coração.'],
    ['bebida:a bebida alcoólica','a bebida proibida para menores de 18 anos','Ela afeta o cérebro e tira os reflexos.'],
    ['fumaca_passiva:o fumo passivo','a fumaça respirada por quem está perto do fumante','Ana não fuma, mas o tio fuma ao lado dela.'],
    ['conversar:o pedido de ajuda','a conversa com um adulto de confiança','Davi contou à professora o que o preocupava.'],
    ['pulmoes:o dano aos pulmões','o prejuízo que a fumaça causa na respiração','Quem fuma perde o fôlego ao subir a escada.']]);
  const soc5c=V(5,'soc5c','Primeiros socorros','EF05CI09','O que ajuda em um acidente?','O que piora um acidente?',
    ['chamar_adulto:chamar um adulto','telefone_emergencia:ligar para o SAMU, 192','lavar_machucado:lavar o machucado','curativo:cobrir o machucado limpo'],['fio_caido:mexer no fio caído','remedio_outro:dar remédio desconhecido','mover_ferido:puxar a pessoa ferida'],
    'Chame um adulto. O SAMU atende pelo 192.',{sim:'O que fazer',nao:'O que não fazer',porque:'Isso pode ferir você ou piorar o estado da pessoa.'});
  MOD(ano,'Módulo 5 · Saúde',[dis5c,med5c,fum5c,soc5c],'cie');

  const ner5c=C(6,'ner5c','Sistema nervoso','EF06CI07',[
    ['cerebro','o órgão que comanda o corpo e entende os sentidos','Ele fica protegido dentro da cabeça.'],
    ['nervos:os nervos','as linhas que levam mensagens pelo corpo','Eles ligam o corpo ao cérebro, como fios.'],
    ['mao_panela:o reflexo','a resposta rápida do corpo, sem pensar','Davi tirou a mão da panela quente na hora.'],
    ['olho:a visão','o sentido que percebe luz, cor e forma','Com ela, vemos o caminho.'],
    ['orelha:a audição','o sentido que percebe os sons','Com ela, ouvimos a música.'],
    ['dedo:o tato','o sentido que percebe frio, calor e textura','Com ele, sabemos se algo é áspero ou macio.']]);
  const ado5c=C(6,'ado5c','Da infância à vida adulta','EF08CI08',[
    ['bebê:o bebê','a pessoa nos primeiros anos de vida','Ainda está aprendendo a andar e a falar.'],
    ['crianca:a infância','a fase de crescer, brincar e aprender','Ana tem 9 anos e adora brincar.'],
    ['adolescente:a adolescência','a fase entre a infância e a vida adulta','Nina tem 14 anos, e a voz e o corpo dela estão mudando.'],
    ['crescendo:o crescimento','o aumento de altura e peso com o tempo','Léo mediu a altura na parede e viu a diferença.'],
    ['amigos:o respeito','o cuidado de não zombar do corpo de ninguém','Cada pessoa muda no seu tempo, e isso é normal.']]);
  const rep5c=C(6,'rep5c','Como começa a vida','EF08CI07',[
    ['ovulo','a célula reprodutora da mulher','É redondo e maior que a outra célula.'],
    ['espermatozoide','a célula reprodutora do homem','É muito pequeno e tem uma cauda para se mover.'],
    ['fecundacao','a união do óvulo com o espermatozoide','É nesse encontro que começa um novo ser.'],
    ['gestacao','o tempo em que o bebê se forma na barriga da mãe','Dura cerca de nove meses.'],
    ['bebê:o nascimento','o momento em que o bebê sai do corpo da mãe','A família conheceu o rostinho dele.']]);
  const psn5c=V(6,'psn5c','Poluição sonora','EF03CI03','O que protege a audição?','O que causa barulho demais?',
    ['fone_baixo:ouvir fone em volume baixo','protetor_ouvido:usar protetor de ouvido','longe_som:ficar longe da caixa de som','ler:descansar no silêncio'],['transito:buzinas no trânsito','som_alto_perto:som alto na festa','fone_max:fone no volume máximo'],
    'Barulho alto por muito tempo prejudica a audição.',{sim:'O que protege',nao:'Poluição sonora',porque:'Barulho demais causa dor de cabeça, cansaço e perda de audição.'});
  MOD(ano,'Módulo 6 · Crescer',[ner5c,ado5c,rep5c,psn5c],'cie');

  const cst5c=C(7,'cst5c','Constelações','EF05CI10',[
    ['estrela:a estrela','o astro que tem luz própria','O Sol é a mais próxima de nós.'],
    ['cruzeiro:o Cruzeiro do Sul','a constelação em forma de cruz','Ela aparece na bandeira do Brasil.'],
    ['orion:o Órion','a constelação onde ficam as Três Marias','Três estrelas em linha formam o cinto do caçador.'],
    ['mapa_ceu:o mapa celeste','o desenho que mostra onde estão as estrelas','Com ele, localizamos as constelações.'],
    ['luneta:a luneta','o instrumento que aproxima a imagem dos astros','Galileu usou uma para observar a Lua.']]);
  const rot5c=P(7,'rot5c','A Terra gira','EF05CI11',[
    ['planeta_inclinado:','A Terra gira em torno de si mesma.','Temos o dia e a noite',['Temos as quatro estações','Temos as fases da Lua'],'Uma volta completa leva cerca de 24 horas.'],
    ['nascente:','A Terra gira, e o Brasil começa a receber a luz do Sol.','Amanhece no Brasil',['Anoitece no Brasil','O Sol se apaga'],'O lado que se vira para o Sol fica iluminado.'],
    ['ceu_escuro:','O Brasil fica do lado contrário ao Sol.','É noite no Brasil',['É meio-dia no Brasil','O Sol desaparece'],'A luz do Sol ilumina só metade da Terra.'],
    ['poente:','O Sol parece andar no céu, de leste para oeste.','É a Terra que está girando',['É o Sol que dá a volta na Terra','É a Lua que empurra o Sol'],'O giro da Terra faz o Sol parecer andar.','Qual é a explicação?'],
    ['cruzeiro:','À noite, as estrelas parecem mudar de lugar.','É a Terra que está girando',['As estrelas estão caindo','As nuvens puxam as estrelas'],'O giro da Terra também faz as estrelas parecerem andar.','Qual é a explicação?'],
    ['globo:','No Brasil é meio-dia. E no Japão, do outro lado da Terra?','No Japão é noite',['No Japão também é meio-dia','No Japão não há Sol'],'O Sol ilumina um lado da Terra de cada vez.','O que podemos afirmar?']]);
  const LUA=['lua_nova','lua_crescente','lua_cheia','lua_minguante'];
  const fas5c=U({ano,id:'fas5c',title:'Fases da Lua',bncc:'EF05CI12',color:CIE.cores[6],intro:[
    txt('Fases da Lua',D.lua(),'Nova, crescente, cheia e minguante. Depois, tudo começa de novo.'),
    txt('Quase um mês',D.faixa(['lua_cheia:lua cheia','calendario:cerca de 30 dias','lua_cheia:próxima lua cheia']),'De uma lua cheia à próxima passam 29 dias e meio, quase 30 dias.'),
    txt('Cerca de uma semana',D.faixa(['lua_nova','calendario:cerca de 7 dias','lua_crescente']),'De uma fase à seguinte passam cerca de 7 dias.')
  ],gen(l){
    const i=rnd(0,3), a=LUA[i], b=LUA[(i+1)%4], na=D.comArt(a), nb=D.comArt(b);
    if (l===1) { const ops=shuffle([b,pick(LUA.filter(x=>x!==b&&x!==a))]), ok=`Depois ${D.de(na)} vem ${nb}.`; return q({p:`Qual fase vem depois ${D.de(na)}?`,pic:D.faixa([a,'?']),opts:ops.map(t=>Ofig(t)),ans:D.cieNome(b),cls:'figs',ok,dica:ok,ajuda:'Nova, crescente, cheia, minguante.'}); }
    if (l===2) { const FR={lua_nova:'não vemos a parte iluminada',lua_crescente:'a parte iluminada está aumentando',lua_cheia:'vemos o disco todo iluminado',lua_minguante:'a parte iluminada está diminuindo'}, ok=`${D.Cap(na)}: ${FR[a]}.`; return q({p:`Em que fase ${FR[a]}?`,opts:falso(a,LUA,3).map(t=>Ofig(t)),ans:D.cieNome(a),cls:'figs',ok,dica:ok}); }
    if (l===3) { const d=rnd(1,20), ok=`${d} + 7 = ${d+7}.`; return {t:'conta',p:`${D.Cap(na)} foi no dia ${d}. ${D.Cap(nb)} vem cerca de 7 dias depois. Em que dia?`,s:`${D.Cap(na)} foi no dia ${d}. ${D.Cap(nb)} vem cerca de 7 dias depois. Em que dia?`,pic:D.faixa([a,b]),eq:`${d} + 7 = {?}`,ans:d+7,ok,dica:ok}; }
    const n=rnd(2,6), ok=`${n} × 30 = ${n*30} dias.`, p=`De uma lua cheia à próxima passam cerca de 30 dias. E em ${n} ciclos, quantos dias?`;
    return {t:'conta',p,s:p,pic:D.lua(),eq:`${n} × 30 = {?}`,ans:n*30,ok,dica:ok};
  }});
  const ins5c=C(7,'ins5c','Instrumentos para observar','EF05CI13',[
    ['lupa','o instrumento que aumenta a imagem de objetos próximos','Com ela, Bia viu as patas da formiga.'],
    ['luneta:a luneta','o instrumento que mostra de perto o que está longe','Com ela, Léo viu as crateras da Lua.'],
    ['periscopio:o periscópio','o instrumento com espelhos para ver por cima de obstáculos','No submarino, ele mostra o que há fora da água.'],
    ['microscopio:o microscópio','o instrumento que mostra seres invisíveis a olho nu','Com ele, a cientista viu uma bactéria.'],
    ['celular:a câmera','o aparelho que registra imagens','Ana fotografou a Lua com o telefone.'],
    ['oculos:os óculos','as lentes que ajudam quem não enxerga bem','Davi usa para ler o quadro.']]);
  MOD(ano,'Módulo 7 · Céu',[cst5c,rot5c,fas5c,ins5c],'cie');

  const atm5c=C(8,'atm5c','Tempo e clima','EF05CI02',[
    ['continente:a atmosfera','a camada de ar em volta da Terra','Sem ela, não haveria ar para respirar.'],
    ['chuva:o tempo','o estado do ar em um lugar e em um momento','Hoje de manhã está chovendo.'],
    ['clima_mapa:o clima','o jeito do tempo em um lugar durante muitos anos','O Nordeste costuma ser quente o ano todo.'],
    ['vento:o vento','o ar em movimento','Ele empurra as nuvens e balança as árvores.'],
    ['frio:a temperatura','a medida do calor ou do frio','O termômetro marcou 12 graus.']]);
  const pre5c=K(8,'pre5c','Chuva, neve, granizo e geada','EF05CI02',
    {'chuva':'gotas de água que caem das nuvens','neve':'flocos de gelo que caem das nuvens','granizo':'pedras de gelo que caem das nuvens','geada':'gelo fino que se forma sobre as plantas'},
    [['chuva:gotas que molham a rua','chuva'],['guarda_chuva:água que cai no guarda-chuva','chuva'],['neve:flocos brancos no ar','neve'],['frio:cristais leves de gelo','neve'],['granizo:bolas de gelo que caem na tempestade','granizo'],['gelo:pedras de gelo que furam o telhado','granizo'],['geada:grama branca de gelo ao amanhecer','geada'],['folha:folhas cobertas por gelo fino','geada']],
    {q:'{}: que fenômeno é esse?',g:'Qual figura combina com {}?',n:'Só uma figura não combina com {}. Qual?'});
  const est5c=C(8,'est5c','As estações do ano','EF08CI13',[
    ['praia:o verão','a estação de dias mais longos e quentes','No Brasil, vai de dezembro a março.'],
    ['folhas_caindo:o outono','a estação em que muitas folhas caem','Vem logo depois do verão.'],
    ['inverno:o inverno','a estação de noites mais longas e frias','No Brasil, vai de junho a setembro.'],
    ['jardim:a primavera','a estação em que muitas plantas florescem','Vem logo depois do inverno.'],
    ['planeta_inclinado:a inclinação da Terra','a posição do planeta que causa as estações','Por causa dela, o Sol aquece mais um hemisfério de cada vez.']]);
  const bus5c=P(8,'bus5c','Bússola e ímãs','EF04CI10',[
    ['bussola:','Giramos a bússola na mão.','A agulha continua apontando o norte',['A agulha para de funcionar','A agulha aponta para a mão'],'A agulha se alinha com o ímã gigante que é a Terra.'],
    ['imã:','Aproximamos um ímã da bússola.','A agulha se desvia',['A agulha derrete','Nada acontece'],'O ímã puxa a agulha, que também é um ímã.'],
    ['prego:','Encostamos o ímã em um prego de ferro.','O prego gruda no ímã',['O prego vira madeira','O prego foge'],'O ímã atrai o ferro.'],
    ['borracha:','Encostamos o ímã em uma borracha.','Nada acontece',['A borracha gruda','A borracha vira ímã'],'A borracha não tem ferro.'],
    ['rosa_ventos:','Olhamos para o norte.','O sul fica atrás de nós',['O sul fica à direita','O sul fica na frente'],'Norte e sul são direções opostas.'],
    ['nascente:','Apontamos o braço direito para o lado onde o Sol nasce.','O norte fica à nossa frente',['O norte fica atrás','O norte fica embaixo'],'Com o leste à direita, o norte fica na frente.']]);
  MOD(ano,'Módulo 8 · Tempo e clima',[atm5c,pre5c,est5c,bus5c],'cie');

  const dan5c=K(9,'dan5c','Diferenças entre animais','EF03CI06',
    {'mamífero':'tem pelos e mama quando é filhote','ave':'tem penas, asas e bico','réptil':'tem escamas secas ou casco','anfíbio':'tem pele úmida e sofre metamorfose','peixe':'tem nadadeiras e brânquias'},
    [['gato','mamífero'],['baleia','mamífero'],['morcego','mamífero'],['golfinho','mamífero'],['galinha','ave'],['pinguim','ave'],['tucano','ave'],['jacaré','réptil'],['tartaruga','réptil'],['cobra','réptil'],['sapo','anfíbio'],['girino','anfíbio'],['tubarao','peixe'],['peixe:o peixe do rio','peixe']],
    {q:'Em que grupo fica {}?',g:'Qual destes é {}?',n:'Só um não é {}. Qual?'});
  const cpa5c=C(9,'cpa5c','Comportamento animal','EF03CI04',[
    ['bicho_pau:a camuflagem','a semelhança com o ambiente que esconde o animal','O predador passou perto e achou que era um galho.'],
    ['migracao:a migração','a viagem em grupo para outra região','As andorinhas fogem do frio todo ano.'],
    ['cachorra_filhotes:o cuidado com os filhotes','a proteção e o alimento dados aos pequenos','A mãe amamenta e aquece a ninhada.'],
    ['formigueiro:a sociedade','a vida em grupo com tarefas divididas','Há rainha, operárias e soldados na mesma casa.'],
    ['morcego_noite:o hábito noturno','o costume de ficar ativo à noite','Ele dorme de dia, de cabeça para baixo.']]);
  const cad5c=P(9,'cad5c','Equilíbrio na cadeia','EF04CI04',[
    ['cobra:','Caçaram quase todas as cobras da região.','Aumenta o número de sapos',['Aumenta o número de cobras','O capim vira cobra'],'Sem a cobra, menos sapos são comidos.'],
    ['sapo:','Os sapos sumiram da lagoa.','Aumenta o número de insetos',['Somem todos os insetos','Aumenta o número de cobras'],'O sapo comia os insetos.'],
    ['capim:','A seca matou todo o capim.','Os gafanhotos ficam sem comida',['Os gafanhotos viram capim','As cobras comem capim'],'O capim é o alimento do gafanhoto.'],
    ['gafanhoto:','Usaram veneno e mataram os gafanhotos.','Falta alimento para os sapos',['Sobra alimento para os sapos','Os sapos comem capim'],'O sapo come gafanhotos.'],
    ['fungo_tronco:','Imagine uma mata sem fungos e bactérias.','Os restos não viram adubo',['As folhas caem para cima','O solo fica mais fértil'],'São os decompositores que devolvem nutrientes ao solo.'],
    ['onca:','A mata da onça foi derrubada.','Ela perde a casa e a comida',['Ela vira animal doméstico','Ela passa a comer capim'],'Sem habitat, a onça corre risco de extinção.']]);
  const pla5c=S(9,'pla5c','Da flor à semente','EF03CI04',['flor','polen:a polinização','fruto_semente:o fruto com sementes','semente','broto'],'A abelha leva o pólen. A flor vira fruto, e do fruto saem as sementes.');
  MOD(ano,'Módulo 9 · Seres vivos',[dan5c,cpa5c,cad5c,pla5c],'cie');
});

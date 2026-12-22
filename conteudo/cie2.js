/* Ciências · 2º ano (docs/PLANO-CIENCIAS.md §4). Respostas em desenho com o nome embaixo. */
window.TRILHA_CONTEUDO.push(api=>{
  const {U,MOD,CIE,pick,shuffle,D}=api,ano=2;
  const V=(...a)=>CIE.visual(ano,...a), K=(...a)=>CIE.classifica(ano,...a), S=(...a)=>CIE.sequencia(ano,...a), T=(...a)=>CIE.toque(ano,...a);

  const amb2c=V(1,'amb2c','Vivo no ambiente','EF02CI04','Toque no ser vivo do ambiente.','Toque no que não é vivo.',
    ['árvore','flor','peixe','borboleta','capivara','cogumelo','minhoca','sapo'],['pedra','nuvem','sol','agua','solo:o solo','vento:o vento'],
    'Plantas, animais e cogumelos são seres vivos.',{nao:'Não são vivos',porque:'Pedra, água, ar e Sol fazem parte do ambiente, mas não são seres vivos.'});
  const cui2c=V(1,'cui2c','Cuidar do ambiente','EF02CI04','Quem está cuidando do ambiente?','Quem está prejudicando o ambiente?',
    ['plantar_arvore','fechar_torneira','reusar_pote','proteger_floresta','sacola_retornavel','regar'],['queimar_lixo','lavar_calcada','jogar_fora_pote','lixo_chao','cortar_arvore'],
    'Cuidar é plantar, poupar água e fazer menos lixo.',{nao:'Isto prejudica',porque:'Queimar lixo e gastar água à toa fazem mal ao ambiente.'});
  const ext2c=V(1,'ext2c','Animais ameaçados','EF02CI04','O que protege os animais?','O que ameaça os animais?',
    ['proteger_floresta','plantar_arvore','nao_cacar'],['cortar_arvore','queimar_floresta','cacar','rio_poluido:sujar os rios'],
    'Sem floresta e com caça, um animal pode sumir para sempre: é a extinção.',{nao:'O que ameaça',porque:'Derrubar a mata, queimar e caçar tiram a casa e a vida dos animais.'});
  const TRI=[['tecido','tecido_escuro','tecido_cinza','tecido_claro','Os tecidos são iguais e ficaram'],['papel','papel_escuro','papel_cinza','papel_branco','Os papéis são iguais e ficaram'],['pedra','pedra_escura','pedra_cinza','pedra_clara','As pedras são iguais e ficaram']];
  const aqs2c=U({ano,id:'aqs2c',title:'O Sol aquece',bncc:'EF02CI08',color:CIE.cores[0],intro:[
    CIE.txt('Cor escura esquenta mais',D.faixa(['tecido_claro','sol','tecido_escuro'],true,''),'Dois tecidos iguais ficam no Sol. O escuro esquenta mais que o claro.'),
    CIE.txt('Metal esquenta depressa',D.faixa(['colher','sol','colher_pau'],true,''),'No Sol, a colher de metal fica quente antes da colher de pau.')
  ],gen(l){
    const menos=l===2||(l===4&&Math.random()<.5);
    if(l>=3&&Math.random()<.4){const [a,b]=pick([['colher','colher_pau'],['lata','madeira'],['chave','borracha']]),c=menos?b:a;
      return CIE.q({p:`Os dois ficaram no Sol. Qual ${menos?'esquenta mais devagar':'esquenta mais depressa'}?`,opts:shuffle([a,b]).map(t=>CIE.Ofig(t)),ans:D.item(c).b,cls:'figs',ok:'O metal esquenta depressa no Sol.',dica:'O metal esquenta depressa no Sol.'});}
    const [,esc,cin,cla,fr]=pick(TRI),c=menos?cla:esc,ops=l===1?[esc,cla]:[esc,cin,cla];
    return CIE.q({p:`${fr} no Sol. Qual esquenta ${menos?'menos':'mais'}?`,opts:shuffle(ops).map(t=>CIE.Ofig(t)),ans:D.item(c).b,cls:'figs',ok:'A cor escura esquenta mais. A cor clara esquenta menos.',dica:'A cor escura esquenta mais. A cor clara esquenta menos.',ajuda:l===1?'A cor escura guarda mais calor do Sol.':''});
  }});
  MOD(2,'Módulo 1 · Ambiente',[amb2c,cui2c,ext2c,aqs2c],'cie');

  const cic2c=S(2,'cic2c','O animal cresce e muda','EF02CI04',[['ovo_borboleta','lagarta','casulo','borboleta'],['ovos_sapo','girino','girino_pernas','sapo'],['ovo','pintinho','galinha']],'Cada animal nasce, cresce e muda ao longo da vida.');
  const loc2c=K(2,'loc2c','Como os animais se movem','EF02CI04',
    {'anda':['anda com as patas','cavalo'],'voa':['voa com as asas','pássaro'],'nada':['nada com as nadadeiras','peixe'],'rasteja':['rasteja sem pernas pelo chão','minhoca'],'salta':['salta com as pernas de trás','sapo']},
    [['gato','anda'],['vaca','anda'],['elefante','anda'],['arara','voa'],['tucano','voa'],['borboleta','voa'],['tubarao','nada'],['golfinho','nada'],['foca','nada'],['cobra','rasteja'],['caracol','rasteja'],['coelho','salta'],['gafanhoto','salta'],['grilo','salta']],
    {q:'Como {} se move mais?',g:'Toque no animal que {}.',n:'Só um não {}. Toque nele.'});
  const com2c=K(2,'com2c','O que cada animal come','EF02CI04',
    {'só plantas':['é herbívoro: come plantas','capim'],'só animais':['é carnívoro: come outros animais','carne'],'de tudo':['é onívoro: come plantas e animais','prato_misto']},
    [['vaca','só plantas'],['cavalo','só plantas'],['coelho','só plantas'],['girafa','só plantas'],['ovelha','só plantas'],['leão','só animais'],['jacaré','só animais'],['onca','só animais'],['tubarao','só animais'],['urso','de tudo'],['galinha','de tudo'],['macaco','de tudo']],
    {q:'O que {} come?',g:'Qual animal come {}?',n:'Só um tem outra alimentação. Qual?'});
  const rev2c=K(2,'rev2c','O que cobre o corpo','EF02CI04',
    {'pelos':['os pelos aquecem o corpo','pelo'],'penas':['só as aves têm penas','pena'],'escamas':['as escamas protegem a pele','escama'],'casco':['o casco é duro e protege','casco']},
    [['cachorro','pelos'],['vaca','pelos'],['macaco','pelos'],['pato','penas'],['arara','penas'],['galo','penas'],['peixe','escamas'],['cobra','escamas'],['jacaré','escamas'],['tatu','casco'],['tartaruga','casco']],
    {q:'O que cobre o corpo {de}?',g:'Toque no animal que tem {}.',n:'Só um não tem {}. Toque nele.'});
  MOD(2,'Módulo 2 · Como vivem os animais',[cic2c,loc2c,com2c,rev2c],'cie');

  const uti2c=K(3,'uti2c','O que os animais nos dão','EF02CI04',
    {'leite':['tomamos o leite e fazemos queijo','leite'],'ovos':['as aves botam ovos','ovo'],'lã':['com a lã fazemos roupas quentes','la'],'mel':['as abelhas fazem o mel','mel']},
    [['vaca','leite'],['galinha','ovos'],['pato','ovos'],['ovelha','lã'],['abelha','mel']],
    {q:'O que vem {de}?',g:'Qual animal nos dá {}?',n:'Qual animal não nos dá {}?'});
  const pec2c=V(3,'pec2c','Animais perigosos','EF02CI04','De qual animal devemos ficar longe?','Qual animal não tem veneno nem passa doença?',
    ['escorpiao','aranha','cobra','mosquito_aedes'],['borboleta','joaninha','coelho','galinha','caracol'],'Escorpião, aranha e cobra podem ter veneno. O mosquito passa a dengue.',{nao:'Estes não têm veneno',porque:'Mesmo assim, não mexa em um animal que você não conhece.'});
  const dom2c=V(3,'dom2c','Doméstico ou silvestre','EF02CI04','Toque no animal doméstico.','Toque no animal silvestre.',
    ['gato','cachorro','vaca','galinha','ovelha','cavalo'],['onca','jacaré','tucano','capivara','mico-leão-dourado','lobo','tatu'],'Animal doméstico vive com as pessoas.',{nao:'Animal silvestre',porque:'Animal silvestre vive livre na natureza e não deve ser preso.'});
  const car2c=K(3,'car2c','Mamífero, ave ou peixe','EF02CI04',
    {'mamífero':['tem pelos e mama quando é filhote','vaca'],'ave':['tem penas, asas e bico','galinha'],'peixe':['tem nadadeiras e vive na água','peixe']},
    [['gato','mamífero'],['cachorro','mamífero'],['macaco','mamífero'],['baleia','mamífero'],['pato','ave'],['tucano','ave'],['pinguim','ave'],['tubarao','peixe'],['peixe:o peixinho','peixe'],['aquário:o peixe do aquário','peixe']],
    {q:'{} é o quê?',g:'Qual destes é {}?',n:'Só um não é {}. Qual?'});
  MOD(2,'Módulo 3 · Animais e nós',[uti2c,pec2c,dom2c,car2c],'cie');

  const par2c=T(4,'par2c','Partes da planta','EF02CI06','planta',
    {raiz:'puxa a água da terra',caule:'segura a planta em pé',folha:'faz o alimento com a luz do Sol',flor:'vira fruto',fruta:'guarda as sementes'},'Cada parte da planta tem um trabalho.');
  const nec2c=CIE.preve(ano,4,'nec2c','Do que a planta precisa','EF02CI05',[
    ['planta_agua:','A planta recebeu água e luz.','Ela cresce',['Ela seca','Ela some'],'Água e luz ajudam a planta a crescer.'],
    ['planta_escuro:','A planta ficou muitos dias no escuro.','Ela fica fraca',['Ela dá flores','Ela cresce forte'],'Sem luz, a planta não faz alimento.'],
    ['planta_seca:','Ninguém regou a planta.','Ela murcha',['Ela dá frutos','Ela cresce forte'],'Sem água, a planta seca.'],
    ['planta_luz:','Bia pôs o vaso perto da janela.','A planta recebe luz',['A planta fica no escuro','A planta fica sem ar'],'Pela janela entra a luz do Sol.'],
    ['regar:','Davi rega a planta todo dia.','A raiz puxa a água',['A folha cai','A planta seca'],'A raiz leva a água para a planta toda.'],
    ['broto:','A semente caiu na terra molhada.','Nasce um broto',['Nasce um ovo','A terra some'],'Com água, a semente germina.']]);
  const ger2c=S(4,'ger2c','Da semente à planta','EF02CI06',['semente','broto','muda','planta','fruto_semente:o fruto com sementes'],'A semente vira broto, o broto vira muda e a muda cresce.');
  const hpj2c=K(4,'hpj2c','Horta, pomar ou jardim','EF02CI06',
    {'na horta':['na horta plantamos verduras e legumes','horta'],'no pomar':['no pomar há árvores de frutas','árvore'],'no jardim':['no jardim há flores','jardim']},
    [['alface','na horta'],['cenoura','na horta'],['brócolis','na horta'],['tomate','na horta'],['quiabo','na horta'],['maçã','no pomar'],['pera','no pomar'],['limão','no pomar'],['laranja','no pomar'],['rosa','no jardim'],['flor:a margarida','no jardim'],['cravo','no jardim']],
    {q:'Onde plantamos {}?',g:'O que nós plantamos {}?',n:'Só um não fica {}. Qual?'});
  MOD(2,'Módulo 4 · Plantas',[par2c,nec2c,ger2c,hpj2c],'cie');

  const cor2c=T(5,'cor2c','Partes do corpo','EF01CI02','corpoPartes',
    {cabeca:'guarda o cérebro',tronco:'guarda o coração e os pulmões',braco:'ajuda a pegar e abraçar',perna:'ajuda a andar e correr'},'O corpo tem cabeça, tronco, braços e pernas.');
  const sen2c=K(5,'sen2c','Os cinco sentidos','EF01CI02',
    {'a visão':['vemos com os olhos','olho'],'a audição':['ouvimos com as orelhas','orelha'],'o olfato':['sentimos cheiros com o nariz','nariz'],'o paladar':['sentimos sabores com a língua','lingua'],'o tato':['sentimos o toque com a pele','dedo']},
    [['livro:ver as figuras do livro','a visão'],['lua:olhar a Lua','a visão'],['quadro:olhar um quadro','a visão'],['sino:ouvir o sino','a audição'],['tambor:ouvir o tambor','a audição'],['rosa:cheirar a rosa','o olfato'],['pão:sentir o cheiro do pão','o olfato'],['limão:sentir o azedo do limão','o paladar'],['pudim:sentir o doce do pudim','o paladar'],['gelo:sentir o gelo frio','o tato'],['la:sentir a lã macia','o tato']],
    {q:'Que sentido usamos para {}?',g:'O que fazemos com {}?',n:'Em qual destas ações não usamos {}?'});
  const exe2c=V(5,'exe2c','Movimento e descanso','EF01CI03','O que faz bem ao corpo?','O que faz mal ao corpo?',
    ['correr','brincar_tarde','dormir','beber_agua','banho'],['ficar_sem_dormir','nao_escovar','comer_sujo','fone_max:ouvir som muito alto'],'O corpo precisa de movimento, água e descanso.',{nao:'Isto faz mal',porque:'Ficar sem dormir deixa o corpo cansado.'});
  const den2c=V(5,'den2c','Cuidar dos dentes','EF01CI03','O que cuida dos dentes?','O que faz mal aos dentes?',
    ['escovar_dentes','fio_dental','escova_pasta','guardar_escova'],['nao_escovar','muito_doce_sem_escovar','dormir_sem_escovar'],'Primeiro temos 20 dentes de leite. Depois nascem os permanentes.',{sim:'Cuidar dos dentes',nao:'Isto faz mal aos dentes',porque:'Doce sem escovação pode causar cárie.'});
  MOD(2,'Módulo 5 · Corpo',[cor2c,sen2c,exe2c,den2c],'cie');

  const ori2c=K(6,'ori2c','De onde vem o alimento','EF01CI03',
    {'animal':['um animal produz','vaca'],'vegetal':['nasce de uma planta','árvore'],'mineral':['vem da natureza que não é viva','pedra']},
    [['leite','animal'],['ovo','animal'],['mel','animal'],['queijo','animal'],['carne','animal'],['maçã','vegetal'],['alface','vegetal'],['banana','vegetal'],['arroz','vegetal'],['feijao','vegetal'],['agua','mineral'],['sal','mineral']],
    {q:'Qual é a origem {de}?',g:'Qual alimento tem origem {}?',n:'Só um não tem origem {}. Qual?'});
  const ind2c=V(6,'ind2c','Natural ou de fábrica','EF01CI03','Toque no alimento natural.','Toque no alimento feito na fábrica.',
    ['maçã','banana','cenoura','ovo','milho','laranja'],['refrigerante','salgadinho','biscoito','bombom'],'Alimento natural vem direto da natureza.',{nao:'Feito na fábrica',porque:'Estes passam por máquinas e levam muito açúcar ou sal.'});
  const vir2c=S(6,'vir2c','O alimento se transforma','EF01CI03',[['vaca','leite','queijo'],['trigo','pao_crescendo:a massa','pão'],['cana','açúcar','bolo'],['flor','abelha','mel']],'O leite vira queijo, o trigo vira pão e a cana vira açúcar.');
  const pra2c=V(6,'pra2c','Prato saudável','EF01CI03','Qual é a refeição saudável?','O que não deve ser uma refeição?',
    ['prato_saudavel','prato_misto','frutas_variadas','vegetais_variados','salada_frutas:a salada de frutas'],['prato_doces','refrigerante','salgadinho','bombom'],'Um prato colorido tem verduras, legumes, arroz e feijão.',{nao:'Só de vez em quando',porque:'Doces e salgadinhos não substituem a refeição.'});
  MOD(2,'Módulo 6 · Alimentos',[ori2c,ind2c,vir2c,pra2c],'cie');

  const hig2c=V(7,'hig2c','Higiene do corpo','EF01CI03','Quem está cuidando da higiene?','Quem não está cuidando da higiene?',
    ['banho','lavar_maos','escovar_dentes','fio_dental'],['comer_sujo','nao_escovar','mao_suja'],'Banho, mãos limpas e dentes escovados evitam doenças.',{nao:'Falta higiene',porque:'A sujeira leva micróbios para dentro do corpo.'});
  const cas2c=V(7,'cas2c','Casa limpa','EF01CI03','O que deixa a casa limpa?','O que traz sujeira e insetos?',
    ['varrer','tirar_lixo','secar_poca','balde:limpar o chão'],['lixo_chao','agua_parada','comida_aberta'],'Varra, tire o lixo e não deixe água parada.',{nao:'Isto traz insetos',porque:'O mosquito da dengue nasce na água parada.'});
  const vac2c=CIE.preve(ano,7,'vac2c','Para que serve a vacina','EF01CI03',[
    ['tomar_vacina:','Davi tomou a vacina.','O corpo aprende a se defender',['O corpo cresce na hora','O dente cai'],'A vacina prepara a defesa do corpo.'],
    ['virus:','Um micróbio entrou no corpo de quem é vacinado.','A defesa já está pronta',['O corpo não faz nada','A pessoa vira vacina'],'O corpo vacinado reconhece o micróbio.'],
    ['vacina:','Muita gente da cidade tomou vacina.','A doença quase não passa',['A doença se espalha','A cidade some'],'Quem está protegido não passa a doença adiante.'],
    ['calendario:','Chegou o dia marcado na carteira.','É hora de tomar vacina',['É hora de esconder a carteira','É hora de dormir'],'A carteira mostra o dia de cada vacina.','O que fazer?'],
    ['Médica:','Bia tem medo da vacina.','Ela conversa com um adulto',['Ela foge do posto','Ela fica sem vacina'],'A picada é rápida, e a proteção dura muito.','O que ela pode fazer?']]);
  const doe2c=V(7,'doe2c','Evitar doenças','EF01CI03','O que ajuda a evitar doenças?','O que pode causar doenças?',
    ['lavar_maos','agua_tratada','secar_poca','tomar_vacina','lavar_fruta'],['comer_sujo','agua_suja','agua_parada','comida_aberta','comida_estragada:comer comida estragada'],'Mãos limpas, água tratada e vacina evitam doenças.',{nao:'Isto pode causar doença',porque:'Água suja e comida estragada têm micróbios.'});
  MOD(2,'Módulo 7 · Saúde',[hig2c,cas2c,vac2c,doe2c],'cie');

  const aci2c=V(8,'aci2c','Perigo em casa','EF02CI03','O que é perigoso?','Com o que podemos brincar?',
    ['faca','tomada','panela_quente','fogo','remedio','produto_limpeza'],['bola','livro','boneca','pipa','dado'],'Faca corta, tomada dá choque e panela quente queima.',{nao:'Pode brincar',porque:'Bola, livro e boneca não machucam.'});
  const alc2c=V(8,'alc2c','Longe das crianças','EF02CI03','O que um adulto deve guardar no alto?','O que pode ficar ao alcance da criança?',
    ['remedio','produto_limpeza','faca','comprimidos:os comprimidos'],['bola','boneca','livro','dado','maçã'],'Remédio e produto de limpeza podem envenenar. Só um adulto mexe.',{nao:'Pode ficar perto',porque:'Brinquedos, livros e frutas são seguros.'});
  const ant2c=K(8,'ant2c','Antes e hoje','EF02CI01',
    {'antigo':['era usado no tempo dos bisavós','lamparina'],'atual':['é usado nos dias de hoje','celular']},
    [['vaso_barro','antigo'],['lamparina:a lamparina de fogo','antigo'],['carrinho_madeira','antigo'],['celular:o celular','atual'],['pote_plastico','atual'],['carrinho_plastico','atual'],['lâmpada','atual'],['geladeira:a geladeira','atual']],
    {q:'{}: antigo ou atual?',g:'O que é {}?',n:'Só um não é {}. Qual?'});
  const usa2c=K(8,'usa2c','Material certo','EF02CI02',
    {'vidro':['o vidro deixa ver o outro lado','vidro'],'metal':['o metal aguenta o fogo','metal'],'madeira':['a madeira é firme','madeira'],'plástico':['o plástico é leve e não molha','plastico']},
    [['janela','vidro'],['copo','vidro'],['aquário','vidro'],['panela','metal'],['lata','metal'],['chave','metal'],['mesa','madeira'],['porta','madeira'],['carrinho_madeira:o carrinho antigo','madeira'],['pote_plastico:o pote com tampa','plástico'],['guarda_chuva','plástico'],['carrinho_plastico:o carrinho novo','plástico']],
    {q:'De que material é {}?',g:'O que é feito de {}?',n:'Só um não é de {}. Qual?'});
  MOD(2,'Módulo 8 · Acidentes e materiais',[aci2c,alc2c,ant2c,usa2c],'cie');

  const som2c=T(9,'som2c','Onde fica a sombra','EF02CI07','sombra',{sol:'dá a luz',poste:'tampa a luz',sombra:'aparece do outro lado do Sol'},'A sombra fica do lado contrário ao Sol.');
  const tam2c=V(9,'tam2c','O tamanho da sombra','EF02CI07','Toque na sombra comprida.','Toque na sombra curta.',
    ['sombra_manha:de manhã','sombra_tarde:no fim da tarde','sombra_longa:com o Sol baixo'],['sombra_meio_dia:ao meio-dia','sombra_curta:com o Sol no alto'],
    'Sol baixo faz sombra comprida. Sol no alto faz sombra curta.',{sim:'Sombra comprida',nao:'Sombra curta',porque:'Ao meio-dia o Sol está no alto e a sombra encolhe.',nomes:false});
  const pos2c=S(9,'pos2c','O caminho do Sol','EF02CI07',['amanhecer','sol_alto','poente','ceu_escuro'],'O Sol nasce, sobe, desce e se põe.');
  const cal2c=V(9,'cal2c','Proteção no Sol','EF02CI08','Quem está se cuidando no Sol?','Quem não está se cuidando no Sol?',
    ['chapeu_sol','protetor_solar','beber_agua','sombra_arvore:ficar na sombra'],['sol_sem_chapeu','sem_protetor','sem_agua'],'No Sol forte, use chapéu, protetor, sombra e água.',{nao:'Falta proteção',porque:'O Sol forte queima a pele e dá mal-estar.'});
  MOD(2,'Módulo 9 · Sol e sombra',[som2c,tam2c,pos2c,cal2c],'cie');
});

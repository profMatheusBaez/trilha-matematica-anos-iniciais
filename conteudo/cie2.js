/* Ciências · 2º ano. Conteúdo e cenas próprios segundo docs/PLANO-CIENCIAS.md §4. */
window.TRILHA_CONTEUDO.push(api=>{
  const {U,MOD,CIE,pick,shuffle,D}=api,ano=2;
  const V=(m,id,t,b,q,inv,sim,nao,por)=>CIE.visual(ano,m,id,t,b,q,inv,sim,nao,por);
  const K=(m,id,t,b,g,it,por)=>CIE.classificaVisual(ano,m,id,t,b,g,it,por);
  const S=(m,id,t,b,et,por)=>CIE.sequencia(ano,m,id,t,b,et,por);
  const T=(m,id,t,b,fig,partes,por)=>CIE.toque(ano,m,id,t,b,fig,partes,por);

  const amb2c=V(1,'amb2c','Vivo e não vivo no ambiente','EF02CI04','Toque em um ser vivo do ambiente.','Toque em algo não vivo do ambiente.',
    ['árvore','flor','peixe','gato'],['pedra','nuvem','sol','agua'],'Plantas e animais são seres vivos; rochas, água, ar e Sol não são seres vivos.');
  const cui2c=V(1,'cui2c','Cuidar do ambiente','EF02CI04','Toque em uma atitude que cuida do ambiente.','Toque em uma atitude que prejudica o ambiente.',
    ['plantar_arvore','fechar_torneira','reusar_pote'],['queimar_lixo','lavar_calcada','jogar_fora_pote'],'Cuidar do ambiente inclui poupar água, reduzir resíduos e proteger plantas.');
  const ext2c=V(1,'ext2c','Proteger espécies ameaçadas','EF02CI04','Toque em uma atitude que protege espécies ameaçadas.','Toque em uma atitude que ameaça os seres vivos.',
    ['proteger_floresta','plantar_arvore','nao_cacar'],['cortar_arvore','queimar_floresta','cacar'],'A destruição do habitat e a caça podem levar espécies à extinção.');
  const aqs2c=U({ano,id:'aqs2c',title:'O Sol aquece',bncc:'EF02CI08',color:CIE.cores[0],intro:[
    {p:'No Sol, um tecido escuro costuma aquecer mais que o mesmo tecido claro.',s:'No Sol, um tecido escuro costuma aquecer mais que o mesmo tecido claro.',html:D.cie('tecido_escuro',130)},
    {p:'Compare a mesma matéria e o mesmo tempo ao Sol.',s:'Compare a mesma matéria e o mesmo tempo ao Sol.',html:D.cie('tecido_claro',130)}
  ],gen(l){
    const [tipo,escuro,cinza,claro]=pick([['tecido','tecido_escuro','tecido_cinza','tecido_claro'],['papel','papel_escuro','papel_cinza','papel_branco'],['pedra','pedra_escura','pedra_cinza','pedra_clara']]);
    const menos=l===2||l===4,ans=menos?claro:escuro,p=`Peças iguais de ${tipo} ficaram o mesmo tempo ao Sol. Qual aquece ${menos?'menos':'mais'}?`;
    const nomes=l<=2?[escuro,claro]:[escuro,cinza,claro];
    return {t:'opc',p,s:p,opts:shuffle(nomes).map(v=>({v,h:`<span class="cie-op">${D.cie(v,95)}</span>`,a:D.cieNome(v)})),ans,cls:'cenas',ok:`${D.cieNome(ans)}.`,dica:'Compare somente a cor de peças do mesmo material.',ajuda:l===1?'A cor escura absorve mais luz do Sol.':''};
  }});
  MOD(2,'Módulo 1 · Ambiente',[amb2c,cui2c,ext2c,aqs2c],'cie');

  const cic2c=S(2,'cic2c','Ciclo de vida dos animais','EF02CI04',
    ['ovo_borboleta','lagarta','casulo','borboleta'],'A borboleta passa por ovo, lagarta, crisálida e adulto.');
  const loc2c=K(2,'loc2c','Como os animais se movem','EF02CI04',
    {'anda':'terra','voa':'ceu','nada':'agua','rasteja':'minhoca','salta':'sapo'},
    [['cavalo','anda'],['gato','anda'],['pássaro','voa'],['tucano','voa'],['peixe','nada'],['foca','nada'],['cobra','rasteja'],['minhoca','rasteja'],['sapo','salta'],['coelho','salta']],
    'Observe o movimento mais conhecido de cada animal.');
  const com2c=K(2,'com2c','Alimentação dos animais','EF02CI04',
    {'herbívoro':'folha','carnívoro':'carne','onívoro':'prato_misto'},
    [['vaca','herbívoro'],['cavalo','herbívoro'],['coelho','herbívoro'],['leão','carnívoro'],['jacaré','carnívoro'],['gato','carnívoro'],['urso','onívoro'],['galo','onívoro']],
    'Herbívoro come plantas; carnívoro come animais; onívoro come alimentos dos dois tipos.');
  const rev2c=K(2,'rev2c','Revestimento dos animais','EF02CI04',
    {'pelos':'pelo','penas':'pena','escamas':'escama','carapaça':'casco'},
    [['cachorro','pelos'],['vaca','pelos'],['pato','penas'],['tucano','penas'],['peixe','escamas'],['jacaré','escamas'],['tatu','carapaça']],
    'Observe o revestimento externo do corpo.');
  MOD(2,'Módulo 2 · Como vivem os animais',[cic2c,loc2c,com2c,rev2c],'cie');

  const uti2c=V(3,'uti2c','Animais e alimentos','EF02CI04','Toque em um animal criado para obter alimentos.','Toque em um animal silvestre que não é criado para isso.',
    ['vaca','pato','abelha'],['leão','jacaré','tucano'],'Alguns animais criados por pessoas fornecem leite, ovos ou mel.');
  const pec2c=K(3,'pec2c','Peçonhentos e transmissores','EF02CI04',
    {'peçonhento':'escorpiao','transmissor de dengue':'mosquito_aedes','nenhum dos dois':'borboleta'},
    [['escorpiao','peçonhento'],['aranha_marrom','peçonhento'],['mosquito_aedes','transmissor de dengue'],['borboleta','nenhum dos dois'],['joaninha','nenhum dos dois']],
    'Peçonhentos injetam veneno; o mosquito Aedes pode transmitir dengue. Evite tocar em animais desconhecidos.');
  const dom2c=V(3,'dom2c','Doméstico ou silvestre','EF02CI04','Toque no animal doméstico.','Toque no animal silvestre.',
    ['gato','cachorro','vaca'],['leão','jacaré','tucano'],'Animais domésticos vivem com pessoas; silvestres vivem na natureza.');
  const car2c=K(3,'car2c','Características dos animais','EF02CI04',
    {'mamífero':'pelo','ave':'pena','peixe':'escama'},
    [['gato','mamífero'],['cachorro','mamífero'],['vaca','mamífero'],['pato','ave'],['tucano','ave'],['galo','ave'],['peixe','peixe']],
    'Mamíferos têm pelos; aves têm penas; peixes têm nadadeiras.');
  MOD(2,'Módulo 3 · Animais e nós',[uti2c,pec2c,dom2c,car2c],'cie');

  const par2c=T(4,'par2c','Partes da planta','EF02CI06','planta',
    {raiz:'absorve água',caule:'sustenta a planta',folha:'ajuda na produção de alimento',flor:'pode formar fruto',fruta:'abriga sementes'},
    'Cada parte da planta tem uma função.');
  const nec2c=V(4,'nec2c','Água e luz para as plantas','EF02CI05','Toque na planta que recebeu água e luz.','Toque na planta sem água ou luz.',
    ['planta_luz','planta_agua','planta_saudavel'],['planta_escuro','planta_seca','planta_sem_luz'],'A maioria das plantas precisa de água e luz para crescer.');
  const ger2c=S(4,'ger2c','Germinação','EF02CI06',
    ['semente','broto','muda','planta'],'A semente germina, forma um broto e cresce até virar planta.');
  const hpj2c=K(4,'hpj2c','Horta, pomar ou jardim','EF02CI06',
    {'horta':'cenoura','pomar':'maçã','jardim':'flor'},
    [['alface','horta'],['cenoura','horta'],['brócolis','horta'],['maçã','pomar'],['pera','pomar'],['limão','pomar'],['rosa','jardim'],['flor','jardim']],
    'Horta tem hortaliças; pomar, árvores frutíferas; jardim, plantas ornamentais.');
  MOD(2,'Módulo 4 · Plantas',[par2c,nec2c,ger2c,hpj2c],'cie');

  const cor2c=T(5,'cor2c','Partes do corpo','EF02CI04','corpoPartes',
    {cabeca:'abriga os órgãos dos sentidos',tronco:'liga as partes do corpo',braco:'ajuda a pegar',perna:'ajuda a caminhar'},
    'Nosso corpo tem cabeça, tronco, braços e pernas.');
  const sen2c=K(5,'sen2c','Sentidos e órgãos','EF02CI04',
    {'visão':'olho','audição':'orelha','olfato':'nariz','paladar':'lingua','tato':'dedo'},
    [['sol','visão'],['sino','audição'],['flor','olfato'],['sopa','paladar'],['toalha','tato']],
    'Cada sentido usa partes do corpo para perceber o ambiente.');
  const exe2c=V(5,'exe2c','Exercício e descanso','EF02CI04','Toque em um hábito que ajuda o corpo.','Toque em um hábito que prejudica o corpo.',
    ['correr','brincar_tarde','dormir'],['ficar_sem_dormir','nao_escovar','comer_sujo'],'Movimento, descanso e higiene ajudam a cuidar do corpo.');
  const den2c=V(5,'den2c','Dentes de leite e permanentes','EF02CI04','Toque no cuidado com os dentes.','Toque em uma atitude que prejudica os dentes.',
    ['escovar_dentes','fio_dental','guardar_escova'],['nao_escovar','muito_doce_sem_escovar','dormir_sem_escovar'],'Os dentes de leite são 20; depois chegam os permanentes. Escove os dentes todos os dias.');
  MOD(2,'Módulo 5 · Corpo',[cor2c,sen2c,exe2c,den2c],'cie');

  const ori2c=K(6,'ori2c','Origem dos alimentos','EF02CI01',
    {'animal':'vaca','vegetal':'árvore','mineral':'pedra'},
    [['leite','animal'],['ovo','animal'],['mel','animal'],['maçã','vegetal'],['alface','vegetal'],['banana','vegetal'],['agua','mineral'],['sal','mineral']],
    'Alimentos podem ter origem animal, vegetal ou mineral.');
  const ind2c=V(6,'ind2c','Natural ou industrializado','EF02CI01','Toque no alimento pouco processado.','Toque no alimento industrializado.',
    ['maçã','banana','cenoura'],['refrigerante','salgadinho','biscoito'],'Alimentos industrializados passam por etapas de fabricação.');
  const vir2c=K(6,'vir2c','Transformar alimentos','EF02CI01',
    {'vira queijo':'queijo','vira pão':'pão','vira açúcar':'açúcar'},
    [['leite','vira queijo'],['trigo','vira pão'],['cana','vira açúcar']],
    'Leite pode virar queijo; trigo, pão; cana-de-açúcar, açúcar.');
  const pra2c=V(6,'pra2c','Prato saudável','EF02CI01','Toque na refeição com alimentos variados.','Toque na refeição só de doces ou ultraprocessados.',
    ['prato_saudavel','frutas_variadas','vegetais_variados'],['prato_doces','refrigerante','salgadinho'],'Uma refeição variada pode reunir vegetais, grãos e fontes de proteína.');
  MOD(2,'Módulo 6 · Alimentos',[ori2c,ind2c,vir2c,pra2c],'cie');

  const hig2c=V(7,'hig2c','Higiene do corpo','EF02CI04','Toque em um cuidado de higiene.','Toque em uma atitude sem higiene.',
    ['banho','lavar_maos','escovar_dentes'],['comer_sujo','nao_escovar','mao_suja'],'Banho, mãos limpas e dentes escovados ajudam a prevenir doenças.');
  const cas2c=V(7,'cas2c','Casa limpa e lixo','EF02CI04','Toque em um cuidado com a casa.','Toque no que deixa a casa suja ou favorece mosquitos.',
    ['varrer','tirar_lixo','secar_poca'],['lixo_chao','agua_parada','comida_aberta'],'Limpar a casa, guardar alimentos e evitar água parada ajudam a prevenir doenças.');
  const vac2c=V(7,'vac2c','Para que serve a vacina','EF02CI04','Toque no que ajuda a preparar as defesas do corpo contra uma doença.','Toque em um objeto que não é vacina.',
    ['vacina'],['remedio','pente','toalha'],'Vacinas ajudam o corpo a se defender de doenças específicas.');
  const doe2c=V(7,'doe2c','Evitar doenças','EF02CI04','Toque em uma atitude que ajuda a evitar doenças.','Toque em uma situação que pode favorecer doenças.',
    ['lavar_maos','agua_tratada','secar_poca'],['comer_sujo','agua_suja','agua_parada'],'Lavar as mãos, usar água tratada e evitar água parada são cuidados de prevenção.');
  MOD(2,'Módulo 7 · Saúde',[hig2c,cas2c,vac2c,doe2c],'cie');

  const aci2c=V(8,'aci2c','Perigos em casa','EF02CI03','Toque em algo perigoso para uma criança mexer sozinha.','Toque em um objeto de brincar ou ler.',
    ['faca','tomada','panela_quente'],['bola','livro','boneca'],'Não mexa em faca, tomada ou panela quente sem um adulto.');
  const alc2c=V(8,'alc2c','Produtos fora do alcance','EF02CI03','Toque no que deve ficar fora do alcance de crianças.','Toque em um brinquedo ou livro.',
    ['remedio','produto_limpeza','faca'],['bola','boneca','livro'],'Remédios e produtos de limpeza devem ser guardados por adultos.');
  const ant2c=V(8,'ant2c','Objetos de antes e de hoje','EF02CI01','Toque em um objeto associado a materiais usados antigamente.','Toque em um objeto de material industrial atual.',
    ['vaso_barro','carrinho_madeira','lamparina'],['pote_plastico','carrinho_plastico','lâmpada'],'Objetos mudam com o tempo; barro, madeira, vidro e plástico são materiais diferentes.');
  const usa2c=K(8,'usa2c','Material para cada uso','EF02CI02',
    {'vidro':'vidro','metal':'metal','madeira':'madeira','plástico':'plastico'},
    [['janela','vidro'],['copo','vidro'],['panela','metal'],['lata','metal'],['mesa','madeira'],['carrinho_madeira','madeira'],['pote_plastico','plástico'],['guarda_chuva','plástico']],
    'Escolhemos materiais pelas propriedades necessárias para cada objeto.');
  MOD(2,'Módulo 8 · Acidentes e materiais',[aci2c,alc2c,ant2c,usa2c],'cie');

  const som2c=T(9,'som2c','Onde fica a sombra','EF02CI07','sombra',
    {sol:'ilumina o poste',poste:'bloqueia parte da luz',sombra:'fica do lado oposto ao Sol'},
    'A sombra aparece onde o objeto bloqueia a luz do Sol.');
  const tam2c=V(9,'tam2c','Tamanho da sombra','EF02CI07','Toque na sombra comprida.','Toque na sombra curta.',
    ['sombra_longa','sombra_manha','sombra_tarde'],['sombra_curta','sombra_meio_dia','sombra_pequena'],'Perto do meio-dia, a sombra costuma ser mais curta que de manhã ou no fim da tarde.');
  const pos2c=S(9,'pos2c','O Sol no céu','EF02CI07',
    ['amanhecer','sol_alto','poente'],'O Sol parece nascer, subir e se pôr; é a Terra que gira.');
  const cal2c=V(9,'cal2c','Proteger-se do Sol','EF02CI08','Toque em um cuidado ao ficar ao ar livre sob Sol forte.','Toque em uma situação sem proteção adequada.',
    ['chapeu_sol','protetor_solar','beber_agua'],['sol_sem_chapeu','sem_protetor','sem_agua'],'Sombra, roupa adequada, protetor solar e água ajudam a se proteger.');
  MOD(2,'Módulo 9 · Sol e sombra',[som2c,tam2c,pos2c,cal2c],'cie');
});

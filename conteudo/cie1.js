/* Ciências · 1º ano. Conteúdo e cenas próprios segundo docs/PLANO-CIENCIAS.md §3. */
window.TRILHA_CONTEUDO.push(api=>{
  const {MOD,CIE}=api,ano=1;
  const V=(m,id,t,b,q,inv,sim,nao,por)=>CIE.visual(ano,m,id,t,b,q,inv,sim,nao,por);
  const K=(m,id,t,b,g,it,por)=>CIE.classificaVisual(ano,m,id,t,b,g,it,por);
  const S=(m,id,t,b,et,por)=>CIE.sequencia(ano,m,id,t,b,et,por);
  const T=(m,id,t,b,fig,partes,por)=>CIE.toque(ano,m,id,t,b,fig,partes,por);

  const viv1c=V(1,'viv1c','Vivo ou não vivo','EF02CI04','Toque no ser vivo.','Toque no que não é vivo.',
    ['árvore','flor','peixe','gato'],['pedra','nuvem','bola','lata'],'Ser vivo nasce, cresce e precisa de alimento.');
  const nat1c=V(1,'nat1c','Da natureza ou fabricado','EF01CI01','Toque no que vem da natureza.','Toque no que foi feito por pessoas.',
    ['árvore','pedra','sol','peixe'],['casa','carro','bola','lata'],'A natureza tem plantas, animais, água, solo e Sol.');
  const pla1c=T(1,'pla1c','Partes da planta','EF02CI06','planta',
    {raiz:'absorve água do solo',caule:'sustenta a planta',folha:'ajuda a produzir alimento',flor:'pode formar fruto',fruta:'protege a semente'},
    'Observe a raiz, o caule, as folhas, a flor e o fruto.');
  const ond1c=K(1,'ond1c','Como se deslocam','EF02CI04',
    {'anda na terra':'terra','nada na água':'agua','voa no ar':'ceu'},
    [['cavalo','anda na terra'],['gato','anda na terra'],['peixe','nada na água'],['foca','nada na água'],['pássaro','voa no ar'],['tucano','voa no ar']],
    'Observe como cada animal se desloca.');
  MOD(1,'Módulo 1 · Seres vivos',[viv1c,nat1c,pla1c,ond1c],'cie');

  const cob1c=K(2,'cob1c','Pelos, penas e escamas','EF02CI04',
    {'pelos':'pelo','penas':'pena','escamas':'escama','carapaça':'casco'},
    [['gato','pelos'],['vaca','pelos'],['pato','penas'],['tucano','penas'],['peixe','escamas'],['jacaré','escamas'],['tatu','carapaça']],
    'Observe o revestimento do corpo do animal.');
  const nas1c=K(2,'nas1c','Como nasce o filhote','EF02CI04',
    {'nasce de ovo':'ovo','nasce da barriga':'bebê'},
    [['pato','nasce de ovo'],['jacaré','nasce de ovo'],['tucano','nasce de ovo'],['gato','nasce da barriga'],['vaca','nasce da barriga'],['cachorro','nasce da barriga']],
    'Aves e répteis botam ovos; mamíferos nascem da barriga da mãe.');
  const dom1c=V(2,'dom1c','Doméstico ou silvestre','EF02CI04','Toque no animal doméstico.','Toque no animal silvestre.',
    ['gato','cachorro','vaca'],['leão','tucano','jacaré'],'Animais domésticos convivem com pessoas; silvestres vivem na natureza.');
  const uti1c=K(2,'uti1c','O que os animais fornecem','EF02CI04',
    {'leite':'leite','ovo':'ovo','lã':'la','mel':'mel'},
    [['vaca','leite'],['pato','ovo'],['ovelha','lã'],['abelha','mel']],
    'Os animais podem fornecer alimentos e materiais.');
  MOD(1,'Módulo 2 · Animais',[cob1c,nas1c,dom1c,uti1c],'cie');

  const cor1c=T(3,'cor1c','Partes do corpo','EF01CI02','corpoPartes',
    {cabeca:'abriga olhos, ouvidos, nariz e boca',tronco:'liga a cabeça aos membros',braco:'ajuda a pegar objetos',perna:'ajuda a andar'},
    'Cabeça, tronco, braços e pernas são partes do corpo.');
  const sen1c=V(3,'sen1c','Os cinco sentidos','EF01CI02','Toque no que produz um som para ouvir.','Toque no que podemos cheirar.',
    ['sino','rádio','violino'],['flor','rosa','sabonete'],'O ouvido percebe sons; o nariz percebe cheiros.');
  const qua1c=K(3,'qua1c','Órgãos dos sentidos','EF01CI02',
    {'visão':'olho','audição':'orelha','olfato':'nariz','paladar':'lingua','tato':'dedo'},
    [['sol','visão'],['sino','audição'],['flor','olfato'],['sopa','paladar'],['pelo','tato']],
    'Olhos veem, orelhas ouvem, nariz cheira, língua sente sabores e pele percebe o toque.');
  const dif1c=V(3,'dif1c','Respeitar as diferenças','EF01CI04','Toque na atitude de respeito.','Toque na atitude que machuca ou exclui.',
    ['amigos','ajudar','compartilhar'],['briga','excluir','empurrar'],'As pessoas têm diferenças e merecem respeito.');
  MOD(1,'Módulo 3 · Meu corpo',[cor1c,sen1c,qua1c,dif1c],'cie');

  const hig1c=V(4,'hig1c','Objetos de higiene','EF01CI03','Toque em um objeto de higiene.','Toque no que não usamos para higiene.',
    ['escova','sabonete','toalha','pente'],['bola','carro','lata','dado'],'Objetos de higiene ajudam a cuidar do corpo.');
  const mao1c=V(4,'mao1c','Quando lavar as mãos','EF01CI03','Toque em um momento de lavar as mãos.','Toque em uma atividade que não exige lavar as mãos logo depois.',
    ['antes_comer','apos_banheiro','mao_suja'],['dormir','ler','ouvir_musica'],'Lave as mãos antes de comer, após usar o banheiro e quando estiverem sujas.');
  const den1c=S(4,'den1c','Escovar os dentes','EF01CI03',
    ['escova_pasta','escovar_dentes','cuspir','guardar_escova'],'Escove todas as faces dos dentes e guarde a escova limpa.');
  const sau1c=V(4,'sau1c','Hábitos saudáveis','EF01CI03','Toque no hábito que cuida da saúde.','Toque no hábito que prejudica a saúde.',
    ['lavar_maos','dormir','correr'],['comer_sujo','ficar_sem_dormir','nao_escovar'],'Higiene, descanso e movimento ajudam a cuidar da saúde.');
  MOD(1,'Módulo 4 · Higiene',[hig1c,mao1c,den1c,sau1c],'cie');

  const fru1c=K(5,'fru1c','Fruta, verdura ou legume','EF01CI03',
    {'fruta':'maçã','verdura':'alface','legume':'cenoura'},
    [['banana','fruta'],['maçã','fruta'],['pera','fruta'],['alface','verdura'],['brócolis','verdura'],['cenoura','legume'],['quiabo','legume']],
    'Nesta atividade, usamos os nomes dos alimentos como aparecem na feira.');
  const sad1c=V(5,'sad1c','Todos os dias ou às vezes','EF01CI03','Toque no alimento que pode fazer parte das refeições diárias.','Toque no doce para comer só às vezes.',
    ['maçã','banana','brócolis','alface'],['bombom','pudim','açúcar'],'Frutas e hortaliças ajudam a variar a alimentação; doces ficam para algumas ocasiões.');
  const veg1c=K(5,'veg1c','Vem da planta ou do animal','EF01CI03',
    {'vem da planta':'árvore','vem do animal':'vaca'},
    [['maçã','vem da planta'],['banana','vem da planta'],['alface','vem da planta'],['leite','vem do animal'],['ovo','vem do animal'],['mel','vem do animal']],
    'Observe de onde cada alimento veio.');
  const lav1c=V(5,'lav1c','Lavar antes de comer','EF01CI03','Toque no cuidado antes de comer.','Toque no que não é um cuidado antes de comer.',
    ['lavar_fruta','lavar_maos','lavar_verdura'],['comer_sujo','mao_suja','lixo'],'Lave as mãos e os vegetais antes de preparar ou comer.');
  MOD(1,'Módulo 5 · Alimentação',[fru1c,sad1c,veg1c,lav1c],'cie');

  const mat1c=K(6,'mat1c','De que é feito','EF01CI01',
    {'madeira':'madeira','metal':'metal','vidro':'vidro','plástico':'plastico','papel':'papel'},
    [['mesa','madeira'],['lata','metal'],['copo','vidro'],['pote_plastico','plástico'],['livro','papel']],
    'Objetos diferentes podem ser feitos de materiais diferentes.');
  const pro1c=CIE.visualDuplo(ano,6,'pro1c','Duro, mole e transparente','EF01CI01',[
    ['Toque no material duro.','Toque no material mole.',['pedra','metal','madeira'],['toalha','la','esponja'],'Duro resiste à pressão; mole se deforma mais facilmente.'],
    ['Toque no material transparente.','Toque no material que não deixa ver através.',['vidro','copo','janela'],['madeira','papel','metal'],'Transparente deixa a luz atravessar e permite ver do outro lado.']
  ]);
  const lix1c=K(6,'lix1c','Cada lixo na lixeira','EF01CI01',
    {'papel azul':'lixeira_azul','plástico vermelho':'lixeira_vermelha','vidro verde':'lixeira_verde','metal amarelo':'lixeira_amarela'},
    [['papel','papel azul'],['livro','papel azul'],['plastico','plástico vermelho'],['pote_plastico','plástico vermelho'],['vidro','vidro verde'],['copo','vidro verde'],['metal','metal amarelo'],['lata','metal amarelo']],
    'Azul recebe papel; vermelho, plástico; verde, vidro; amarelo, metal.');
  const reu1c=V(6,'reu1c','Reutilizar objetos','EF01CI01','Toque na atitude de usar um objeto novamente.','Toque na atitude de desperdiçar.',
    ['reusar_pote','sacola_retornavel','doar_roupa'],['jogar_fora_pote','queimar_lixo','desperdicar_papel'],'Reutilizar é usar de novo antes de descartar.');
  MOD(1,'Módulo 6 · Materiais',[mat1c,pro1c,lix1c,reu1c],'cie');

  const agu1c=V(7,'agu1c','Usos da água','EF01CI01','Toque em um uso da água.','Toque em uma atividade que não precisa de água.',
    ['beber_agua','lavar_maos','regar'],['ler','dormir','ouvir_musica'],'Usamos água para beber, lavar e cuidar de plantas.');
  const eco1c=V(7,'eco1c','Economizar água','EF01CI01','Toque em uma atitude que economiza água.','Toque em uma atitude que desperdiça água.',
    ['fechar_torneira','banho_curto','reusar_agua'],['torneira_aberta','banho_longo','lavar_calcada'],'Feche a torneira e evite usar água sem necessidade.');
  const sol1c=V(7,'sol1c','O que há no solo','EF01CI01','Toque em algo que pode estar no solo.','Toque no que fica no céu.',
    ['pedra','raiz','minhoca'],['sol','lua','nuvem'],'O solo tem partes de rochas, restos de seres vivos, raízes e animais.');
  const ar1c=V(7,'ar1c','Onde percebemos o ar','EF01CI01','Toque no que o vento pode mover.','Toque no que o vento comum não consegue mover.',
    ['pipa','bandeira','folha'],['pedra','casa','carro'],'O ar em movimento é o vento.');
  MOD(1,'Módulo 7 · Água, solo e ar',[agu1c,eco1c,sol1c,ar1c],'cie');

  const dno1c=V(8,'dno1c','Dia ou noite','EF01CI05','Toque na cena de dia.','Toque na cena de noite.',
    ['sol','ceu_azul','sombra_curta'],['lua','estrela','ceu_escuro'],'O Sol ilumina o dia; à noite vemos o céu escuro.');
  const per1c=K(8,'per1c','Manhã, tarde ou noite','EF01CI05',
    {'manhã':'amanhecer','tarde':'sol_alto','noite':'lua'},
    [['cafe_manha','manhã'],['amanhecer','manhã'],['brincar_tarde','tarde'],['sol_alto','tarde'],['dormir','noite'],['ceu_escuro','noite']],
    'Manhã vem primeiro, depois tarde e, por fim, noite.');
  const rot1c=S(8,'rot1c','Rotina do dia','EF01CI05',
    ['amanhecer','cafe_manha','brincar_tarde','dormir'],'Ao longo do dia, as atividades acontecem em ordem.');
  const ceu1c=V(8,'ceu1c','O que vemos no céu','EF01CI05','Toque em algo que pode aparecer no céu.','Toque em algo que fica no chão.',
    ['sol','lua','nuvem','estrela'],['pedra','mesa','casa'],'Sol, Lua, nuvens e estrelas podem ser vistos no céu.');
  MOD(1,'Módulo 8 · Dia e noite',[dno1c,per1c,rot1c,ceu1c],'cie');

  const sem1c=S(9,'sem1c','Dias da semana','EF01CI05',
    ['dia_seg','dia_ter','dia_qua','dia_qui','dia_sex','dia_sab','dia_dom'],'Os sete dias formam uma semana e seguem uma ordem.');
  const mes1c=S(9,'mes1c','Meses do ano','EF01CI05',
    ['mes_jan','mes_fev','mes_mar','mes_abr','mes_mai','mes_jun','mes_jul','mes_ago','mes_set','mes_out','mes_nov','mes_dez'],'O ano tem doze meses em sequência.');
  const est1c=K(9,'est1c','Estações do ano','EF01CI05',
    {'verão':'sol','outono':'folha_seca','inverno':'casaco','primavera':'flor'},
    [['praia','verão'],['sol_alto','verão'],['folha_seca','outono'],['folhas_caindo','outono'],['casaco','inverno'],['frio','inverno'],['flor','primavera'],['jardim','primavera']],
    'As estações mudam ao longo do ano; o tempo pode variar em cada região.');
  const ont1c=S(9,'ont1c','Ontem, hoje e amanhã','EF01CI05',
    ['ontem','hoje','amanha'],'Ontem passou; hoje é o dia atual; amanhã será o próximo dia.');
  MOD(1,'Módulo 9 · O tempo passa',[sem1c,mes1c,est1c,ont1c],'cie');
});

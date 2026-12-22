/* Ciências · 1º ano (docs/PLANO-CIENCIAS.md §3). O 1º ano ainda não lê: as respostas são desenhos. */
window.TRILHA_CONTEUDO.push(api=>{
  const {U,MOD,CIE,D,rnd,shuffle}=api,ano=1;
  const V=(...a)=>CIE.visual(ano,...a), K=(...a)=>CIE.classifica(ano,...a), S=(...a)=>CIE.sequencia(ano,...a), T=(...a)=>CIE.toque(ano,...a);

  const viv1c=V(1,'viv1c','Ser vivo','EF02CI04','Toque no ser vivo.','Toque no que não é vivo.',
    ['árvore','gato','flor','peixe','joaninha','sapo','pássaro','cachorro'],['pedra','nuvem','bola','lata','sol','carro','livro','casa'],
    'Ser vivo nasce, cresce e precisa de alimento.',{nao:'Estes não são vivos',porque:'Eles não nascem, não crescem e não se alimentam.'});
  const nat1c=V(1,'nat1c','Da natureza','EF01CI01','Toque no que vem da natureza.','Toque no que foi feito por pessoas.',
    ['árvore','pedra','sol','peixe','nuvem','flor','maçã','gota'],['casa','carro','bola','lata','mesa','livro','xícara','avião'],
    'A natureza já existia antes das pessoas: plantas, animais, água e pedras.',{nao:'Feito pelas pessoas',porque:'As pessoas fabricam casas, carros e brinquedos.'});
  const pla1c=T(1,'pla1c','Partes da planta','EF02CI06','planta',
    {raiz:'puxa a água da terra',caule:'segura a planta em pé',folha:'recebe a luz do Sol',flor:'vira fruto',fruta:'guarda as sementes'},'A planta tem raiz, caule, folhas, flor e fruto.');
  const ond1c=K(1,'ond1c','Onde ele se desloca?','EF02CI04',
    {'anda na terra':['usa as patas para andar no chão','cavalo'],'nada na água':['usa nadadeiras para nadar','golfinho'],'voa no ar':['bate as asas para voar','borboleta']},
    [['gato','anda na terra'],['cachorro','anda na terra'],['vaca','anda na terra'],['elefante','anda na terra'],['peixe','nada na água'],['baleia','nada na água'],['tubarao','nada na água'],['foca','nada na água'],
     ['pássaro','voa no ar'],['tucano','voa no ar'],['abelha','voa no ar'],['morcego','voa no ar']],
    {q:'Como {} se desloca?',g:'Toque no animal que {}.',n:'Só um não {}. Toque nele.'});
  MOD(1,'Módulo 1 · Seres vivos',[viv1c,nat1c,pla1c,ond1c],'cie');

  const cob1c=K(2,'cob1c','O que cobre o corpo?','EF02CI04',
    {'pelos':['pelos aquecem o corpo','pelo'],'penas':['só as aves têm penas','pena'],'escamas':['escamas protegem a pele','escama'],'casco':['o casco é duro e protege','casco']},
    [['gato','pelos'],['cachorro','pelos'],['urso','pelos'],['pato','penas'],['tucano','penas'],['galinha','penas'],['peixe','escamas'],['cobra','escamas'],['tartaruga','casco'],['tatu','casco']],
    {q:'O que cobre o corpo {de}?',g:'Toque no animal que tem {}.',n:'Só um não tem {}. Toque nele.'});
  const nas1c=K(2,'nas1c','Como nasce o filhote','EF02CI04',
    {'sai do ovo':['a mãe bota ovos e o filhote sai deles','ovo'],'sai da barriga':['o filhote cresce na barriga da mãe','bebê']},
    [['pato','sai do ovo'],['jacaré','sai do ovo'],['tucano','sai do ovo'],['galinha','sai do ovo'],['tartaruga','sai do ovo'],['gato','sai da barriga'],['vaca','sai da barriga'],['cachorro','sai da barriga'],['cavalo','sai da barriga'],['baleia','sai da barriga']],
    {q:'Como nasce o filhote {de}?',g:'Toque no animal que {}.',n:'Só um não {}. Toque nele.'});
  const dom1c=V(2,'dom1c','Animal doméstico','EF02CI04','Toque no animal doméstico.','Toque no animal silvestre.',
    ['gato','cachorro','vaca','galinha','cavalo','ovelha'],['leão','tucano','jacaré','onca','macaco','girafa'],
    'Animal doméstico vive perto das pessoas e recebe cuidados.',{nao:'Animal silvestre',porque:'Animal silvestre vive livre na natureza.'});
  const uti1c=K(2,'uti1c','O que cada animal dá','EF02CI04',
    {'leite':['a vaca e a cabra dão leite','leite'],'ovo':['as aves botam ovos','ovo'],'lã':['a lã vem do pelo da ovelha','la'],'mel':['as abelhas fazem o mel','mel']},
    [['vaca','leite'],['galinha','ovo'],['pato','ovo'],['ovelha','lã'],['abelha','mel']],
    {q:'O que vem {de}?',g:'Qual animal dá {}?',n:'Qual animal não dá {}?'});
  MOD(1,'Módulo 2 · Animais',[cob1c,nas1c,dom1c,uti1c],'cie');

  const cor1c=T(3,'cor1c','Partes do corpo','EF01CI02','corpoPartes',
    {cabeca:'tem os olhos, o nariz e a boca',tronco:'fica no meio do corpo',braco:'pega os objetos',perna:'ajuda a andar'},'O corpo tem cabeça, tronco, braços e pernas.');
  const sen1c=K(3,'sen1c','Ver, ouvir e cheirar','EF01CI02',
    {'ouvir':['ouvimos sons com as orelhas','orelha'],'cheirar':['sentimos cheiros com o nariz','nariz'],'provar':['sentimos o gosto com a língua','lingua']},
    [['sino','ouvir'],['rádio','ouvir'],['violino','ouvir'],['tambor','ouvir'],['flor','cheirar'],['rosa','cheirar'],['sabonete','cheirar'],['bombom','provar'],['maçã','provar'],['pudim','provar'],['queijo','provar']],
    {q:'O que mais fazemos com {}?',g:'Toque no que serve mais para {}.',n:'Só um não serve para {}. Qual?'});
  const qua1c=K(3,'qua1c','Que parte do corpo usa?','EF01CI02',
    {'os olhos':['com os olhos nós vemos','olho'],'as orelhas':['com as orelhas nós ouvimos','orelha'],'o nariz':['com o nariz sentimos cheiros','nariz'],'a língua':['com a língua sentimos sabores','lingua'],'as mãos':['com a pele das mãos sentimos o toque','dedo']},
    [['lua:ver a Lua','os olhos'],['livro:ver as figuras','os olhos'],['ceu_azul:olhar o céu','os olhos'],['sino:ouvir o sino','as orelhas'],['ouvir_musica:ouvir música','as orelhas'],['tambor:ouvir o tambor','as orelhas'],['rosa:cheirar a rosa','o nariz'],['sabonete:sentir o cheirinho do sabonete','o nariz'],['sopa:sentir o gosto da sopa','a língua'],['bombom:sentir o doce','a língua'],['gelo:sentir o gelo frio','as mãos'],['la:sentir a lã macia','as mãos']],
    {q:'O que usamos para {}?',g:'O que fazemos com {}?',n:'Em qual destas ações não usamos {}?'});
  const dif1c=V(3,'dif1c','Respeito e amizade','EF01CI04','Toque na atitude de respeito.','Toque na atitude que machuca.',
    ['amigos','ajudar','compartilhar','abracar'],['briga','excluir','empurrar'],'As pessoas são diferentes, e todas merecem respeito.',{nao:'Isto machuca',porque:'Brigar, empurrar e deixar de fora machucam o outro.'});
  MOD(1,'Módulo 3 · Meu corpo',[cor1c,sen1c,qua1c,dif1c],'cie');

  const hig1c=V(4,'hig1c','Objetos de higiene','EF01CI03','Toque no que usamos para a higiene.','Toque no que não serve para a higiene.',
    ['escova','sabonete','toalha','pente','pasta','esponja'],['bola','carro','lata','dado','pipa','livro'],'Estes objetos ajudam a deixar o corpo limpo.',{nao:'Estes servem para outra coisa',porque:'Bola e carrinho são para brincar.'});
  const mao1c=V(4,'mao1c','Hora de lavar as mãos','EF01CI03','Quando é hora de lavar as mãos?','Quando não é preciso lavar as mãos?',
    ['antes_comer','apos_banheiro','mao_suja:quando a mão está suja'],['dormir:quando vou dormir','ouvir_musica:quando ouço música','ler:quando vou ler'],
    'Lave as mãos antes de comer, depois do banheiro e quando estiverem sujas.',{nao:'Nestas horas não é preciso',porque:'Dormir, ler e ouvir música não sujam as mãos.'});
  const den1c=S(4,'den1c','Escovar os dentes','EF01CI03',['escova_pasta','escovar_dentes','cuspir','guardar_escova'],'Primeiro a pasta, depois escovar, cuspir e guardar a escova.');
  const sau1c=V(4,'sau1c','Hábitos que fazem bem','EF01CI03','Toque no hábito que faz bem.','Toque no hábito que faz mal.',
    ['lavar_maos','dormir','correr','escovar_dentes','beber_agua','banho'],['comer_sujo','ficar_sem_dormir','nao_escovar','muito_doce_sem_escovar'],'Higiene, descanso, água e movimento fazem bem.',{nao:'Hábitos que fazem mal',porque:'Ficar sem dormir e sem higiene faz mal ao corpo.'});
  MOD(1,'Módulo 4 · Higiene',[hig1c,mao1c,den1c,sau1c],'cie');

  const fru1c=K(5,'fru1c','Fruta, verdura ou legume','EF01CI03',
    {'fruta':['fruta é docinha e tem semente','maçã'],'verdura':['da verdura comemos as folhas e as flores','alface'],'legume':['legume vai na sopa e na salada','cenoura']},
    [['banana','fruta'],['uva','fruta'],['pera','fruta'],['laranja','fruta'],['alface','verdura'],['brócolis','verdura'],['cenoura','legume'],['quiabo','legume'],['batata','legume'],['abobora','legume']],
    {q:'{} é o quê?',g:'Qual destes é {}?',n:'Só um não é {}. Qual?'});
  const sad1c=V(5,'sad1c','Comer todo dia','EF01CI03','O que faz bem comer todo dia?','O que é para comer só às vezes?',
    ['maçã','banana','brócolis','alface','cenoura','feijao','arroz'],['bombom','pudim','refrigerante','salgadinho','biscoito'],'Frutas, verduras, arroz e feijão fazem bem todo dia.',{nao:'Só às vezes',porque:'Doces e refrigerantes ficam para dias especiais.'});
  const veg1c=K(5,'veg1c','Da planta ou do animal','EF01CI03',
    {'da planta':['nasce em uma planta','árvore'],'do animal':['um animal produz','vaca']},
    [['maçã','da planta'],['banana','da planta'],['alface','da planta'],['cenoura','da planta'],['milho','da planta'],['uva','da planta'],['leite','do animal'],['ovo','do animal'],['mel','do animal'],['queijo','do animal'],['carne','do animal']],
    {q:'De onde vem {}?',g:'Toque no alimento que vem {}.',n:'Só um não vem {}. Qual?'});
  const lav1c=V(5,'lav1c','Cuidados antes de comer','EF01CI03','Toque no cuidado antes de comer.','Toque no que faz mal.',
    ['lavar_fruta','lavar_maos','lavar_verdura'],['comer_sujo','comida_aberta','lixo_chao'],'Lave as mãos, as frutas e as verduras antes de comer.',{nao:'Isto faz mal',porque:'Mão suja e comida aberta podem causar doença.'});
  MOD(1,'Módulo 5 · Alimentação',[fru1c,sad1c,veg1c,lav1c],'cie');

  const mat1c=K(6,'mat1c','De que é feito?','EF01CI01',
    {'madeira':['a madeira vem das árvores','madeira'],'metal':['o metal é duro e brilha','metal'],'vidro':['o vidro é transparente e pode quebrar','vidro'],'plástico':['o plástico é leve','plastico'],'papel':['o papel dobra e rasga','papel']},
    [['mesa','madeira'],['porta','madeira'],['violino','madeira'],['lata','metal'],['chave','metal'],['panela','metal'],['copo','vidro'],['taça','vidro'],['pote_plastico:o pote com tampa','plástico'],['carrinho_plastico:o carrinho','plástico'],['livro','papel'],['caixa','papel']],
    {q:'De que material é {}?',g:'Toque no que é feito de {}.',n:'Só um não é de {}. Qual?'});
  const pro1c=CIE.visualDuplo(ano,6,'pro1c','Duro, mole, transparente','EF01CI01',[
    ['Toque no que é duro.','Toque no que é mole.',['pedra','metal','madeira','tijolo'],['toalha','la','esponja'],'Duro não amassa. Mole amassa fácil.','Duro'],
    ['Toque no que é transparente.','Toque no que não é transparente.',['vidro','copo','janela','aquário'],['madeira','livro','tijolo','lata'],'Transparente deixa ver o outro lado.','Transparente']]);
  const lix1c=K(6,'lix1c','Cada lixo na sua lixeira','EF01CI01',
    {'azul':['na lixeira azul vai o papel','lixeira_azul'],'vermelha':['na lixeira vermelha vai o plástico','lixeira_vermelha'],'verde':['na lixeira verde vai o vidro','lixeira_verde'],'amarela':['na lixeira amarela vai o metal','lixeira_amarela']},
    [['papel','azul'],['caixa','azul'],['livro','azul'],['plastico:a garrafa de plástico','vermelha'],['pote_plastico','vermelha'],['vidro:a garrafa de vidro','verde'],['copo','verde'],['taça','verde'],['metal:a peça de metal','amarela'],['lata','amarela']],
    {q:'Em qual lixeira vai {}?',g:'O que vai na lixeira {}?',n:'Só um não vai na lixeira {}. Qual?'});
  const reu1c=V(6,'reu1c','Usar de novo','EF01CI01','Quem está usando de novo?','Quem está desperdiçando?',
    ['reusar_pote','sacola_retornavel','doar_roupa','garrafa_vaso:fazer vaso com garrafa'],['jogar_fora_pote','queimar_lixo','desperdicar_papel'],'Usar de novo faz menos lixo.',{nao:'Isto é desperdício',porque:'Jogar fora o que ainda serve faz mais lixo.'});
  MOD(1,'Módulo 6 · Materiais',[mat1c,pro1c,lix1c,reu1c],'cie');

  const agu1c=V(7,'agu1c','Para que serve a água','EF01CI01','Quem está usando água?','Quem não está usando água?',
    ['beber_agua','lavar_maos','regar','banho','lavar_fruta'],['ler','dormir','ouvir_musica','correr'],'Usamos água para beber, lavar e regar.',{nao:'Aqui não se usa água',porque:'Ler, dormir e ouvir música não gastam água.'});
  const eco1c=V(7,'eco1c','Cuidar da água','EF01CI01','Quem está cuidando da água?','Quem está desperdiçando água?',
    ['fechar_torneira','banho_curto','reusar_agua','balde:limpar com balde'],['torneira_aberta','banho_longo','lavar_calcada'],'Feche a torneira e tome banhos curtos.',{nao:'Isto é desperdício',porque:'A água limpa pode faltar. Não a deixe correr à toa.'});
  const sol1c=V(7,'sol1c','O que há no solo','EF01CI01','O que encontramos no solo?','O que fica no céu?',
    ['pedra','raiz','minhoca','formiga','semente'],['sol','lua','nuvem','estrela'],'No solo há pedras, raízes e bichinhos.',{nao:'Isto fica no céu',porque:'Sol, Lua, nuvem e estrela ficam lá em cima.'});
  const ar1c=V(7,'ar1c','O vento','EF01CI01','O que o vento leva fácil?','O que o vento não leva?',
    ['pipa','folha','pena','balao:o balão','bandeira'],['pedra','casa','carro','elefante'],'O vento é o ar em movimento. Ele empurra o que é leve.',{nao:'Pesado demais',porque:'O vento comum não carrega o que é pesado.'});
  MOD(1,'Módulo 7 · Água, solo e ar',[agu1c,eco1c,sol1c,ar1c],'cie');

  const dno1c=V(8,'dno1c','Dia e noite','EF01CI05','Toque no que mostra o dia.','Toque no que mostra a noite.',
    ['sol','ceu_azul','cafe_manha','praia'],['ceu_escuro','dormir','lua_cheia:a Lua no céu escuro','morcego_noite:o morcego voando'],'De dia o Sol ilumina tudo.',{nao:'É noite',porque:'À noite o céu fica escuro.'});
  const per1c=K(8,'per1c','Manhã, tarde ou noite','EF01CI05',
    {'de manhã':['de manhã o Sol nasce e nós acordamos','amanhecer'],'de tarde':['a tarde vem depois do almoço','poente'],'de noite':['à noite o céu escurece e dormimos','ceu_escuro']},
    [['cafe_manha','de manhã'],['amanhecer:o Sol nascendo','de manhã'],['brincar_tarde','de tarde'],['poente','de tarde'],['dormir','de noite'],['lua_cheia:ver as estrelas','de noite'],['morcego_noite:o morcego sai','de noite']],
    {q:'Quando acontece: {}?',g:'O que acontece {}?',n:'Só um não acontece {}. Qual?'});
  const rot1c=S(8,'rot1c','A rotina do dia','EF01CI05',['amanhecer','cafe_manha','almoco','brincar_tarde','dormir'],'O dia começa com o amanhecer e termina na hora de dormir.');
  const ceu1c=V(8,'ceu1c','O que há no céu','EF01CI05','Toque no que vemos no céu.','Toque no que fica no chão.',
    ['sol','lua','nuvem','estrela','avião'],['pedra','mesa','casa','árvore','carro'],'No céu vemos o Sol, a Lua, as nuvens e as estrelas.',{nao:'Isto fica no chão',porque:'Pedra, mesa e casa ficam no chão.'});
  MOD(1,'Módulo 8 · Dia e noite',[dno1c,per1c,rot1c,ceu1c],'cie');

  const sem1c=S(9,'sem1c','Dias da semana','EF01CI06',['dom','seg','ter','qua','qui','sex','sab'].map(d=>'dia_'+d),'A semana tem 7 dias e começa no domingo.',{ciclo:1});
  const mes1c=S(9,'mes1c','Meses do ano','EF01CI06',['jan','fev','mar','abr','mai','jun','jul','ago','set','out','nov','dez'].map(d=>'mes_'+d),'O ano tem 12 meses. O primeiro é janeiro.',{ciclo:1});
  const est1c=K(9,'est1c','Estações do ano','EF01CI05',
    {'o verão':['no verão faz mais calor','sol'],'o outono':['no outono as folhas caem','folha_seca'],'o inverno':['no inverno faz mais frio','frio'],'a primavera':['na primavera há muitas flores','flor']},
    [['praia','o verão'],['chapeu_sol:usar chapéu de sol','o verão'],['folhas_caindo','o outono'],['folha_seca','o outono'],['casaco','o inverno'],['inverno:vestir agasalho','o inverno'],['jardim','a primavera'],['abelha_flor:a abelha na flor','a primavera']],
    {q:'Com qual estação combina {}?',g:'O que combina com {}?',n:'Só um não combina com {}. Qual?'});
  const DIAS=['dom','seg','ter','qua','qui','sex','sab'].map(d=>'dia_'+d);
  const ont1c=U({ano,id:'ont1c',title:'Ontem, hoje e amanhã',bncc:'EF01CI06',color:CIE.cores[8],intro:[
    CIE.txt('Ontem, hoje e amanhã',D.faixa(['ontem','hoje','amanha']),'Ontem já passou. Hoje é agora. Amanhã ainda vem.'),
    CIE.txt('Hoje é segunda-feira',D.faixa(['dia_dom','dia_seg','dia_ter']),'Ontem foi domingo. Amanhã será terça-feira.')
  ],gen(l){
    const i=rnd(0,6),amanha=l===1||(l>2&&rnd(0,1)===1),c=DIAS[(i+(amanha?1:6))%7],ref=l===4?(amanha?'Ontem foi':'Amanhã será'):'Hoje é',h=DIAS[i];
    const certo=l===4?DIAS[(i+(amanha?1:6))%7]:c,nome=k=>D.cieNome(k);   // N4: de ontem para hoje, ou de amanhã para hoje
    const p=l===4?`${ref} ${nome(h)}. Que dia é hoje?`:`Hoje é ${nome(h)}. Que dia ${amanha?'será amanhã':'foi ontem'}?`;
    const ops=shuffle([certo,...shuffle(DIAS.filter(d=>d!==certo&&d!==h)).slice(0,l===1?1:2)]);
    const ok=l===4?`Hoje é ${nome(certo)}.`:amanha?`Amanhã será ${nome(certo)}.`:`Ontem foi ${nome(certo)}.`;
    return CIE.q({p,pic:D.faixa(amanha?[h,'?']:['?',h]),opts:ops.map(d=>CIE.Ofig(d)),ans:nome(certo),cls:'figs',ok,dica:ok,ajuda:l===1?'Amanhã é o dia que vem depois.':''});
  }});
  MOD(1,'Módulo 9 · O tempo passa',[sem1c,mes1c,est1c,ont1c],'cie');
});

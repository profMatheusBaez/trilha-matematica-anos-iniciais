/* Ciências · 3º ano. Ordem e IDs: docs/PLANO-CIENCIAS.md, seção 5. */
window.TRILHA_CONTEUDO.push(api=>{
  const {MOD,CIE,D}=api,ano=3;
  const C=(m,id,t,b,bank)=>CIE.conceitos(ano,m,id,t,b,bank);
  const K=(m,id,t,b,groups,bank)=>CIE.classifica(ano,m,id,t,b,groups,bank);
  const P=(m,id,t,b,cases)=>CIE.preve(ano,m,id,t,b,cases);
  const S=(m,id,t,b,steps,why,pic)=>CIE.ordem(ano,m,id,t,b,steps,why,pic);
  const T=(m,id,t,b,fig,partes,why)=>CIE.toque(ano,m,id,t,b,fig,partes,why);

  const vib3c=P(1,'vib3c','O som vem da vibração','EF03CI01',[
    ['Ao bater no tambor, a pele vibra.','Ouvimos som',['Tudo fica silencioso','A pele vira luz'],'A vibração produz o som.'],
    ['Ao puxar e soltar uma corda esticada, ela vibra.','Ouvimos som',['A corda desaparece','A corda vira água'],'A corda vibrando move o ar e produz som.'],
    ['Uma régua vibra na borda da mesa.','Ouvimos som',['Ela congela','Ela vira ímã'],'Objetos que vibram podem produzir som.']]);
  const alt3c=K(1,'alt3c','Forte, fraco, agudo e grave','EF03CI01',
    {'forte':'volume alto','fraco':'volume baixo','agudo':'som fino','grave':'som grosso'},[
      ['tambor batido com força','forte'],['palma bem forte','forte'],['sussurro','fraco'],['palma suave','fraco'],['apito fino','agudo'],['voz bem fina','agudo'],['trovão profundo','grave'],['voz bem grossa','grave']]);
  const fon3c=C(1,'fon3c','Fontes de som','EF03CI01',[
    ['instrumento musical','objeto tocado para produzir som','O violão produz som quando suas cordas vibram'],
    ['voz','som produzido pela vibração das pregas vocais','Ao falar, usamos a voz'],
    ['som da natureza','som produzido por seres vivos ou fenômenos naturais','O canto do pássaro é um som da natureza'],
    ['alto-falante','aparelho que faz o ar vibrar para emitir som','O rádio usa um alto-falante']]);
  const ouv3c=K(1,'ouv3c','Cuidar da audição','EF03CI03',{'protege':'reduz risco para a audição','prejudica':'pode causar danos'},[
    ['ouvir música em volume moderado','protege'],['afastar-se de som muito alto','protege'],['fazer pausas com fones','protege'],
    ['usar fone no volume máximo','prejudica'],['ficar perto de caixa de som muito alta','prejudica'],['ouvir música alta por horas','prejudica']]);
  MOD(ano,'Módulo 1 · Som',[vib3c,alt3c,fon3c,ouv3c],'cie');

  const tra3c=K(2,'tra3c','Luz atravessa os materiais','EF03CI02',
    {'transparente':'deixa ver nitidamente','translúcido':'deixa passar luz sem imagem nítida','opaco':'não deixa a luz atravessar'},[
      ['vidro limpo','transparente'],['água limpa em copo','transparente'],['papel vegetal','translúcido'],['vidro fosco','translúcido'],['madeira','opaco'],['papelão','opaco']]);
  const esp3c=P(2,'esp3c','Espelho e sombra','EF03CI02',[
    ['A luz bate em um espelho.','Ela é refletida',['Ela atravessa toda a parede','Ela vira som'],'O espelho reflete a luz.'],
    ['Um objeto opaco fica entre uma lanterna e a parede.','Aparece uma sombra',['A luz vira água','A parede desaparece'],'O objeto bloqueia parte da luz.'],
    ['A lanterna ilumina um vidro limpo.','Boa parte da luz atravessa',['Surge uma sombra escura e nítida','O vidro produz som'],'O vidro limpo é transparente.']]);
  const vis3c=K(2,'vis3c','Cuidar da visão','EF03CI03',{'protege':'ajuda a cuidar dos olhos','prejudica':'pode cansar ou ferir os olhos'},[
    ['ler em ambiente iluminado','protege'],['fazer pausas das telas','protege'],['manter distância confortável da tela','protege'],
    ['olhar diretamente para o Sol','prejudica'],['usar tela por muito tempo sem pausa','prejudica'],['ler no escuro por muito tempo','prejudica']]);
  const som3c=C(2,'som3c','Como se forma a sombra','EF03CI02',[
    ['sombra','região que recebe menos luz porque um objeto a bloqueia','Uma árvore bloqueia a luz e projeta sombra'],
    ['fonte de luz','objeto que emite luz','Uma lanterna ilumina a parede'],
    ['objeto opaco','material que bloqueia a passagem da luz','Uma caixa de papelão produz sombra nítida'],
    ['tamanho da sombra','pode mudar quando mudam as posições da luz e do objeto','Ao aproximar a lanterna do boneco, sua sombra muda']]);
  MOD(ano,'Módulo 2 · Luz',[tra3c,esp3c,vis3c,som3c],'cie');

  const ani3c=K(3,'ani3c','Grupos de vertebrados','EF03CI04, EF03CI06',
    {'mamífero':'tem pelos e mama quando filhote','ave':'tem penas e bico','réptil':'tem escamas secas ou casco','anfíbio':'tem pele úmida','peixe':'tem nadadeiras e brânquias'},[
      ['cachorro','mamífero'],['baleia','mamífero'],['morcego','mamífero'],['galinha','ave'],['pinguim','ave'],['tucano','ave'],
      ['jacaré','réptil'],['cobra','réptil'],['tartaruga','réptil'],['sapo','anfíbio'],['perereca','anfíbio'],['tubarão','peixe'],['sardinha','peixe']]);
  const inv3c=K(3,'inv3c','Grupos de invertebrados','EF03CI06',
    {'inseto':'tem seis pernas','aracnídeo':'tem oito pernas','anelídeo':'corpo com anéis','molusco':'corpo mole, às vezes com concha'},[
      ['formiga','inseto'],['borboleta','inseto'],['abelha','inseto'],['aranha','aracnídeo'],['escorpião','aracnídeo'],
      ['minhoca','anelídeo'],['sanguessuga','anelídeo'],['caracol','molusco'],['polvo','molusco']]);
  const aqt3c=K(3,'aqt3c','Aquático ou terrestre','EF03CI04',{'aquático':'vive principalmente na água','terrestre':'vive principalmente em terra'},[
    ['tubarão','aquático'],['golfinho','aquático'],['água-viva','aquático'],['cavalo','terrestre'],['onça','terrestre'],['formiga','terrestre']]);
  const utn3c=C(3,'utn3c','Animais e pessoas','EF03CI04',[
    ['abelha','poliniza flores e pode produzir mel','A abelha ajuda na reprodução de muitas plantas'],
    ['minhoca','abre caminhos no solo e ajuda a formar húmus','A minhoca melhora o solo'],
    ['mosquito Aedes','pode transmitir doenças como a dengue','Água parada pode favorecer o mosquito Aedes'],
    ['escorpião','pode causar acidente ao picar','Evite tocar em escorpiões']]);
  MOD(ano,'Módulo 3 · Animais',[ani3c,inv3c,aqt3c,utn3c],'cie');

  const cic3c=S(4,'cic3c','Ciclo da borboleta','EF03CI05',
    ['ovo','lagarta','crisálida','borboleta adulta'],'A borboleta muda de forma durante seu ciclo de vida.');
  const des3c=C(4,'des3c','Filhotes e crescimento','EF03CI04',[
    ['ovíparo','nasce de um ovo','O pintinho se desenvolve em um ovo'],
    ['vivíparo','desenvolve-se dentro do corpo materno antes de nascer','O filhote de cachorro nasce do corpo da mãe'],
    ['metamorfose','mudança marcante de forma durante o crescimento','O girino muda até se tornar sapo'],
    ['cuidado parental','proteção e alimentação que adultos dão aos filhotes','A ave alimenta seus filhotes no ninho']]);
  const equ3c=C(4,'equ3c','Equilíbrio e extinção','EF03CI04',[
    ['habitat','lugar onde vive uma espécie','A mata é habitat de muitos animais'],
    ['extinção','desaparecimento de todos os indivíduos de uma espécie','A caça e a destruição do habitat podem causar extinção'],
    ['equilíbrio ecológico','relações entre seres vivos e ambiente que mantêm a vida','Insetos polinizadores ajudam as plantas'],
    ['conservação','ações de proteção das espécies e dos ambientes','Proteger uma floresta ajuda a conservar espécies']]);
  const car3c=C(4,'car3c','Características dos seres vivos','EF03CI04',[
    ['crescimento','aumento e mudanças do organismo ao longo da vida','Uma muda cresce e se torna árvore'],
    ['alimentação','obtenção de energia e matéria para viver','Um coelho come folhas'],
    ['reprodução','formação de novos indivíduos da mesma espécie','Uma planta produz sementes'],
    ['ciclo de vida','etapas do nascimento à morte','Um ovo dá origem a um pintinho']]);
  MOD(ano,'Módulo 4 · Vida dos animais',[cic3c,des3c,equ3c,car3c],'cie');

  const par3c=T(5,'par3c','Partes da planta','EF03CI04','planta',
    {raiz:'absorve água do solo',caule:'sustenta a planta',folha:'participa da produção de alimento',flor:'pode dar origem ao fruto',fruta:'protege sementes'},
    'Raiz, caule, folhas, flores e frutos têm funções diferentes.');
  const rep3c=S(5,'rep3c','Reprodução da planta','EF03CI04',
    ['flor','fruto','semente','nova planta'],'O fruto pode guardar sementes que dão origem a novas plantas.',D.planta(true));
  const fot3c=C(5,'fot3c','O que a planta precisa','EF03CI04',[
    ['luz solar','fornece energia para a planta produzir alimento','Uma planta em local iluminado recebe luz'],
    ['água','entra pela raiz e participa das funções da planta','A raiz absorve água do solo'],
    ['ar','fornece gás carbônico para a fotossíntese','As folhas trocam gases com o ambiente'],
    ['nutrientes minerais','substâncias do solo usadas no crescimento','A raiz absorve nutrientes minerais']]);
  const uso3c=K(5,'uso3c','Usos das plantas','EF03CI04',
    {'alimento':'comemos parte da planta','material':'usamos a planta para fabricar objeto','ornamento':'enfeita o ambiente'},[
      ['alface na salada','alimento'],['banana no lanche','alimento'],['cenoura na sopa','alimento'],
      ['madeira de uma mesa','material'],['algodão da roupa','material'],['flor em um vaso','ornamento'],['árvore em um jardim','ornamento']]);
  MOD(ano,'Módulo 5 · Plantas',[par3c,rep3c,fot3c,uso3c],'cie');

  const for3c=C(6,'for3c','Forma da Terra','EF03CI07',[
    ['globo terrestre','modelo esférico que representa a Terra','O globo mostra oceanos e continentes'],
    ['mapa','representação plana de uma região ou da Terra','Um mapa mostra onde ficam continentes'],
    ['continente','grande porção de terras emersas','A América do Sul é parte das terras emersas'],
    ['oceano','grande massa de água salgada','O Atlântico é um oceano']]);
  const ceu3c=K(6,'ceu3c','Céu de dia e de noite','EF03CI08',
    {'mais comum de dia':'observado com a luz do dia','mais comum à noite':'observado no céu escuro'},[
      ['Sol visível','mais comum de dia'],['céu claro','mais comum de dia'],['sombras iluminadas pelo Sol','mais comum de dia'],
      ['estrelas visíveis','mais comum à noite'],['constelações visíveis','mais comum à noite'],['céu escuro','mais comum à noite']]);
  const lua3c=S(6,'lua3c','Fases da Lua','EF03CI08',
    ['lua nova','quarto crescente','lua cheia','quarto minguante'],'A parte iluminada visível da Lua muda ao longo do mês.',D.lua());
  const ori3c=C(6,'ori3c','Orientação pelo Sol','EF03CI08',[
    ['leste','direção aproximada onde o Sol nasce','De manhã, o Sol aparece aproximadamente a leste'],
    ['oeste','direção aproximada onde o Sol se põe','No fim da tarde, o Sol aparece aproximadamente a oeste'],
    ['pontos cardeais','norte, sul, leste e oeste','Uma rosa dos ventos mostra as direções principais'],
    ['referência','ponto conhecido que ajuda a localizar algo','A escola pode ser uma referência no bairro']]);
  MOD(ano,'Módulo 6 · Terra e céu',[for3c,ceu3c,lua3c,ori3c],'cie');

  const tso3c=K(7,'tso3c','Tipos de solo','EF03CI09',
    {'arenoso':'grãos grandes e água passa com facilidade','argiloso':'partículas finas e segura mais água','humífero':'rico em matéria orgânica escura'},[
      ['solo com muita areia','arenoso'],['solo com grãos grossos','arenoso'],['solo que forma barro','argiloso'],
      ['solo com partículas muito finas','argiloso'],['solo escuro com húmus','humífero'],['solo com restos de folhas decompostas','humífero']]);
  const uss3c=K(7,'uss3c','Usos do solo','EF03CI10',
    {'plantar':'cultivar plantas','construir':'apoiar casas e ruas','extrair':'retirar recursos do subsolo'},[
      ['semear milho','plantar'],['cultivar uma horta','plantar'],['erguer uma casa','construir'],
      ['fazer uma estrada','construir'],['retirar minério','extrair'],['retirar argila','extrair']]);
  const rec3c=C(7,'rec3c','Recursos naturais','EF03CI10',[
    ['ar','mistura de gases que envolve a Terra','Precisamos do ar para respirar'],
    ['água','recurso necessário aos seres vivos','Plantas precisam de água'],
    ['solo','camada superficial da Terra onde muitas plantas crescem','Uma horta usa o solo'],
    ['subsolo','camadas abaixo da superfície, onde há minerais','Alguns minérios são retirados do subsolo']]);
  const hum3c=K(7,'hum3c','Pessoas e recursos naturais','EF03CI10',
    {'uso responsável':'reduz desperdício e preserva o ambiente','uso prejudicial':'desperdiça ou contamina recursos'},[
      ['fechar a torneira','uso responsável'],['plantar árvores','uso responsável'],['descartar lixo corretamente','uso responsável'],
      ['jogar óleo no rio','uso prejudicial'],['deixar a torneira aberta sem usar','uso prejudicial'],['queimar mata para abrir espaço','uso prejudicial']]);
  MOD(ano,'Módulo 7 · Solo',[tso3c,uss3c,rec3c,hum3c],'cie');

  const crp3c=T(8,'crp3c','Órgãos do corpo','EF05CI06','corpo',
    {cerebro:'coordena muitas funções do corpo',pulmoes:'fazem trocas de gases',coracao:'bombeia o sangue',estomago:'participa da digestão'},
    'A cabeça abriga o cérebro; no tronco ficam pulmões, coração e estômago.');
  const res3c=S(8,'res3c','Caminho do ar','EF03CI03',
    ['nariz','traqueia','brônquios','pulmões'],'O ar entra pelo nariz e chega aos pulmões.');
  const dig3c=S(8,'dig3c','Caminho do alimento','EF03CI03',
    ['boca','esôfago','estômago','intestino'],'O alimento é mastigado e depois segue pelo sistema digestório.');
  const ali3c=K(8,'ali3c','Origem dos alimentos','EF03CI03',
    {'animal':'vem de um animal','vegetal':'vem de uma planta','mineral':'vem da natureza sem ser vivo'},[
      ['leite','animal'],['ovo','animal'],['mel','animal'],['maçã','vegetal'],['arroz','vegetal'],['alface','vegetal'],['água','mineral'],['sal','mineral']]);
  MOD(ano,'Módulo 8 · Corpo',[crp3c,res3c,dig3c,ali3c],'cie');

  const hig3c=K(9,'hig3c','Higiene e saúde','EF03CI03',
    {'saudável':'ajuda a prevenir doenças','arriscado':'aumenta riscos para a saúde'},[
      ['lavar as mãos antes de comer','saudável'],['escovar os dentes','saudável'],['dormir bem','saudável'],
      ['comer sem lavar as mãos','arriscado'],['beber água de origem desconhecida','arriscado'],['deixar lixo acumulado','arriscado']]);
  const ver3c=C(9,'ver3c','Verminoses','EF03CI03',[
    ['verminose','doença causada por vermes parasitas','Alguns vermes podem viver no intestino'],
    ['transmissão','entrada de parasitas no corpo por água, alimentos ou solo contaminados','Alimento mal lavado pode transmitir parasitas'],
    ['prevenção','medidas que reduzem o risco de contágio','Lavar mãos e alimentos ajuda a prevenir verminoses'],
    ['tratamento','cuidado orientado por profissional de saúde','Quem está doente deve buscar atendimento de saúde']]);
  const san3c=C(9,'san3c','Saneamento básico','EF03CI03',[
    ['água tratada','água preparada e controlada para distribuição','A estação de tratamento prepara a água'],
    ['coleta de esgoto','retirada dos resíduos líquidos das casas','Canos levam o esgoto para tratamento'],
    ['coleta de lixo','recolhimento dos resíduos sólidos','O caminhão recolhe o lixo'],
    ['drenagem','escoamento da água de chuva','Bueiros ajudam a escoar a chuva']]);
  const agf3c=K(9,'agf3c','Água para beber','EF03CI03',
    {'mais seguro':'água preparada adequadamente para beber','inseguro':'água sem tratamento conhecido'},[
      ['água filtrada de fonte tratada','mais seguro'],['água fervida e guardada em recipiente limpo','mais seguro'],
      ['água de riacho sem tratamento','inseguro'],['água de poça','inseguro'],['água de procedência desconhecida','inseguro']]);
  MOD(ano,'Módulo 9 · Saúde',[hig3c,ver3c,san3c,agf3c],'cie');
});

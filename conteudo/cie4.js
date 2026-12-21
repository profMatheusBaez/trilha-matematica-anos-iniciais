/* Ciências · 4º ano. Ordem e IDs: docs/PLANO-CIENCIAS.md, seção 6. */
window.TRILHA_CONTEUDO.push(api=>{
  const {MOD,CIE,D}=api,ano=4;
  const C=(m,id,t,b,bank)=>CIE.conceitos(ano,m,id,t,b,bank);
  const K=(m,id,t,b,groups,bank,extra)=>CIE.classifica(ano,m,id,t,b,groups,bank,extra);
  const P=(m,id,t,b,cases)=>CIE.preve(ano,m,id,t,b,cases);
  const S=(m,id,t,b,steps,why,pic)=>CIE.ordem(ano,m,id,t,b,steps,why,pic);
  const T=(m,id,t,b,fig,partes,why)=>CIE.toque(ano,m,id,t,b,fig,partes,why);

  const mis4c=K(1,'mis4c','Misturas do dia a dia','EF04CI01',
    {'partes visíveis':'dá para distinguir componentes','partes não visíveis':'a mistura parece uniforme'},[
      ['água e areia','partes visíveis'],['salada de frutas','partes visíveis'],['água e óleo','partes visíveis'],
      ['água e sal dissolvido','partes não visíveis'],['água e açúcar dissolvido','partes não visíveis'],['ar','partes não visíveis']]);
  const aqr4c=P(1,'aqr4c','Aquecer e resfriar','EF04CI02',[
    ['O gelo recebe calor.','Ele derrete',['Ele vira pedra','Ele vira fumaça imediatamente'],'O gelo sólido pode passar a líquido.'],
    ['A água líquida fica no congelador.','Ela congela',['Ela ferve','Ela vira areia'],'Ao perder calor, a água pode solidificar.'],
    ['O vapor toca a tampa fria.','Formam-se gotinhas',['Forma-se gelo seco','A tampa pega fogo'],'O vapor perde calor e condensa.']]);
  const rev4c=K(1,'rev4c','Mudanças reversíveis','EF04CI03',
    {'reversível':'pode voltar ao estado anterior em condições adequadas','irreversível':'não volta facilmente ao material original'},[
      ['gelo derretendo','reversível'],['água congelando','reversível'],['água evaporando','reversível'],
      ['papel queimando','irreversível'],['ovo cozinhando','irreversível'],['bolo assando','irreversível']]);
  const est4c=K(1,'est4c','Estados físicos','EF04CI02',
    {'sólido':'tem forma própria','líquido':'escorre e toma a forma do recipiente','gasoso':'espalha-se pelo espaço disponível'},[
      ['gelo','sólido'],['pedra','sólido'],['madeira','sólido'],['água no copo','líquido'],['óleo','líquido'],['leite','líquido'],
      ['vapor de água','gasoso'],['oxigênio do ar','gasoso']],D.estados());
  MOD(ano,'Módulo 1 · Misturas e transformações',[mis4c,aqr4c,rev4c,est4c],'cie');

  const cic4c=T(2,'cic4c','Ciclo da água','EF04CI02','cicloAgua',
    {evaporacao:'a água líquida vira vapor',condensacao:'o vapor forma gotinhas nas nuvens',precipitacao:'a água cai como chuva',infiltracao:'a água entra no solo'},
    'O Sol e a gravidade movimentam a água na natureza.');
  const mud4c=S(2,'mud4c','Mudanças de estado','EF04CI02',
    ['gelo sólido','água líquida','vapor de água'],'Ao aquecer, gelo derrete e água pode evaporar.');
  const atm4c=C(2,'atm4c','Atmosfera e ar','EF04CI02',[
    ['atmosfera','camada de gases que envolve a Terra','A atmosfera fica ao redor do planeta'],
    ['ar','mistura de gases que ocupa espaço','Um balão se enche de ar'],
    ['oxigênio','gás do ar usado na respiração','Pessoas retiram oxigênio do ar'],
    ['vento','ar em movimento','As folhas balançam quando o vento sopra']]);
  const ven4c=S(2,'ven4c','Formação do vento','EF04CI02',
    ['Sol aquece o solo','ar quente sobe','ar mais frio se desloca','forma-se vento'],
    'O aquecimento desigual do ar ajuda a formar ventos.');
  MOD(ano,'Módulo 2 · Água e ar',[cic4c,mud4c,atm4c,ven4c],'cie');

  const cad4c=S(3,'cad4c','Quem come quem','EF04CI04',
    ['capim','gafanhoto','sapo','cobra'],'A seta da cadeia vai do alimento para quem o consome.',D.cadeia());
  const pcd4c=K(3,'pcd4c','Papéis na cadeia alimentar','EF04CI05',
    {'produtor':'produz o próprio alimento','consumidor':'alimenta-se de outros seres vivos','decompositor':'decompõe matéria orgânica'},[
      ['capim','produtor'],['árvore','produtor'],['alga','produtor'],['coelho','consumidor'],['sapo','consumidor'],['gafanhoto','consumidor'],
      ['fungo no tronco','decompositor'],['bactérias decompositoras','decompositor']]);
  const dec4c=C(3,'dec4c','Decompositores','EF04CI06',[
    ['decompositor','ser vivo que transforma restos de organismos','Fungos decompõem folhas caídas'],
    ['matéria orgânica','material que vem dos seres vivos','Folhas caídas são matéria orgânica'],
    ['nutrientes','substâncias reaproveitadas pelos seres vivos','A decomposição devolve nutrientes ao solo'],
    ['ciclo da matéria','circulação da matéria entre ambiente e seres vivos','A planta usa nutrientes liberados na decomposição']]);
  const nut4c=C(3,'nut4c','Nutrição de plantas e animais','EF04CI04',[
    ['fotossíntese','processo em que plantas usam luz para produzir alimento','Uma folha iluminada participa da fotossíntese'],
    ['herbívoro','animal que se alimenta de plantas','O gafanhoto come folhas'],
    ['carnívoro','animal que se alimenta de outros animais','O sapo come insetos'],
    ['onívoro','animal que come alimentos de origem vegetal e animal','Pessoas podem comer grãos e ovos']]);
  MOD(ano,'Módulo 3 · Cadeias alimentares',[cad4c,pcd4c,dec4c,nut4c],'cie');

  const mic4c=C(4,'mic4c','Microrganismos úteis','EF04CI07',[
    ['levedura','fungo microscópico que ajuda a massa do pão a crescer','O fermento biológico contém leveduras'],
    ['bactéria do iogurte','microrganismo usado para transformar leite em iogurte','O iogurte é feito com bactérias específicas'],
    ['fermentação','transformação realizada por microrganismos','Na massa do pão ocorre fermentação'],
    ['microrganismo','ser vivo muito pequeno, visto com microscópio','Algumas bactérias são microrganismos']]);
  const mdo4c=C(4,'mdo4c','Microrganismos e doenças','EF04CI08',[
    ['vírus','agente infeccioso que precisa de células para se multiplicar','O vírus da gripe pode causar doença'],
    ['bactéria patogênica','bactéria que pode causar doença','Algumas bactérias contaminam alimentos'],
    ['transmissão','passagem de um agente causador de doença','Mãos sujas podem levar microrganismos à boca'],
    ['contaminação','presença indesejada de microrganismos em água ou alimento','Alimento mal conservado pode ser contaminado']]);
  const pre4c=K(4,'pre4c','Prevenir doenças','EF04CI08',
    {'protege':'reduz risco de doenças','aumenta risco':'favorece transmissão'},[
      ['lavar as mãos','protege'],['cozinhar bem os alimentos','protege'],['manter vacinação em dia','protege'],
      ['comer sem lavar as mãos','aumenta risco'],['deixar alimento estragar fora da geladeira','aumenta risco'],['beber água sem tratamento','aumenta risco']]);
  const con4c=K(4,'con4c','Conservar alimentos','EF04CI08',
    {'refrigeração':'baixa a temperatura','secagem':'retira parte da água','salga':'usa sal para conservar'},[
      ['guardar leite na geladeira','refrigeração'],['congelar carne','refrigeração'],['fazer fruta seca','secagem'],
      ['secar ervas ao ar','secagem'],['salgado de peixe','salga'],['carne salgada','salga']]);
  MOD(ano,'Módulo 4 · Microrganismos',[mic4c,mdo4c,pre4c,con4c],'cie');

  const ndu4c=K(5,'ndu4c','Animais e ambiente humano','EF04CI04',
    {'nativo':'ocorre naturalmente na região','doméstico':'criado ou convivendo com pessoas','urbano':'encontrado com frequência nas cidades'},[
      ['mico-leão-dourado na Mata Atlântica','nativo'],['onça na floresta brasileira','nativo'],['cachorro de estimação','doméstico'],
      ['galinha criada no quintal','doméstico'],['pombo na praça','urbano'],['rato nas ruas','urbano']]);
  const pec4c=C(5,'pec4c','Peçonhentos e venenosos','EF04CI04',[
    ['animal peçonhento','injeta veneno por ferrão, presa ou aguilhão','O escorpião injeta veneno ao picar'],
    ['animal venenoso','tem toxina que age quando tocada ou ingerida','Alguns sapos têm toxinas na pele'],
    ['prevenção de acidentes','evitar tocar em animais desconhecidos e olhar calçados','Conferir o sapato antes de calçar reduz riscos'],
    ['atendimento','procura rápida de serviço de saúde após acidente','Depois de uma picada, procure atendimento de saúde']]);
  const cpt4c=C(5,'cpt4c','Comportamento animal','EF04CI04',[
    ['camuflagem','cores e formas que ajudam a se confundir com o ambiente','Um bicho-pau parece um galho'],
    ['migração','deslocamento periódico de animais','Algumas aves viajam entre regiões'],
    ['vida em grupo','convivência de indivíduos da mesma espécie','Formigas vivem em colônias'],
    ['hábito noturno','atividade predominante à noite','Muitos morcegos saem à noite']]);
  const uti4c=C(5,'uti4c','Seres vivos e ambiente','EF04CI04',[
    ['polinização','transporte de pólen entre flores','Abelhas ajudam a polinizar plantas'],
    ['dispersão de sementes','espalhamento de sementes para outros lugares','Aves podem espalhar sementes'],
    ['decomposição','transformação de restos orgânicos','Fungos ajudam a decompor madeira'],
    ['controle de insetos','consumo de insetos por outros animais','Sapos se alimentam de muitos insetos']]);
  MOD(ano,'Módulo 5 · Animais',[ndu4c,pec4c,cpt4c,uti4c],'cie');

  const dig4c=S(6,'dig4c','Sistema digestório','EF04CI04',
    ['boca','esôfago','estômago','intestino'],'O alimento percorre o sistema digestório nessa ordem.');
  const cir4c=C(6,'cir4c','Sistema circulatório','EF04CI04',[
    ['coração','órgão que bombeia o sangue','O coração impulsiona o sangue'],
    ['sangue','transporta substâncias pelo corpo','O sangue leva oxigênio a muitas partes'],
    ['vasos sanguíneos','caminhos por onde o sangue circula','As artérias são vasos sanguíneos'],
    ['circulação','movimento do sangue pelo corpo','O sangue sai do coração e retorna a ele']]);
  const res4c=S(6,'res4c','Sistema respiratório','EF04CI04',
    ['nariz','traqueia','brônquios','pulmões'],'Nos pulmões ocorrem trocas de gases com o sangue.');
  const uri4c=C(6,'uri4c','Sistema urinário e locomoção','EF04CI04',[
    ['rins','filtram o sangue e formam a urina','Os rins retiram resíduos do sangue'],
    ['bexiga','armazena a urina antes de sua eliminação','A urina fica um tempo na bexiga'],
    ['ossos','sustentam e protegem o corpo','O esqueleto é formado por ossos'],
    ['músculos','ajudam a movimentar o corpo','O músculo se contrai para mover o braço']]);
  MOD(ano,'Módulo 6 · Corpo',[dig4c,cir4c,res4c,uri4c],'cie');

  const fun4c=K(7,'fun4c','Funções dos alimentos','EF05CI08',
    {'energia':'fornece combustível para atividades','construção':'ajuda a formar e reparar tecidos','regulação':'fornece vitaminas e minerais'},[
      ['arroz','energia'],['pão','energia'],['batata','energia'],['ovo','construção'],['feijão','construção'],['leite','construção'],
      ['laranja','regulação'],['cenoura','regulação'],['brócolis','regulação']]);
  const vit4c=C(7,'vit4c','Vitaminas nos alimentos','EF05CI08',[
    ['vitamina C','nutriente encontrado em muitas frutas cítricas','Laranja é fonte de vitamina C'],
    ['vitamina A','nutriente encontrado em alimentos como cenoura e abóbora','Cenoura fornece substâncias usadas para formar vitamina A'],
    ['vitamina D','nutriente que o corpo produz com luz solar e também obtém de alimentos','O corpo pode produzir vitamina D com exposição solar adequada'],
    ['alimentação variada','combinação de alimentos que ajuda a obter diferentes nutrientes','Frutas, legumes, feijões e grãos formam variedade']]);
  const org4c=K(7,'org4c','Origem dos alimentos','EF05CI08',
    {'animal':'vem de animais','vegetal':'vem de plantas','mineral':'vem da natureza não viva'},[
      ['leite','animal'],['ovo','animal'],['mel','animal'],['arroz','vegetal'],['banana','vegetal'],['alface','vegetal'],['água','mineral'],['sal','mineral']]);
  const sau4c=K(7,'sau4c','Alimentação e saúde','EF05CI08',
    {'boa escolha':'ajuda a compor alimentação equilibrada','consumo ocasional':'deve ser limitado'},[
      ['frutas variadas','boa escolha'],['feijão com arroz e legumes','boa escolha'],['água ao longo do dia','boa escolha'],
      ['refrigerante todo dia','consumo ocasional'],['salgadinho no lugar do almoço','consumo ocasional'],['doces em excesso','consumo ocasional']]);
  MOD(ano,'Módulo 7 · Alimentação',[fun4c,vit4c,org4c,sau4c],'cie');

  const gno4c=T(8,'gno4c','Gnômon e sombra','EF04CI09','sombra',
    {sol:'fonte de luz no céu',poste:'bloqueia a luz do Sol',sombra:'mostra a direção oposta ao Sol'},
    'A sombra da haste muda de posição ao longo do dia.');
  const bus4c=C(8,'bus4c','A bússola','EF04CI10',[
    ['bússola','instrumento com agulha que indica aproximadamente o norte magnético','Uma bússola ajuda na orientação'],
    ['norte magnético','direção indicada pela ponta marcada da agulha','A agulha da bússola aponta para o norte magnético'],
    ['pontos cardeais','norte, sul, leste e oeste','A rosa dos ventos mostra os pontos cardeais'],
    ['orientação','uso de referências para saber direções','Sol e bússola ajudam a se orientar']]);
  const lua4c=S(8,'lua4c','Fases da Lua','EF04CI11',
    ['lua nova','quarto crescente','lua cheia','quarto minguante'],'As fases se repetem aproximadamente a cada mês.',D.lua());
  const cal4c=C(8,'cal4c','Calendário e ciclos','EF04CI11',[
    ['dia','período de cerca de 24 horas ligado à rotação da Terra','O Sol parece nascer a cada dia'],
    ['semana','grupo de sete dias','Uma semana tem sete dias'],
    ['mês','período do calendário com 28 a 31 dias','Fevereiro é um mês'],
    ['ano','período do calendário com cerca de 365 dias','Depois de dezembro começa outro ano']]);
  MOD(ano,'Módulo 8 · Céu e orientação',[gno4c,bus4c,lua4c,cal4c],'cie');

  const sol4c=C(9,'sol4c','Solo e erosão','EF03CI10',[
    ['erosão','remoção e transporte de partículas do solo','Chuva forte pode carregar terra de um barranco'],
    ['cobertura vegetal','plantas que protegem a superfície do solo','Raízes e folhas ajudam a reduzir erosão'],
    ['solo fértil','solo com condições para o crescimento das plantas','Uma horta precisa de solo fértil'],
    ['assoreamento','acúmulo de sedimentos em rios e lagos','Terra levada pela chuva pode se depositar no rio']]);
  const slz4c=K(9,'slz4c','Som, luz e sombra','EF03CI01, EF03CI02',
    {'som':'vem de vibrações','luz':'ilumina e pode ser refletida','sombra':'aparece quando a luz é bloqueada'},[
      ['corda de violão vibrando','som'],['tambor tocado','som'],['lanterna acesa','luz'],['Sol iluminando','luz'],
      ['silhueta no chão','sombra'],['região escura atrás de uma caixa','sombra']]);
  const cmb4c=C(9,'cmb4c','Combustão e combustíveis','EF04CI03',[
    ['combustão','reação de queima que libera calor e luz','A chama do fogão resulta de combustão'],
    ['combustível','material que pode queimar e liberar energia','O gás de cozinha é combustível'],
    ['comburente','substância necessária à queima, geralmente oxigênio','Sem oxigênio suficiente, a chama se apaga'],
    ['segurança','cuidado para evitar incêndios e intoxicações','Crianças não devem brincar com fogo']]);
  const ene4c=K(9,'ene4c','Energia, água e saúde','EF04CI08',
    {'economiza':'reduz desperdício de água ou energia','desperdiça':'gasta recurso sem necessidade'},[
      ['apagar luz ao sair','economiza'],['fechar a torneira ao escovar','economiza'],['consertar vazamento','economiza'],
      ['deixar lâmpada acesa em sala vazia','desperdiça'],['lavar calçada com mangueira por muito tempo','desperdiça'],['deixar torneira pingando','desperdiça']]);
  MOD(ano,'Módulo 9 · Solo, som e energia',[sol4c,slz4c,cmb4c,ene4c],'cie');
});

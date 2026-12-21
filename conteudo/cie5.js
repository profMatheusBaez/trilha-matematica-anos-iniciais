/* Ciências · 5º ano. Ordem e IDs: docs/PLANO-CIENCIAS.md, seção 7. */
window.TRILHA_CONTEUDO.push(api=>{
  const {U,MOD,CIE,D,pick,shuffle,rnd}=api,ano=5;
  const C=(m,id,t,b,bank,extra)=>CIE.conceitos(ano,m,id,t,b,bank,extra);
  const K=(m,id,t,b,groups,bank)=>CIE.classifica(ano,m,id,t,b,groups,bank);
  const P=(m,id,t,b,cases)=>CIE.preve(ano,m,id,t,b,cases);
  const S=(m,id,t,b,steps,why,pic)=>CIE.ordem(ano,m,id,t,b,steps,why,pic);
  const T=(m,id,t,b,fig,partes,why)=>CIE.toque(ano,m,id,t,b,fig,partes,why);

  const pro5c=C(1,'pro5c','Propriedades dos materiais','EF05CI01',[
    ['dureza','resistência a riscos e deformações','A pedra é mais dura que a borracha'],
    ['elasticidade','capacidade de voltar à forma depois de esticar ou comprimir','Um elástico pode voltar ao tamanho inicial'],
    ['solubilidade','capacidade de se dissolver em certo líquido','Sal de cozinha se dissolve na água'],
    ['densidade','relação entre massa e volume que ajuda a explicar flutuação','Um bloco de madeira costuma flutuar na água']]);
  const cnd5c=K(1,'cnd5c','Condutores e isolantes','EF05CI01',
    {'condutor':'deixa calor ou corrente elétrica passar com facilidade','isolante':'dificulta a passagem de calor ou corrente elétrica'},[
      ['fio de cobre','condutor'],['colher de metal','condutor'],['barra de alumínio','condutor'],
      ['capa de plástico do fio','isolante'],['cabo de madeira seco','isolante'],['borracha seca','isolante']]);
  const ima5c=K(1,'ima5c','O que o ímã atrai','EF05CI01',
    {'atraído':'contém ferro ou aço comum','não atraído':'não contém material ferromagnético'},[
      ['prego de ferro','atraído'],['clipe de aço','atraído'],['chave de ferro','atraído'],
      ['borracha escolar','não atraído'],['régua de plástico','não atraído'],['pedaço de madeira','não atraído']]);
  const fla5c=P(1,'fla5c','Afunda ou flutua','EF05CI01',[
    ['Um bloco maciço de madeira de pinho é colocado na água.','Ele flutua',['Ele afunda','Ele fica parado no meio da água'],'O pinho é menos denso que a água.'],
    ['Uma pedra de granito maciça é colocada na água.','Ela afunda',['Ela flutua','Ela fica parada no meio da água'],'O granito é mais denso que a água.'],
    ['Uma rolha de cortiça é colocada na água.','Ela flutua',['Ela afunda','Ela fica parada no meio da água'],'A cortiça costuma ser menos densa que a água.']]);
  MOD(ano,'Módulo 1 · Propriedades dos materiais',[pro5c,cnd5c,ima5c,fla5c],'cie');

  const AGU={evaporacao:'a água líquida vira vapor',condensacao:'o vapor forma gotinhas',precipitacao:'a água cai da nuvem',infiltracao:'a água entra no solo'};
  const MUD=[['sólido','líquido','fusão','O gelo derrete.'],['líquido','sólido','solidificação','A água congela.'],
    ['líquido','gasoso','vaporização','A roupa molhada seca.'],['gasoso','líquido','condensação','Gotinhas aparecem na tampa fria.']];
  const agu5c=U({ano,id:'agu5c',title:'Ciclo da água',bncc:'EF05CI02',color:CIE.cores[1],intro:[
    {p:'Evaporação → condensação → precipitação → infiltração. O Sol move a água na natureza.',s:'Evaporação → condensação → precipitação → infiltração. O Sol move a água na natureza.',html:D.cicloAgua(true)},
    {p:'Gelo derrete: fusão. Água congela: solidificação. Água vira vapor: vaporização. Vapor vira gotas: condensação.',s:'Gelo derrete: fusão. Água congela: solidificação. Água vira vapor: vaporização. Vapor vira gotas: condensação.',html:'<div class="eqbig" style="font-size:clamp(18px,2.5vw,34px)">sólido → líquido → gasoso</div>'}
  ],gen(l){
    if(l<=2){const ans=pick(Object.keys(AGU)),p=`Toque em ${D.cieNome(ans)}.`;
      return {t:'opc',p,s:p,pic:D.cicloAgua(false),ans,ok:`${D.cieNome(ans)}: ${AGU[ans]}.`,dica:AGU[ans],ajuda:l===1?AGU[ans]:''};}
    const [de,para,ans,ex]=pick(MUD),p=l===3?`De ${de} para ${para}: qual é o nome dessa mudança?`:`${ex} Qual é o nome dessa mudança?`;
    return {t:'opc',p,s:p,opts:shuffle([ans,...shuffle(MUD.map(x=>x[2]).filter(x=>x!==ans)).slice(0,2)]).map(v=>({v,h:v})),ans,cls:'txt cie-txt',ok:`${de} → ${para}: ${ans}.`,dica:'Fusão derrete; solidificação congela; vaporização vira vapor; condensação vira gotas.'};
  }});
  const veg5c=C(2,'veg5c','Vegetação, chuva e rios','EF05CI03',[
    ['infiltração','entrada de água no solo','Solo coberto por plantas pode receber água da chuva'],
    ['escoamento','movimento da água sobre a superfície','Chuva sobre asfalto corre para os bueiros'],
    ['mata ciliar','vegetação nas margens dos rios','Árvores nas margens ajudam a proteger o rio'],
    ['erosão','desgaste e transporte de solo','A falta de vegetação pode aumentar erosão']]);
  const eco5c=K(2,'eco5c','Uso consciente da água','EF05CI04',
    {'economiza':'usa somente a água necessária','desperdiça':'gasta água sem necessidade'},[
      ['fechar a torneira ao escovar os dentes','economiza'],['consertar um vazamento','economiza'],['usar balde para limpar o quintal','economiza'],
      ['lavar calçada com mangueira aberta','desperdiça'],['deixar torneira pingando','desperdiça'],['banho muito longo sem necessidade','desperdiça']]);
  const cur5c=C(2,'cur5c','Interferências nos rios','EF05CI03',[
    ['represa','barreira que altera o fluxo de um rio e acumula água','Uma barragem forma um reservatório'],
    ['desvio','mudança do caminho natural da água','Um canal pode desviar parte da água do rio'],
    ['poluição','entrada de resíduos que prejudicam a água e a vida','Esgoto sem tratamento pode poluir rios'],
    ['mata ciliar','vegetação que protege as margens','Raízes nas margens reduzem erosão']]);
  MOD(ano,'Módulo 2 · Água',[agu5c,veg5c,eco5c,cur5c],'cie');

  const rrr5c=K(3,'rrr5c','Reduzir, reutilizar, reciclar','EF05CI05',
    {'reduzir':'evitar gerar resíduos','reutilizar':'usar de novo sem transformar a matéria','reciclar':'transformar o material em outro produto'},[
      ['comprar só o necessário','reduzir'],['evitar copos descartáveis','reduzir'],['usar pote vazio para guardar objetos','reutilizar'],
      ['transformar camiseta velha em pano de limpeza','reutilizar'],['fazer novo papel com papel usado','reciclar'],['transformar garrafas PET em fibras','reciclar']]);
  const sep5c=K(3,'sep5c','Separar misturas','EF05CI01',
    {'catação':'retirar partes com a mão','peneiração':'passar por uma peneira','filtração':'passar por um filtro'},[
      ['retirar pedras do feijão','catação'],['separar grãos diferentes com a mão','catação'],['separar areia de pedrinhas','peneiração'],
      ['peneirar farinha','peneiração'],['passar café no filtro','filtração'],['filtrar água com areia','filtração']]);
  const sol5c=C(3,'sol5c','Solo fértil e minerais','EF05CI05',[
    ['solo fértil','solo com condições para plantas crescerem','Uma horta precisa de solo fértil'],
    ['húmus','matéria orgânica decomposta no solo','Folhas decompostas ajudam a formar húmus'],
    ['mineral','substância natural encontrada em rochas e solo','Minério de ferro é um recurso mineral'],
    ['conservação do solo','cuidado que reduz perda de solo e nutrientes','Cobrir o solo com plantas ajuda a protegê-lo']]);
  const ele5c=U({ano,id:'ele5c',title:'Circuito elétrico',bncc:'EF08CI02',color:CIE.cores[2],intro:[
    {p:'Pilha, fios, lâmpada e interruptor formam o circuito.',s:'Pilha, fios, lâmpada e interruptor formam o circuito.',html:D.circuito(false,true)},
    {p:'Interruptor fechado: o caminho está completo e a lâmpada acende. Aberto: ela apaga.',s:'Interruptor fechado: o caminho está completo e a lâmpada acende. Aberto: ela apaga.',html:D.circuito(true,false)}
  ],gen(l){
    if(l<=2){const ans=pick(['bateria','fio','lampada','interruptor']),p=`Toque em ${D.cieNome(ans)}.`;
      return {t:'opc',p,s:p,pic:D.circuito(false,false),ans,ok:`${D.cieNome(ans)} faz parte do circuito.`,dica:'Observe as partes ligadas pelos fios.',ajuda:l===1?'Siga o caminho da corrente.':''};}
    const aberto=l===3?true:rnd(0,1)===1,ans=aberto?'Não acende':'Acende',p=`O interruptor está ${aberto?'aberto':'fechado'}. A lâmpada acende?`;
    return {t:'opc',p,s:p,pic:D.circuito(aberto,false),opts:[{v:'Acende',h:'Acende'},{v:'Não acende',h:'Não acende'}],ans,cls:'txt cie-txt',ok:`${ans}. ${aberto?'O circuito está interrompido.':'O caminho da corrente está completo.'}`,dica:'A corrente precisa de um caminho fechado.'};
  }});
  MOD(ano,'Módulo 3 · Consumo e materiais',[rrr5c,sep5c,sol5c,ele5c],'cie');

  const OF={cerebro:'coordena muitas funções do corpo',pulmoes:'fazem as trocas de gases',coracao:'bombeia o sangue',estomago:'participa da digestão',
    figado:'produz a bile',rins:'filtram o sangue',intestino:'absorve muitos nutrientes',bexiga:'armazena a urina'};
  const OUP=['cerebro','pulmoes','coracao','estomago'], ODN=['figado','rins','intestino','bexiga'];
  const org5c=U({ano,id:'org5c',title:'Órgãos do corpo',bncc:'EF05CI06',color:CIE.cores[3],intro:[
    {p:'Cérebro, pulmões, coração e estômago têm funções diferentes.',s:'Cérebro, pulmões, coração e estômago têm funções diferentes.',html:D.corpo(OUP,true)},
    {p:'Fígado, rins, intestino e bexiga também fazem parte do corpo.',s:'Fígado, rins, intestino e bexiga também fazem parte do corpo.',html:D.corpo(ODN,true)}
  ],gen(l){
    const ans=pick([...OUP,...ODN]),p=l>=3?`Qual órgão ${OF[ans]}?`:`Toque em ${D.cieNome(ans)}.`;
    if(l===4)return {t:'opc',p,s:p,opts:shuffle([ans,...shuffle([...OUP,...ODN].filter(x=>x!==ans)).slice(0,2)]).map(v=>({v,h:D.cieNome(v)})),ans,cls:'txt cie-txt',ok:`${D.cieNome(ans)} ${OF[ans]}.`,dica:`${D.cieNome(ans)} ${OF[ans]}.`};
    return {t:'opc',p,s:p,pic:D.corpo(OUP.includes(ans)?OUP:ODN,false),ans,ok:`${D.cieNome(ans)} ${OF[ans]}.`,dica:`${D.cieNome(ans)} ${OF[ans]}.`,ajuda:l===1?OF[ans]:''};
  }});
  const sis5c=C(4,'sis5c','Sistemas do corpo','EF05CI06, EF05CI07',[
    ['digestório','transforma alimentos e absorve nutrientes','O estômago e o intestino fazem parte do sistema digestório'],
    ['respiratório','faz a troca de gases com o ambiente','Os pulmões fazem parte do sistema respiratório'],
    ['circulatório','transporta o sangue pelo corpo','O coração faz parte do sistema circulatório'],
    ['urinário','retira resíduos do sangue e produz urina','Os rins fazem parte do sistema urinário']]);
  const cir5c=S(4,'cir5c','Caminho do sangue','EF05CI07',
    ['coração','artérias','capilares','veias'],'O coração bombeia; artérias levam o sangue, capilares trocam substâncias e veias o trazem de volta.');
  const car5c=K(4,'car5c','Cardápio equilibrado','EF05CI08',
    {'energético':'fornece energia','construtor':'ajuda a formar tecidos','regulador':'fornece vitaminas e minerais'},[
      ['arroz','energético'],['batata','energético'],['pão','energético'],['ovo','construtor'],['feijão','construtor'],['peixe','construtor'],
      ['laranja','regulador'],['cenoura','regulador'],['brócolis','regulador']]);
  MOD(ano,'Módulo 4 · Nutrição do corpo',[org5c,sis5c,cir5c,car5c],'cie');

  const dis5c=C(5,'dis5c','Nutrição e saúde','EF05CI09',[
    ['desnutrição','falta de energia ou nutrientes necessários ao corpo','Pouca comida variada pode prejudicar o crescimento'],
    ['obesidade','condição de saúde com acúmulo excessivo de gordura, de várias causas','Obesidade precisa de cuidado de saúde sem culpar a pessoa'],
    ['alimentação equilibrada','variedade e quantidade adequadas às necessidades','Refeições variadas ajudam o corpo a receber nutrientes'],
    ['acompanhamento de saúde','orientação individual feita por profissionais','Profissionais de saúde ajudam a cuidar da nutrição']]);
  const med5c=K(5,'med5c','Uso correto de medicamentos','EF05CI09',
    {'seguro':'segue orientação de um adulto responsável e profissional de saúde','inseguro':'pode causar dano'},[
      ['usar remédio prescrito na dose indicada','seguro'],['guardar remédio fora do alcance de crianças','seguro'],['perguntar ao profissional de saúde sobre dúvidas','seguro'],
      ['tomar remédio de outra pessoa','inseguro'],['aumentar a dose por conta própria','inseguro'],['tomar comprimido desconhecido','inseguro']]);
  const fum5c=C(5,'fum5c','Fumo e álcool','EF05CI09',[
    ['tabaco','produto que contém nicotina e prejudica a saúde','Fumar tabaco pode afetar pulmões e coração'],
    ['álcool','substância que pode afetar cérebro e outros órgãos','Bebidas alcoólicas prejudicam crianças e adolescentes'],
    ['fumaça passiva','fumaça respirada por quem está perto de fumantes','Ficar perto de fumaça de cigarro também traz riscos'],
    ['prevenção','evitar o consumo e buscar ajuda quando necessário','Conversar com adulto de confiança ajuda a pedir apoio']]);
  const soc5c=K(5,'soc5c','Primeiros socorros','EF05CI09',
    {'cuidado seguro':'protege a pessoa e busca ajuda','risco':'pode piorar o acidente'},[
      ['chamar um adulto responsável','cuidado seguro'],['ligar para o serviço de emergência quando necessário','cuidado seguro'],['lavar pequeno machucado com água corrente','cuidado seguro'],
      ['mexer em fio elétrico caído','risco'],['dar remédio desconhecido','risco'],['mover pessoa com suspeita de lesão grave sem orientação','risco']]);
  MOD(ano,'Módulo 5 · Saúde',[dis5c,med5c,fum5c,soc5c],'cie');

  const ner5c=C(6,'ner5c','Sistema nervoso e sentidos','EF06CI07',[
    ['cérebro','órgão que interpreta informações e coordena ações','O cérebro interpreta o que os olhos veem'],
    ['nervos','levam mensagens entre partes do corpo e sistema nervoso central','Nervos levam informações do tato'],
    ['sentidos','formas de perceber luz, som, cheiros, gostos e toque','A audição permite perceber sons'],
    ['reflexo','resposta rápida do corpo a um estímulo','A mão pode se afastar rapidamente de algo quente']]);
  const ado5c=C(6,'ado5c','Infância e adolescência','EF08CI08',[
    ['infância','fase de crescimento e aprendizagem antes da adolescência','Crianças crescem em ritmos diferentes'],
    ['puberdade','período de mudanças físicas ligadas ao amadurecimento','Na puberdade, o corpo pode mudar de altura e forma'],
    ['adolescência','fase de mudanças físicas, emocionais e sociais','Adolescentes precisam de respeito e apoio'],
    ['respeito','cuidado com as diferenças entre pessoas e ritmos de crescimento','Não se deve zombar das mudanças no corpo de alguém']]);
  const rep5c=C(6,'rep5c','Reprodução humana','EF08CI07',[
    ['óvulo','célula reprodutiva produzida nos ovários','O óvulo participa da fecundação'],
    ['espermatozoide','célula reprodutiva produzida nos testículos','O espermatozoide participa da fecundação'],
    ['fecundação','união de um espermatozoide com um óvulo','A fecundação pode iniciar o desenvolvimento de um embrião'],
    ['gestação','desenvolvimento do embrião e depois do feto no útero','A gestação humana dura em média cerca de nove meses']],
    ['Na fecundação, um espermatozoide se une a um óvulo. O embrião pode se desenvolver no útero durante a gestação.',D.reproducao()]);
  const psn5c=C(6,'psn5c','Poluição sonora','EF03CI03',[
    ['poluição sonora','excesso de som que prejudica bem-estar ou saúde','Trânsito muito barulhento pode causar poluição sonora'],
    ['volume','intensidade percebida do som','Fone em volume muito alto pode prejudicar a audição'],
    ['audição','sentido usado para perceber os sons','Os ouvidos ajudam a ouvir'],
    ['proteção auditiva','cuidados que reduzem exposição a sons intensos','Afastar-se de caixas de som altas protege a audição']]);
  MOD(ano,'Módulo 6 · Crescer',[ner5c,ado5c,rep5c,psn5c],'cie');

  const cst5c=C(7,'cst5c','Constelações','EF05CI10',[
    ['constelação','região do céu com um padrão de estrelas visto da Terra','O Cruzeiro do Sul é uma constelação'],
    ['Cruzeiro do Sul','constelação conhecida no céu do hemisfério sul','O Cruzeiro do Sul pode ajudar na orientação'],
    ['Órion','constelação reconhecida pelas três estrelas do cinturão','As Três Marias fazem parte de Órion'],
    ['mapa celeste','representação das posições aparentes das estrelas','Um mapa celeste ajuda a localizar constelações']]);
  const rot5c=S(7,'rot5c','Rotação da Terra','EF05CI11',
    ['manhã','meio-dia','tarde','noite'],'A Terra gira em torno do próprio eixo; por isso o Sol parece se mover no céu.');
  const fas5c=U({ano,id:'fas5c',title:'Fases da Lua',bncc:'EF05CI12',color:CIE.cores[6],intro:[
    {p:'Lua nova → quarto crescente → lua cheia → quarto minguante.',s:'Lua nova → quarto crescente → lua cheia → quarto minguante.',html:D.lua()},
    {p:'O ciclo das fases dura cerca de 29,5 dias; arredondando, 30 dias.',s:'O ciclo das fases dura cerca de 29,5 dias; arredondando, 30 dias.',html:'<div class="eqbig">29,5 ≈ 30 dias</div>'}
  ],gen(l){
    if(l>=3){const p='O ciclo das fases dura cerca de 29,5 dias. Arredonde para o dia inteiro mais próximo.';
      return {t:'conta',p,s:p,eq:'29,5 ≈ {?} dias',ans:30,ok:'Cerca de 30 dias.',dica:'29,5 é arredondado para 30.'};}
    const pares=[['lua nova','quarto crescente'],['quarto crescente','lua cheia'],['lua cheia','quarto minguante']], [de,ans]=pick(pares),p=`Depois de ${de}, qual é a fase principal seguinte?`;
    return {t:'opc',p,s:p,pic:D.lua(),opts:shuffle([ans,...shuffle(['lua nova','quarto crescente','lua cheia','quarto minguante'].filter(x=>x!==ans)).slice(0,l===1?1:2)]).map(v=>({v,h:v})),ans,cls:'txt cie-txt',ok:`Depois de ${de} vem ${ans}.`,dica:'Siga a sequência das fases.',ajuda:l===1?'Nova → crescente → cheia → minguante.':''};
  }});
  const ins5c=C(7,'ins5c','Instrumentos para observar','EF05CI13',[
    ['lupa','lente que amplia a imagem de objetos próximos','A lupa ajuda a observar detalhes de uma folha'],
    ['luneta','instrumento óptico para observar objetos distantes','Uma luneta permite observar a Lua'],
    ['periscópio','instrumento que usa espelhos para ver por cima de obstáculos','Um periscópio permite olhar além de um muro'],
    ['espelho','superfície que reflete a luz','O periscópio usa espelhos']]);
  MOD(ano,'Módulo 7 · Céu',[cst5c,rot5c,fas5c,ins5c],'cie');

  const atm5c=C(8,'atm5c','Atmosfera e clima','EF05CI10',[
    ['atmosfera','camada de gases ao redor da Terra','O ar faz parte da atmosfera'],
    ['tempo atmosférico','condições do ar em um lugar e momento','Hoje está chovendo na cidade'],
    ['clima','padrão de tempo observado por muitos anos','Uma região pode ter clima quente e úmido'],
    ['vento','movimento do ar','O vento movimenta as folhas']]);
  const pre5c=K(8,'pre5c','Chuva, neve, granizo e geada','EF05CI10',
    {'chuva':'gotas de água líquida caem das nuvens','neve':'cristais de gelo caem das nuvens','granizo':'pedras de gelo caem das nuvens','geada':'gelo se forma sobre superfícies frias'},[
      ['gotas líquidas caindo','chuva'],['pancada de gotas de água','chuva'],['flocos brancos caindo','neve'],['cristais de gelo caindo','neve'],
      ['bolinhas de gelo caindo','granizo'],['pedras de gelo durante tempestade','granizo'],['camada de gelo sobre a grama','geada'],['gelo formado no telhado pela manhã','geada']]);
  const est5c=C(8,'est5c','Estações e duração do dia','EF08CI13',[
    ['verão','estação com dias mais longos que as noites em muitas regiões do Brasil','No verão, em muitas cidades o Sol se põe mais tarde'],
    ['inverno','estação com dias mais curtos em muitas regiões do Brasil','No inverno, em muitas cidades escurece mais cedo'],
    ['inclinação da Terra','posição do eixo terrestre que contribui para as estações','A inclinação da Terra muda como a luz solar chega às regiões'],
    ['solstício','época próxima do dia mais longo ou mais curto do ano','Perto de um solstício ocorre o dia mais longo em parte da Terra']]);
  const bus5c=C(8,'bus5c','Bússola e magnetismo','EF04CI10',[
    ['bússola','instrumento cuja agulha aponta aproximadamente o norte magnético','A bússola ajuda a se orientar'],
    ['campo magnético terrestre','região em que forças magnéticas da Terra atuam','A agulha da bússola se alinha ao campo da Terra'],
    ['polo norte magnético','região para a qual aponta uma ponta da agulha','A ponta marcada da bússola aponta para o norte magnético'],
    ['pontos cardeais','norte, sul, leste e oeste','Um mapa costuma mostrar os pontos cardeais']]);
  MOD(ano,'Módulo 8 · Tempo e clima',[atm5c,pre5c,est5c,bus5c],'cie');

  const dan5c=K(9,'dan5c','Diferenças entre animais','EF03CI06',
    {'mamífero':'tem pelos e amamenta filhotes','ave':'tem penas e bico','réptil':'tem escamas secas ou casco','peixe':'tem nadadeiras e brânquias'},[
      ['gato','mamífero'],['baleia','mamífero'],['morcego','mamífero'],['galinha','ave'],['pinguim','ave'],
      ['jacaré','réptil'],['tartaruga','réptil'],['cobra','réptil'],['tubarão','peixe'],['sardinha','peixe']]);
  const cpa5c=C(9,'cpa5c','Comportamento animal','EF03CI04',[
    ['camuflagem','semelhança com o ambiente que ajuda um animal a se esconder','O bicho-pau parece um galho'],
    ['migração','deslocamento periódico de animais','Algumas aves viajam entre regiões'],
    ['cuidado com filhotes','proteção e alimentação dos jovens por adultos','A ave leva alimento aos filhotes'],
    ['vida em grupo','convivência de indivíduos da mesma espécie','Abelhas vivem em colônias']]);
  const cad5c=S(9,'cad5c','Cadeia alimentar','EF04CI04',
    ['capim','gafanhoto','sapo','cobra'],'A ação humana sobre uma espécie pode afetar as demais da cadeia.',D.cadeia());
  const pla5c=S(9,'pla5c','Polinização e sementes','EF03CI04',
    ['flor','transporte do pólen','fecundação','fruto com sementes'],'A polinização pode levar à formação de frutos com sementes.',D.planta(true));
  MOD(ano,'Módulo 9 · Seres vivos',[dan5c,cpa5c,cad5c,pla5c],'cie');
});

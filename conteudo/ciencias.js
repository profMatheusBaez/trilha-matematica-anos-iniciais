/* Ciências: cenas do 3º ao 5º ano, nomes com artigo e esquemas de tocar (planta, corpo, sombra, água, circuito, Lua).
   Carregar depois de cenas.js. Nomes: D.cieNome('raiz') = raiz; D.comArt = a raiz; D.em('a raiz') = na raiz; D.de('a raiz') = da raiz. */
window.TRILHA_CONTEUDO.push(api => {
  const D = api.D, F = api.F, T = api.T, gente = api.gente;
  const {path,circle,ellipse,rect,p0,c0,e0,r0,lin,tubo,brilho,olho,sorriso,em,svg} = T;
  const {fundo,sala,banheiro,noite,solzinho,luazinha,pingos,nao,nuv,mesinha,torneira} = api.CENA;
  const ondas = (x,y,c='#ef6c57',s=1) => `<g transform="translate(${x} ${y}) scale(${s})">${lin('M0 -8q5 8 0 16M8 -14q9 14 0 28M16 -20q13 20 0 40',c,3.6)}</g>`;
  const certo = (x=100,y=100) => circle(x,y,13,'#43a047')+lin(`M${x-6} ${y}l4 5 8-9`,'#fff',4);
  const mini = (k,x,y,s,g=0) => em(x,y,s,F[k],g);

  /* ---------- Lua vista do Brasil: na crescente a luz fica à esquerda; na minguante, à direita ---------- */
  const lua = (luz) => { const ceu=r0(1,1,118,118,'#26345f',18)+[[16,24],[102,20],[20,98],[104,96],[60,10],[108,58],[12,62]].map(([x,y],i)=>c0(x,y,i%2?1.8:1.2,'#fff')).join('');
    const base=c0(60,60,40,'#3d4c7a'), m='#fff3c4', cr=(l)=>l.map(([x,y,r])=>c0(x,y,r,'#e8d79a')).join('');
    if(luz==='cheia') return ceu+circle(60,60,40,m)+cr([[46,46,7],[74,56,9],[54,78,6],[72,82,4],[62,34,4]]);
    if(luz==='nova') return ceu+base+`<circle cx="60" cy="60" r="40" fill="none" stroke="#7485b8" stroke-width="2" stroke-dasharray="5 5"/>`;
    return ceu+base+(luz==='esq'?p0('M60 20a40 40 0 0 0 0 80z',m)+cr([[44,46,7],[50,78,6],[34,64,4]]):p0('M60 20a40 40 0 0 1 0 80z',m)+cr([[76,46,7],[70,78,6],[86,64,4]])); };
  Object.assign(F, {
    lua_nova:lua('nova'), lua_crescente:lua('esq'), lua_cheia:lua('cheia'), lua_minguante:lua('dir'),
    planta_saudavel: F.planta, planta_sem_luz: F.planta_escuro,
    /* som */
    sussurro: sala('#eaf4ff','#cfe0ef')+gente('Bia',{x:40,y:34,boca:'bico',b2:[[14,30],[12,10]]})+gente('Léo',{x:86,y:34,b1:[[-18,34],[-16,12]]})+lin('M56 38q4 4 0 8','#90a4ae',3),
    grito: sala('#ffe9e0','#f0c9b5')+gente('Léo',{x:44,y:34,boca:'rindo',b1:[[-22,30],[-14,12]],b2:[[22,30],[14,12]]})+ondas(70,38),
    palma_forte: sala('#fff3d9','#e9cf9f')+gente('Nina',{x:58,y:34,boca:'rindo',b1:[[-20,30],[-1,28]],b2:[[20,30],[1,28]]})+lin('M34 60l-10 4M34 50l-12-2M84 60l10 4M84 50l12-2','#ef6c57',4),
    buzina: mini('carro',2,26,.86)+ondas(94,58,'#ef6c57',.9),
    bebe_dormindo: r0(1,1,118,118,'#e8e3fb',18)+mini('bebê',26,30,.62)+p0('M14 84h92v18q0 8-8 8H22q-8 0-8-8z','#b9a7ec')+lin('M14 84h92','#8e77d4',5)+`<text x="84" y="36" font-size="20" font-weight="900" fill="#8e77d4" stroke="none">z</text><text x="96" y="24" font-size="15" font-weight="900" fill="#8e77d4" stroke="none">z</text>`,
    garganta: r0(1,1,118,118,'#fff0e6',18)+em(-14,-12,.95,`<g transform="translate(60 62) scale(2.7)">${api.cabeca('Davi','o')}</g>`)+ondas(84,56,'#ef6c57',1.1)+p0('M32 90h26v29H26q-2-16 6-29z','#f6cfae')+lin('M38 100h14M38 107h14','#ef5350',4),
    fone_baixo: r0(1,1,118,118,'#e6f7ea',18)+mini('ouvir_musica',10,2,.86).replace(/<rect[^>]*fill="#[^"]*"\/>/,'')+rect(70,86,40,18,'#ffffff',5)+r0(74,96,5,4,'#43a047')+r0(82,93,5,7,'#43a047')+r0(90,90,5,10,'#cfd8dc')+r0(98,88,5,12,'#cfd8dc'),
    fone_max: r0(1,1,118,118,'#ffe5e0',18)+gente('Davi',{x:46,y:34,boca:'dor',b1:[[-24,30],[-18,4]],b2:[[24,30],[18,4]]})+lin('M28 34q0-22 18-22t18 22','#e53935',5)+rect(70,82,42,24,'#ffffff',5)+[0,1,2,3,4].map(i=>r0(75+i*7,100-(i+1)*3.2,5,(i+1)*3.2,'#e53935')).join('')+lin('M76 22l8-6M80 36h10M76 50l8 6','#ef5350',4),
    som_alto_perto: r0(1,1,118,118,'#ffe5e0',18)+mini('caixa_som',58,34,.62)+gente('Bia',{x:32,y:36,boca:'dor',b1:[[-24,26],[-15,4]],b2:[[24,26],[15,4]]}),
    longe_som: r0(1,1,118,118,'#e6f7ea',18)+mini('caixa_som',80,16,.32)+gente('Bia',{x:28,y:40,b2:[[18,36],[24,46]]})+lin('M76 78H50m8-7l-8 7 8 7','#43a047',4),
    /* luz e visão */
    ler_claro: F.ler, ler_escuro: r0(1,1,118,118,'#2b3350',18)+em(10,14,.84,gente('Ana',{x:60,y:30,semPernas:1,boca:'neutro',b1:[[-20,38],[-9,48]],b2:[[20,38],[9,48]]})+path('M36 74q12-8 24 0 12-8 24 0v26q-12-8-24 0-12-8-24 0z','#8b93a8'))+r0(1,1,118,118,'rgba(20,26,52,.45)',18),
    tela_longe: sala('#e6f7ea','#c9e0c4')+rect(66,28,46,36,'#37424c',5)+r0(70,32,38,28,'#81d4fa',2)+rect(82,64,14,28,'#607d8b',2)+gente('Caio',{x:26,y:34})+lin('M42 100h36m-7-6l7 6-7 6M49 94l-7 6 7 6','#43a047',3.6),
    tela_perto: sala('#ffe5e0','#eec3b5')+rect(50,24,62,46,'#37424c',5)+r0(55,29,52,36,'#81d4fa',2)+rect(74,70,14,22,'#607d8b',2)+gente('Caio',{x:38,y:36,boca:'dor',b2:[[16,34],[20,40]]}),
    pausa_tela: sala('#e6f7ea','#c9e0c4')+rect(8,58,42,30,'#37424c',4)+r0(12,62,34,22,'#5b6b75',2)+gente('Nina',{x:78,y:34,boca:'sono',b1:[[-22,16],[-16,-6]],b2:[[22,16],[16,-6]]})+mini('janela',10,8,.4),
    olhar_sol: fundo('#ffe3c2','#ffd28a')+solzinho(94,24,15)+gente('Davi',{x:40,y:36,boca:'dor',b2:[[22,28],[26,16]]})+nao(),
    /* vida */
    girino_sapo: F.girino_pernas, lava_pe: '',
    ninho_filhotes: r0(1,1,118,118,'#e3f4ff',18)+mini('ninho',12,34,.8)+[[40,56],[60,50],[80,56]].map(([x,y])=>circle(x,y,9,'#ffd54f')+c0(x-3,y-2,1.6,'#22303a')+c0(x+3,y-2,1.6,'#22303a')+p0(`M${x-4} ${y+2}h8l-4 6z`,'#ef6c57')).join('')+mini('pássaro',4,0,.4),
    cachorra_filhotes: r0(1,1,118,118,'#fff0dc',18)+mini('cachorro',2,8,.7)+mini('cachorro',62,56,.4)+mini('cachorro',30,68,.36),
    migracao: r0(1,1,118,118,'#cfeaff',18)+nuv(64,70,.42)+[[20,56],[38,42],[56,28],[72,42],[90,56]].map(([x,y])=>lin(`M${x-9} ${y-5}q6-3 9 5 3-8 9-5`,'#37424c',4)).join(''),
    formigueiro: r0(1,1,118,118,'#e3f4ff',18)+p0('M1 76q24-4 34-34 8-14 24-14t24 14q12 30 35 34v25q0 18-18 18H19Q1 119 1 101z','#b9835a')+c0(59,36,8,'#5d3a22')+[[18,78],[50,66],[78,82],[34,94]].map(([x,y])=>em(x-6,y-6,.26,F.formiga)).join(''),
    morcego_noite: noite()+mini('morcego',22,26,.7), bicho_pau: F['bicho-pau'],
    abelha_flor: fundo()+mini('flor',0,28,.74)+mini('abelha',58,8,.5), passaro_semente: fundo()+mini('pássaro',10,16,.74)+em(88,38,.18,F.semente)+em(92,66,.18,F.semente,30)+em(84,88,.18,F.semente,60),
    sapo_mosca: r0(1,1,118,118,'#dff3e0',18)+mini('sapo',2,30,.72)+tubo('M66 72q18-6 26-28','#f58ba0',4)+em(80,18,.24,F.mosquito_aedes),
    picada: r0(1,1,118,118,'#fff0dc',18)+mini('escorpiao',50,10,.55)+tubo('M8 104q26-26 54-18','#f2c29b',18)+c0(56,84,5,'#e53935')+lin('M66 92l8 6M70 82l10 0','#e53935',4),
    conferir_sapato: sala()+mini('chinelo',50,54,.5)+gente('Vovô',{x:36,y:32,b2:[[20,36],[34,42]]})+mini('lupa',62,34,.4),
    atendimento: r0(1,1,118,118,'#e0f6f8',18)+gente('Médica',{x:80,y:30,mira:1,b2:[[18,34],[26,38]]})+gente('Nina',{x:32,y:40,boca:'neutro'})+em(46,2,.26,F.curativo),
    /* saúde e cuidados */
    cozinhar: sala('#fff0dc','#e4bd8c')+gente('Vovô',{x:34,y:30,b2:[[20,36],[32,40]]})+em(52,48,.5,F.vapor)+rect(50,100,62,10,'#90a4ae',3),
    comida_estragada: ellipse(60,72,52,34,'#ffffff')+e0(60,70,40,25,'#eef3f6')+path('M30 70q0-24 30-24t30 24q-8 16-30 16t-30-16z','#b7a26a')+c0(48,62,6,'#6e8f5a')+c0(70,70,7,'#6e8f5a')+c0(60,54,4,'#6e8f5a')+lin('M34 34q-6-8 0-14M60 30q-6-8 0-14M86 34q-6-8 0-14','#8aa06a',4),
    lixo_rua: F.lixo_chao, oleo_rio: r0(1,1,118,118,'#e6e2d6',18)+p0('M1 70q15-8 30 0t30 0 30 0 28 0v31q0 18-18 18H19Q1 119 1 101z','#64a8c3')+`<g transform="rotate(58 40 36)">${rect(16,20,52,30,'#ffca28',6)}${rect(66,28,12,14,'#e65100',3)}</g>`+p0('M44 62q10 14 4 24h34q14 4 12 12-20 8-52 2-14-6-6-16 6-10 8-22z','#4a3a1a'),
    telefone_emergencia: r0(1,1,118,118,'#e6f7ea',18)+gente('Ana',{x:40,y:34,b2:[[22,26],[17,4]]})+rect(52,18,9,20,'#37424c',3)+mini('ambulancia',58,56,.5),
    chamar_adulto: r0(1,1,118,118,'#e6f7ea',18)+gente('Profa',{x:84,y:28})+gente('Léo',{x:34,y:42,boca:'o',b2:[[20,30],[30,24]]}),
    lavar_machucado: banheiro()+torneira(60,14)+pingos([[82,46],[80,58],[84,66]])+tubo('M4 104q34-34 74-28','#c68c5e',18)+c0(80,78,5,'#e57373')+em(4,8,.34,F.curativo),
    fio_caido: r0(1,1,118,118,'#e6e2ea',18)+tubo('M20 118V14','#8d6e63',8)+tubo('M4 24h34','#8d6e63',6)+lin('M34 26q50 20 40 76l24 6','#37424c',5)+em(78,66,.36,path('M66 6L22 68h28l-8 46 48-66H60z','#ffca28'))+nao(100,28,14),
    remedio_outro: r0(1,1,118,118,'#ffe5e0',18)+gente('Bia',{x:36,y:36,boca:'o',b2:[[18,28],[12,14]]})+mini('remedio',60,34,.44)+nao(),
    remedio_medico: r0(1,1,118,118,'#e6f7ea',18)+gente('Médica',{x:36,y:30,b2:[[20,34],[30,30]]})+mini('remedio',60,22,.44)+certo(),
    remedio_alto: sala('#e6f7ea','#c9e0c4')+rect(48,34,64,7,'#8d6e63',2)+mini('remedio',62,2,.27)+mini('produto_limpeza',84,2,.27)+gente('Davi',{x:28,y:50,s:.86}),
    dose_exagerada: r0(1,1,118,118,'#ffe5e0',18)+mini('remedio',6,20,.5)+[[70,40],[86,34],[100,44],[74,58],[92,60],[82,76],[102,74],[68,82],[92,92],[76,98]].map(([x,y])=>circle(x,y,7,'#ffffff')+lin(`M${x-4} ${y}h8`,'#b0bec5',2)).join('')+nao(26,98,14),
    mover_ferido: r0(1,1,118,118,'#ffe5e0',18)+`<g transform="rotate(90 60 60) translate(22 -14)">${gente('Caio',{x:60,y:30,boca:'dor'})}</g>`+gente('Léo',{x:26,y:16,s:.72,boca:'o'})+nao(100,28,14),
    apagar_luz: sala('#e6f7ea','#c9e0c4')+gente('Nina',{x:34,y:34,b2:[[20,24],[32,20]]})+em(56,30,.38,F.interruptor)+certo(),
    luz_vazia: sala('#fff3c4','#e4cf8c')+lin('M60 1v18','#607d8b',3)+em(36,14,.4,F['lâmpada'],180)+lin('M36 40l-10 6M84 40l10 6M60 62v10','#ffb300',4)+mini('mesa',30,64,.44),
    torneira_pingando: banheiro()+torneira(46,20)+pingos([[68,60,1.5],[68,82,1.5]])+path('M36 94h62l-10 18H46z','#ffffff'),
    consertar: banheiro('#dff3e8','#b9dcc6')+gente('Vovô',{x:34,y:30,b2:[[20,30],[34,30]]})+torneira(82,34)+tubo('M66 60l16-16','#ef5350',7)+certo(),
    balde: sala('#e3f4ff','#c9d6dd')+gente('Profa',{x:36,y:28,b2:[[20,38],[28,50]]})+path('M58 78h44l-6 34H64z','#42a5f5')+e0(80,79,21,5,'#b3e5fc')+lin('M58 78q22-34 44 0','#607d8b',3.4),
    compra_consciente: sala('#e6f7ea','#c9e0c4')+gente('Médica',{x:36,y:30,b2:[[20,38],[28,48]]})+mini('sacola_retornavel',54,48,.54),
    copo_caneca: r0(1,1,118,118,'#e6f7ea',18)+mini('xícara',14,22,.76)+certo(),
    pano_camiseta: r0(1,1,118,118,'#e6f7ea',18)+mini('roupa_leve',0,14,.5)+lin('M56 46h16m-6-6l6 6-6 6','#43a047',4)+em(66,42,.44,F.toalha),
    papel_reciclado: r0(1,1,118,118,'#e6f7ea',18)+em(2,30,.44,F.papel)+em(38,38,.36,F.reciclar)+em(72,30,.42,F.livro),
    pet_reciclada: r0(1,1,118,118,'#e6f7ea',18)+em(2,30,.46,F.plastico)+em(38,38,.36,F.reciclar)+em(70,32,.44,F.roupa_leve),
    garrafa_vaso: r0(1,1,118,118,'#e6f7ea',18)+path('M36 60h48v40q0 10-10 10H46q-10 0-10-10z','#a5e0f7')+p0('M39 72h42v28q0 7-7 7H46q-7 0-7-7z','#8a5a3a')+tubo('M60 72V34','#66bb6a',5)+path('M60 56Q36 56 32 36q24-2 28 20zM60 46q22 0 28-24-26 0-28 24z','#81c784'),
    /* crescer */
    crianca: fundo()+gente('Ana',{x:60,y:36,s:.95,b1:[[-22,14],[-24,2]],b2:[[22,14],[24,2]],boca:'rindo'}),
    adolescente: r0(1,1,118,118,'#efe6ff',18)+gente('Nina',{x:60,y:22,s:1.12,b1:[[-19,38],[-9,46]],b2:[[19,38],[9,46]]})+rect(52,64,16,20,'#5c6bc0',3),
    crescendo: fundo()+em(-6,58,.46,F['bebê'])+gente('Léo',{x:52,y:56,s:.68})+gente('Léo',{x:90,y:28,s:1.02}),
    respeito: F.amigos, conversar: sala('#efe6ff','#d8c9f0')+gente('Profa',{x:80,y:30,mira:1})+gente('Davi',{x:34,y:42})+path('M34 6h34q8 0 8 8v6q0 8-8 8H52l-8 8v-8H34q-8 0-8-8v-6q0-8 8-8z','#ffffff')+c0(42,17,2.6,'#8e77d4')+c0(51,17,2.6,'#8e77d4')+c0(60,17,2.6,'#8e77d4'),
    mao_panela: r0(1,1,118,118,'#fff0dc',18)+em(48,40,.58,F.vapor)+api.CENA.maozinha(30,56,'#c68c5e',1,-30)+lin('M50 60l8 4M52 50l8-2','#e53935',4),
    transito: r0(1,1,118,118,'#e3e8ea',18)+p0('M1 76h118v25q0 18-18 18H19Q1 119 1 101z','#78909c')+lin('M10 96h16M44 96h16M78 96h16','#fff',4)+mini('carro',2,40,.46)+mini('táxi',58,40,.46)+ondas(50,28,'#ef6c57',.8)+ondas(22,24,'#ef6c57',.6)+ondas(88,26,'#ef6c57',.7),
    protetor_ouvido: r0(1,1,118,118,'#e6f7ea',18)+gente('Vovô',{x:44,y:36})+lin('M26 34q0-22 18-22t18 22','#fb8c00',6)+rect(20,30,10,16,'#fb8c00',4)+rect(58,30,10,16,'#fb8c00',4)+mini('caixa_som',74,40,.42),
    /* clima e Terra */
    dia_claro: F.ceu_azul, verao: F.praia, inverno: r0(1,1,118,118,'#dbe7f2',18)+gente('Davi',{x:46,y:32})+em(66,30,.42,F.casaco)+em(76,4,.26,F.frio), clima_mapa: em(4,4,.94,F.continente)+em(64,58,.42,F['cana'].length?F.guarda_chuva:F.gota),
    mapa_parede: F.mapa, sapato_ok: F.conferir_sapato,
    nascente: r0(1,1,118,118,'#ffd9b0',18)+circle(26,72,17,'#ffb74d')+p0('M1 76q60-10 118 0v25q0 18-18 18H19Q1 119 1 101z','#8bc48a')+gente('Bia',{x:78,y:30}),
    poluicao_rio: F.rio_poluido, floresta: F.mata_ciliar, asfalto: r0(1,1,118,118,'#cfdde6',18)+pingos([[24,24],[44,18],[64,26],[84,18],[102,26]],'#1e88e5')+p0('M1 50h118v51q0 18-18 18H19Q1 119 1 101z','#607d8b')+lin('M14 62q10-5 20 0t20 0 20 0 20 0 16 0M24 78q10-5 20 0t20 0 20 0 14 0','#4fc3f7',5)+em(40,82,.3,rect(18,34,84,52,'#37424c',7)+lin('M34 44v32M48 44v32M62 44v32M76 44v32M90 44v32','#cfd8dc',6)),
    horta_adubada: F.horta, cobre_solo: F.capim,
    sol_solo: r0(1,1,118,118,'#d8f0ff',18)+solzinho(60,26,15)+p0('M1 84h118v17q0 18-18 18H19Q1 119 1 101z','#d9a86a')+lin('M36 50l-8 26M60 54v24M84 50l8 26','#ffb300',4),
    ar_sobe: r0(1,1,118,118,'#d8f0ff',18)+p0('M1 88h118v13q0 18-18 18H19Q1 119 1 101z','#d9a86a')+lin('M36 82V32m-9 10l9-10 9 10M60 82V20m-9 10l9-10 9 10M84 82V32m-9 10l9-10 9 10','#ef6c57',5),
    ar_desloca: r0(1,1,118,118,'#d8f0ff',18)+p0('M1 88h118v13q0 18-18 18H19Q1 119 1 101z','#d9a86a')+lin('M12 40h84m-10-9l10 9-10 9M12 64h84m-10-9l10 9-10 9','#42a5f5',5),
    vento_forma: r0(1,1,118,118,'#d8f0ff',18)+em(4,8,.6,F.vento)+em(46,34,.62,F['árvore'],12),
    arteria: tubo('M6 60h108','#e53935',22)+lin('M24 60h64m-10-9l10 9-10 9','#fff',5), veia: tubo('M6 60h108','#3f7fd6',22)+lin('M96 60H32m10-9l-10 9 10 9','#fff',5),
    capilares: tubo('M4 60h22M94 60h22','#8e6cd8',11)+tubo('M26 60q14-40 34-40t34 40M26 60h68M26 60q14 40 34 40t34-40','#8e6cd8',5),
    polen: r0(1,1,118,118,'#e3f4ff',18)+mini('rosa',2,42,.52)+mini('flor',62,42,.5)+mini('abelha',42,4,.4)+[[34,42],[48,34],[72,34],[84,42]].map(([x,y])=>c0(x,y,3,'#ffb300')).join(''),
    fruto_semente: path('M60 26q10-14 30-8 26 10 20 46-6 36-50 46Q16 100 10 64 4 28 30 18q20-6 30 8z','#ef5350')+p0('M60 34q10-8 24-4 18 8 14 34-6 26-38 36Q28 90 22 64q-4-26 14-34 14-4 24 4z','#fff3d9')+ellipse(50,64,5,10,'#6d4433',10)+ellipse(70,64,5,10,'#6d4433',-10)+tubo('M60 26V10','#8d6e63',5),
    flor_fecundada: em(0,4,.96,F.flor)
  });
  for (const k of Object.keys(F)) if (!F[k]) delete F[k];

  /* ---------- Nomes com artigo ---------- */
  const N = {};
  for (const linha of `
o Sol:sol|a nuvem:nuvem|a árvore:árvore|a flor:flor|a rosa:rosa|o peixe:peixe|o gato:gato|a pedra:pedra|a pedra cinza:pedra_cinza|a bola:bola|a lata:lata|a casa:casa|o carro:carro
a raiz:raiz|o caule:caule|a folha:folha|o fruto:fruta fruto|a semente:semente|o broto:broto|a muda:muda|a planta adulta:planta|a minhoca:minhoca|a cobra:cobra
os pelos:pelo|as penas:pena|as escamas:escama|a carapaça:casco|o leite:leite|a lã:la|o mel:mel pote_mel|o ovo:ovo|a água:agua gota|o sal:sal|o trigo:trigo|a cana:cana
o olho:olho|a orelha:orelha|o nariz:nariz|a língua:lingua|a mão:dedo|a cabeça:cabeca|o tronco:tronco|o braço:braco|a perna:perna
a escova de dentes:escova|o sabonete:sabonete|a toalha:toalha|o pente:pente|a pasta de dentes:pasta|a esponja:esponja|a lixeira:lixeira
a madeira:madeira|o metal:metal|o vidro:vidro|o plástico:plastico|o papel:papel|a vacina:vacina|o remédio:remedio|o produto de limpeza:produto_limpeza
a tomada:tomada|a panela quente:panela_quente|a panela:panela|o guarda-chuva:guarda_chuva|a lamparina:lamparina|o vaso de barro:vaso_barro
o carrinho de madeira:carrinho_madeira|o carrinho de plástico:carrinho_plastico|o pote de plástico:pote_plastico|o pote de vidro:pote
o tecido claro:tecido_claro|o tecido cinza:tecido_cinza|o tecido escuro:tecido_escuro|o papel branco:papel_branco|o papel cinza:papel_cinza|o papel preto:papel_escuro
a pedra clara:pedra_clara|a pedra escura:pedra_escura|a estrela:estrela|a Lua:lua|o céu de dia:ceu_azul|o céu de noite:ceu_escuro|o amanhecer:amanhecer|o meio do dia:sol_alto|o pôr do sol:poente
a folha seca:folha_seca|as folhas caindo:folhas_caindo|o casaco:casaco|o frio:frio|a praia:praia|o jardim florido:jardim|a bandeira:bandeira
a carne:carne|o refrigerante:refrigerante|o salgadinho:salgadinho|o biscoito:biscoito|o prato variado:prato_misto|o prato colorido:prato_saudavel|o prato de doces:prato_doces|as frutas:frutas_variadas|as verduras e legumes:vegetais_variados
o pudim:pudim|o bombom:bombom|o açúcar:açúcar|o bolo:bolo|o arroz:arroz|o feijão:feijao|a batata:batata|a laranja:laranja|a abóbora:abobora|o pão:pão|o queijo:queijo
a água parada:agua_parada|a água suja:agua_suja|a água tratada:agua_tratada|o escorpião:escorpiao|a aranha:aranha aranha_marrom|o mosquito da dengue:mosquito_aedes|a joaninha:joaninha|a borboleta:borboleta|a lagarta:lagarta|a crisálida:casulo|os ovinhos:ovo_borboleta
os ovos do sapo:ovos_sapo|o girino:girino|o girino com pernas:girino_pernas|o sapo:sapo|o pintinho:pintinho|a galinha:galinha
a formiga:formiga|a ovelha:ovelha|a baleia:baleia|o golfinho:golfinho|o tubarão:tubarao|a água-viva:água-viva|o polvo:polvo|o caracol:caracol|a tartaruga:tartaruga|o morcego:morcego|o pinguim:pinguim|a onça:onca|o macaco:macaco|o mico-leão-dourado:mico-leão-dourado|o lobo:lobo|a capivara:capivara|o gafanhoto:gafanhoto|a lebre:lebre|o bicho-pau:bicho-pau bicho_pau
o cogumelo:cogumelo|os fungos no tronco:fungo_tronco|as bactérias:bacteria|o vírus:virus|o verme:verme|as algas:alga|o capim:capim
o Sol nascendo:nascente|a sombra comprida:sombra_longa|a sombra curta:sombra_curta|a sombra:sombra|a haste:poste
a evaporação:evaporacao|a condensação:condensacao|a precipitação:precipitacao|a infiltração:infiltracao
o cérebro:cerebro|os pulmões:pulmoes|o coração:coracao|o estômago:estomago|o fígado:figado|os rins:rins|o intestino:intestino|a bexiga:bexiga|a boca:boca|o esôfago:esofago|a traqueia:traqueia|os brônquios:bronquios|o sangue:sangue|os músculos:musculo|os ossos:esqueleto|as artérias:arteria|os capilares:capilares|as veias:veia
a pilha:bateria|a lâmpada:lampada lâmpada|o fio:fio|o interruptor:interruptor
a Lua nova:lua_nova|o quarto crescente:lua_crescente|a Lua cheia:lua_cheia|o quarto minguante:lua_minguante
a chuva:chuva|a neve:neve|o granizo:granizo|a geada:geada
o gelo:gelo|o copo de vidro:copo|a colher de metal:colher|a colher de pau:colher_pau|a planta com luz e água:planta_luz planta_agua planta_saudavel
o milho:milho|a maçã:maçã|a janela:janela|a mesa:mesa|a faca:faca|a boneca:boneca|o livro:livro|a pipa:pipa|o sino:sino|o rádio:rádio|o violino:violino|a vassoura:vassoura
o ímã:imã|o prego:prego|a borracha:borracha|a chave:chave|o clipe:clipe|o anel:anel|a rolha:rolha`.split(/[|\n]/)) { const [n,ks]=linha.split(':'); for (const k of (ks||'').split(' ').filter(Boolean)) N[k]=n; }
  for (const linha of `
lavar as mãos:lavar_maos|tomar banho:banho|escovar os dentes:escovar_dentes|dormir bem:dormir|correr e brincar:correr|brincar à tarde:brincar_tarde|ler um livro:ler|ouvir música:ouvir_musica|beber água:beber_agua|regar a planta:regar
plantar uma árvore:plantar_arvore|brincar junto:amigos|ajudar quem caiu:ajudar|dividir o lanche:compartilhar|dar um abraço:abracar|brigar:briga|deixar de fora:excluir|empurrar:empurrar|tomar café da manhã:cafe_manha|almoçar:almoco
antes de comer:antes_comer|ficar com a mão suja:mao_suja|comer com a mão suja:comer_sujo|ficar sem dormir:ficar_sem_dormir|não escovar os dentes:nao_escovar|cuspir a espuma:cuspir|usar fio dental:fio_dental|varrer a casa:varrer|tirar o lixo:tirar_lixo
deixar lixo no chão:lixo_chao|deixar comida aberta:comida_aberta|fechar a torneira:fechar_torneira|deixar a torneira aberta:torneira_aberta|tomar banho curto:banho_curto|tomar banho longo:banho_longo|lavar a fruta:lavar_fruta|lavar a verdura:lavar_verdura
lavar a calçada com mangueira:lavar_calcada|usar a água de novo:reusar_agua|queimar lixo:queimar_lixo|cuidar da floresta:proteger_floresta|proteger os animais:nao_cacar|caçar animais:cacar|cortar árvores:cortar_arvore|queimar a floresta:queimar_floresta
usar o pote de novo:reusar_pote|jogar o pote fora:jogar_fora_pote|desperdiçar papel:desperdicar_papel|doar roupas:doar_roupa|usar sacola de pano:sacola_retornavel|guardar a escova:guardar_escova|pôr pasta na escova:escova_pasta
dormir sem escovar:dormir_sem_escovar|comer muito doce:muito_doce_sem_escovar|tomar vacina:tomar_vacina|usar chapéu:chapeu_sol|ficar sem chapéu:sol_sem_chapeu|passar protetor solar:protetor_solar|ficar sem protetor:sem_protetor|ficar sem água:sem_agua
depois do banheiro:apos_banheiro|secar a água parada:secar_poca|planta no escuro:planta_escuro planta_sem_luz|planta sem água:planta_seca|ontem:ontem|hoje:hoje|amanhã:amanha`.split(/[|\n]/)) { const [n,ks]=linha.split(':'); for (const k of (ks||'').split(' ').filter(Boolean)) if(!N[k]) N[k]=n; }
  const dias = [['dom','domingo'],['seg','segunda-feira'],['ter','terça-feira'],['qua','quarta-feira'],['qui','quinta-feira'],['sex','sexta-feira'],['sab','sábado']];
  const meses = ['janeiro','fevereiro','março','abril','maio','junho','julho','agosto','setembro','outubro','novembro','dezembro'];
  for (const [k,n] of dias) N['dia_'+k]=n;
  for (const m of meses) N['mes_'+m.slice(0,3)]=m;
  for (const c of ['azul','vermelha','verde','amarela']) N['lixeira_'+c]='a lixeira '+c;
  // bichos e coisas simples que já têm nome igual à chave
  const FEM = 'zebra girafa foca anta arara vaca abelha pulga leoa pera uva banana alface cenoura salada sopa torta cidade ilha porta cama concha blusa mala represa caixa taça xícara lupa fita vela tampa empada cebola pulga joaninha vassoura boneca roda rede palha mola fralda tinta ilha sopa mãe guitarra juba tigela'.split(' ');
  D.comArt = k => N[k] || (FEM.includes(k)?'a ':'o ')+k.replaceAll('_',' ');
  // item: 'figura' ou 'figura:o nome na tela'
  D.item = t => { const i=t.indexOf(':'), f=i<0?t:t.slice(0,i), n=i<0?D.comArt(t):t.slice(i+1); return {f,n,b:n.replace(/^(o|a|os|as|um|uma) /,'')}; };
  D.cieNome = k => D.comArt(k).replace(/^(o|a|os|as) /,'');
  const contrai = (n,m,prep) => /^(os|as|o|a) /.test(n) ? n.replace(/^(os|as|o|a) /,(_,a)=>m[a]+' ') : prep+' '+n;
  D.em = n => contrai(n,{o:'no',a:'na',os:'nos',as:'nas'},'em');   // D.em('a raiz') = 'na raiz'
  D.de = n => contrai(n,{o:'do',a:'da',os:'dos',as:'das'},'de');   // D.de('a raiz') = 'da raiz'
  D.Cap = s => /^\d/.test(s) ? s : s.replace(/[\p{L}]/u,c=>c.toUpperCase());

  /* ---------- Cartões do calendário ---------- */
  const cartao = (topo,meio,cor) => rect(10,14,100,98,'#ffffff',10)+path('M10 44V24q0-10 10-10h80q10 0 10 10v20z',cor)+tubo('M34 6v16M86 6v16','#90a4ae',5)+`<text x="60" y="38" text-anchor="middle" font-size="15" font-weight="900" fill="#fff" stroke="none">${topo}</text>`+meio;
  dias.forEach(([k,n],i) => F['dia_'+k]=cartao(n.split('-')[0].toUpperCase(),dias.map((_,j)=>j===i?circle(24+j*12,92,7,'#ffca28'):c0(24+j*12,92,4,'#cfd8dc')).join('')+em(43,48,.3,[F.sol,F.livro,F['bola'],F['lápis']||F.flor,F.sino,F.sopa,F.pipa][i]),['#ef5350','#42a5f5','#66bb6a','#ab47bc','#ff9f43','#26a69a','#ec407a'][i]));
  const simb = ['sol','palhaço','folhas_caindo','folha_seca','flor','fogo','pipa','vento','jardim','dado','nuvem','estrela'];
  const corMes = ['#ef5350','#ff9f43','#ffb300','#8bc34a','#43a047','#26a69a','#29b6f6','#42a5f5','#5c6bc0','#ab47bc','#ec407a','#e53935'];
  const folhinha = (i,num) => cartao(meses[i].toUpperCase().slice(0,3),`<text x="60" y="94" text-anchor="middle" font-size="46" font-weight="900" fill="#33434f" stroke="none">${num}</text>`,corMes[i]);
  meses.forEach((m,i) => F['mes_'+m.slice(0,3)]=folhinha(i,i+1));   // mes_abr: número do mês
  // dia_abr_18: folhinha de uma data. Data nova entra nesta lista.
  const DATAS = {abr:[18,19,21,22],ago:[22],fev:[29],jun:[5],mai:[1,13],nov:[15,19,20],set:[7,21]};
  meses.forEach((m,i) => (DATAS[m.slice(0,3)]||[]).forEach(d => { const k=`dia_${m.slice(0,3)}_${d}`; F[k]=folhinha(i,d); N[k]=`dia ${d===1?'1º':d} de ${m}`; }));
  ['ontem','hoje','amanha'].forEach((k,i) => F[k]=cartao(['ONTEM','HOJE','AMANHÃ'][i],[0,1,2].map(j=>j===i?circle(30+j*30,76,14,'#ffca28'):circle(30+j*30,76,9,'#dfe7ec')).join('')+lin('M22 100h76m-8-6l8 6-8 6','#90a4ae',3.4),['#90a4ae','#43a047','#42a5f5'][i]));
  F.cabeca = `<g transform="translate(60 66) scale(2.5)">${api.cabeca('Bia')}</g>`;
  F.tronco = path('M30 22q30 12 60 0l22 18-12 20-12-8v58H32V52l-12 8L8 40z','#f06292')+p0('M44 24q16 14 32 0l-4-4H48z','#f2c29b');
  F.braco = tubo('M22 24l34 44 42 20','#f2c29b',20)+tubo('M20 20l14 20','#f06292',26)+circle(98,90,12,'#f2c29b')+tubo('M104 84l8-8','#f2c29b',5);
  F.perna = tubo('M50 8v88','#f2c29b',22)+path('M36 8h28v26H36z','#5c6bc0')+path('M38 94h26q30 0 34 18H38z','#ef6c57');
  F.poste = F.haste; F.lampada = F['lâmpada'];

  D.cie = (k,tam=100) => { if (!Object.hasOwn(F,k)) throw new Error('Figura ausente: '+k); return svg(F[k],tam,T_esc(D.cieNome(k))); };
  function T_esc(s){ return String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c])); }

  /* ---------- Esquemas de tocar: desenho + botões HTML ---------- */
  const esquema = (figura,spots,rotulo,w,h) => `<div class="esq" style="width:min(92%,calc(${w}px*var(--z)));aspect-ratio:${w}/${h}">${figura}${spots.map(([k,x,y])=>rotulo?`<span class="esq-n" style="left:${x}%;top:${y}%">${D.Cap(D.cieNome(k))}</span>`:`<button class="gopt esq-b" data-v="${k}" aria-label="${T_esc(D.cieNome(k))}" style="left:${x}%;top:${y}%">?</button>`).join('')}</div>`;
  const tela = (vb,corpo) => T.pronto(`<svg viewBox="0 0 ${vb}" aria-hidden="true">${T.g(corpo)}</svg>`);
  api.esquema = esquema; api.tela = tela;
  D.planta = (rot=false) => esquema(tela('300 300',r0(0,0,300,300,'#e3f4ff',22)+p0('M0 214q150-14 300 0v64q0 22-22 22H22Q0 300 0 278z','#a9764d')+p0('M0 214q150-14 300 0v12q-150-14-300 0z','#8bc34a')
    +tubo('M150 218v54M150 222l-44 40M150 222l44 40M150 240l-24 42M150 240l24 42M118 250l-22 6M182 250l22 6','#d8ab7c',6)+tubo('M150 216V78','#66bb6a',12)
    +path('M150 176Q78 176 54 118q76-10 96 58z','#81c784')+lin('M68 126q50 14 76 44','#4a9950',3)+path('M150 146q8-50 74-58 0 58-74 66z','#81c784')+lin('M216 96q-40 14-60 48','#4a9950',3)
    +tubo('M150 184q30 0 46-8','#66bb6a',6)+circle(208,186,20,'#ef5350')+p0('M208 168q2-12 14-14-2 12-14 14z','#66bb6a')+brilho(201,178,3,6,30)
    +[0,60,120,180,240,300].map(a=>{const k=a*Math.PI/180;return circle(+(150+25*Math.sin(k)).toFixed(1),+(54-25*Math.cos(k)).toFixed(1),17,'#f48fb1');}).join('')+circle(150,54,16,'#ffca28')),
    [['raiz',50,87],['caule',50,61],['folha',29,46],['flor',50,18],['fruta',rot?80:69,rot?71:62]],rot,300,300);
  D.corpoPartes = (rot=false) => esquema(tela('240 300',r0(0,0,240,300,'#eef6ff',22)+p0('M0 262h240v16q0 22-22 22H22Q0 300 0 278z','#c5e8b7')+gente('Bia',{x:120,y:64,s:2.7,b1:[[-19,36],[-24,48]],b2:[[19,36],[24,48]]})),
    [['cabeca',50,21],['tronco',50,54],['braco',27,59],['perna',58,78]],rot,250,312);
  D.sombra = (hora='manha',rot=false) => { if (typeof hora==='boolean'){rot=hora;hora='manha';} const cedo=hora!=='tarde', sx=cedo?52:308;
    return esquema(tela('360 230',r0(0,0,360,230,'#d8f0ff',22)+p0('M0 150q180-14 360 0v58q0 22-22 22H22Q0 230 0 208z','#ffe6a8')+em(sx-60,-12,1,solzinho(60,60,24))+p0(cedo?'M178 182l150 16v16l-154-18z':'M182 182L32 198v16l154-18z','#8b97a3')+tubo('M180 188V62','#a87440',15)),
      [['sol',cedo?14.4:85.6,21],['poste',50,48],['sombra',cedo?76:24,87]],rot,360,230); };
  D.cicloAgua = (rot=false) => esquema(tela('360 260',r0(0,0,360,260,'#d8f0ff',22)+em(-8,-16,.92,solzinho(60,60,22))
    +path('M180 176l70-92 44 52 30-26 50 66z','#a5b59a')+p0('M238 100l12-16 14 16-8 8-8-6z','#ffffff')+p0('M170 170q90-12 190 0v68q0 22-22 22H22L150 200z','#a9764d')+p0('M170 170q90-12 190 0v12q-100-12-196 2z','#8bc34a')
    +p0('M0 178q22-10 45 0t45 0 45 0 50 0q-4 50-40 82H22Q0 260 0 238z','#29a3dd')+lin('M14 200q10-6 20 0t20 0M70 214q10-6 20 0t20 0M24 236q10-6 20 0t20 0','#b3e5fc',4)
    +lin('M46 166V104m-9 11l9-11 9 11M78 168V96m-9 11l9-11 9 11M110 166V108m-9 11l9-11 9 11','#5cb8dd',5)+em(100,-6,.82,nuv(0,0,1))+em(224,-4,.92,nuv(0,0,1,'#90a4ae'))
    +pingos([[250,86,1.5],[272,94,1.5],[294,84,1.5],[262,116,1.5],[286,120,1.5],[308,108,1.5]],'#1e88e5')+lin('M240 192v36m-8-9l8 9 8-9M290 192v36m-8-9l8 9 8-9','#64c3ee',5)),
    [['evaporacao',21.6,54],['condensacao',41.5,rot?28:16],['precipitacao',79,40],['infiltracao',73.6,83]],rot,360,260);
  D.corpo = (quais=['cerebro','pulmoes','coracao','estomago'],rot=false) => { if (typeof quais==='boolean'){rot=quais;quais=['cerebro','pulmoes','coracao','estomago'];}
    const pele='#f6d3b3', o={cerebro:[108,8,.7],pulmoes:[96,100,.9],coracao:[132,132,.4],figado:[98,190,.56],estomago:[146,190,.5],rins:[108,222,.7],intestino:[108,232,.72],bexiga:[130,300,.34]};
    const ordem=['cerebro','pulmoes','coracao','figado','estomago','rins','intestino','bexiga'].filter(k=>quais.includes(k)&&!(k==='rins'&&0));
    const pos={cerebro:[50,14],pulmoes:rot?[31,45]:[37,46],coracao:rot?[63,51]:[53.5,50],estomago:[59,64.5],figado:[41,66],rins:[rot?72:60,74],intestino:[50,81],bexiga:[50,94]};
    if (quais.includes('rins')) { o.figado=[92,120,.66]; o.rins=[102,176,.82]; o.intestino=[102,246,.62]; o.intestino[0]=113; o.bexiga=[130,312,.33]; pos.figado=[43,45.5]; pos.rins=[36.5,63]; pos.intestino=[50,79]; pos.bexiga=[50,95]; }
    return esquema(tela('300 350',r0(0,0,300,350,'#eef6ff',22)+path('M100 96q50 14 100 0 34 6 40 44l22 120-26 6-26-104v188H90V162L64 266l-26-6 22-120q6-38 40-44z',pele)+rect(134,74,32,34,pele,10)+circle(150,52,46,pele)+ordem.map(k=>em(o[k][0],o[k][1],o[k][2],F[k])).join('')),
      ordem.map(k=>[k,...pos[k]]),rot,300,350); };
  D.circuito = (aberto=false,rot=false) => esquema(tela('360 250',r0(0,0,360,250,aberto?'#e4e9f2':'#eef8ff',22)+tubo('M70 126V62h192M290 92v92h-56M126 184H70v-20','#ef5350',7)
    +em(18,88,.9,F.bateria)+(aberto?'':c0(290,62,46,'rgba(255,224,102,.55)'))+`<g ${aberto?'opacity=".75"':''}>${em(242,12,.84,F['lâmpada'])}</g>`+rect(108,170,144,34,'#dfe7ec',8)+circle(132,184,8,'#90a4ae')+circle(228,184,8,'#90a4ae')+tubo(aberto?'M132 184l76-52':'M132 184h96','#66bb6a',9)),
    [['bateria',20,57],['fio',46,25],['lampada',81,25],['interruptor',50,aberto?64:74]],rot,360,250);
  D.faixa = (ks,rot=true,sep='→') => `<div class="faixa n${ks.length}">${ks.map((k,i)=>{const x=k==='?'?null:D.item(k);return `${i&&sep?`<i>${sep}</i>`:''}<div>${x?D.cie(x.f,ks.length>3?72:92):'<b class="vaga">?</b>'}${rot&&x?`<small>${D.Cap(x.b)}</small>`:''}</div>`;}).join('')}</div>`;
  D.lua = () => D.faixa(['lua_nova','lua_crescente','lua_cheia','lua_minguante']);
  F.solido=F.gelo; F.liquido=F.copo; F.gasoso=F.vapor;
  N.solido='o estado sólido'; N.liquido='o estado líquido'; N.gasoso='o estado gasoso';
  D.estados = () => D.faixa(['solido','liquido','gasoso'],true,'');
  D.cadeia = () => D.faixa(['capim','gafanhoto','sapo','cobra']);
  N.fecundacao='a fecundação'; N.gestacao='a gestação'; N.ovulo='o óvulo'; N.espermatozoide='o espermatozoide';
  D.reproducao = () => D.faixa(['ovulo','espermatozoide','fecundacao','gestacao'],true,'');
  D.nomear = (k,n) => { N[k]=n; }; D.temNome = k => !!N[k];
});

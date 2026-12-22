/* Figuras de Geografia: moradias, prédios, paisagens, transportes, trânsito, relevo, biomas, economia, Terra e mapas.
   Carregar depois de epocas.js e mapas.js. Mesmo jeito de desenhar (api.T); nada de palavra dentro do desenho. */
window.TRILHA_CONTEUDO.push(api => {
  const D = api.D, F = api.F, T = api.T, gente = api.gente, M = api.MINI;
  const {path,circle,ellipse,rect,p0,c0,e0,r0,lin,tubo,brilho,olho,sorriso,em,mix} = T;
  const {fundo,sala,banheiro,noite,solzinho,luazinha,nao,nuv} = api.FUNDO;
  const {txt,linhas,janelas,chama,fumaca} = api.DES;
  const A = Object.assign.bind(null,F);
  const solo = (c='#c5e8b7',y=92) => p0(`M1 ${y}h118v${101-y}q0 18-18 18H19Q1 119 1 101z`,c);
  const ceu = (c='#e3f4ff') => r0(1,1,118,118,c,18);
  const arv = (x,y,s=1,c='#66bb6a') => `<g transform="translate(${x} ${y}) scale(${s})">${rect(-4,0,8,22,'#8d6e63',2)+circle(0,-10,17,c)}</g>`;
  const pinheiro = (x,y,s=1,c='#4f9d5d') => `<g transform="translate(${x} ${y}) scale(${s})">${rect(-3,8,6,12,'#8d6e63',1)+path('M0 -30L15 -6H-15z',c)+path('M0 -16L19 10H-19z',c)}</g>`;
  const onda = (x,y,n=2,c='#bfe6ff') => lin(`M${x} ${y}`+'q6-5 12 0t12 0'.repeat(n),c,3);
  const casinha = (x,y,s=1,c='#ffe0b2',t='#ef6c57') => `<g transform="translate(${x} ${y}) scale(${s})">${rect(-16,0,32,24,c,1)+path('M-21 2L0 -16 21 2z',t)+rect(-5,9,10,15,'#8d6e63',1)}</g>`;
  const predio = (x,y,w,h,c,n=3) => rect(x,y,w,h,c,2)+Array.from({length:n},(_,j)=>r0(x+4,y+6+j*13,w/2-6,7,'#fff59d',1)+r0(x+w/2+2,y+6+j*13,w/2-6,7,'#b3e5fc',1)).join('');
  const mar = (y=70,c='#4fa8dc') => p0(`M1 ${y}q10-6 20 0t20 0 20 0 20 0 20 0 18-1v${101-y}q0 18-18 18H19Q1 119 1 101z`,c);

  /* ================= Moradias e cômodos ================= */
  A({
    predio: predio(30,8,60,102,'#90a4ae',0)+[0,1,2,3,4].map(j=>[0,1,2].map(i=>rect(37+i*17,16+j*16,12,10,(i+j)%3?'#b3e5fc':'#fff59d',1)).join('')).join('')+rect(51,95,18,15,'#8d6e63',1),
    palafita: ceu()+mar(78)+tubo('M26 64v42M46 64v44M74 64v44M94 64v42','#8d6e63',5)+rect(14,60,92,8,'#a1663a',2)+rect(26,34,68,28,'#e0b07a',2)+path('M18 36l42-22 42 22z','#c97b3a')+rect(52,42,14,20,'#6d4425',1)+r0(34,42,11,10,'#b3e5fc',1)+r0(75,42,11,10,'#b3e5fc',1),
    casa_madeira: rect(20,50,80,60,'#d9a066',2)+lin('M20 62h80M20 74h80M20 86h80M20 98h80','#a1663a',2.4)+path('M10 54l50-38 50 38z','#8d6e63')+rect(50,74,20,36,'#6d4425',2)+rect(28,66,16,16,'#b3e5fc',1)+rect(76,66,16,16,'#b3e5fc',1),
    casa_barro: rect(20,52,80,58,'#c98a5c',2)+lin('M30 58l12 10M64 60l10 8M84 74l10 8M28 88l12 8M78 94l10 6','#a1663a',2.4)+path('M8 58q24-40 52-40t52 40z','#e0b64c')+lin('M30 48l8-20M48 44l4-22M72 44l-4-22M90 48l-8-20','#a97a2c',2.6)+rect(48,72,24,38,'#6d4425',2),
    iglu: ceu('#d9ecff')+solo('#ffffff',90)+path('M16 98q0-62 44-62t44 62z','#f4faff')+lin('M22 76h76M32 56h56M40 56v20M60 38v18M80 56v20M28 76v20M50 76v20M92 76v20','#a9c7e0',3)+path('M50 98V82q12-14 26 0v16z','#5f88ad'),
    sobrado: rect(26,34,68,76,'#ffcc80',2)+path('M18 38l42-26 42 26z','#d8694a')+lin('M26 70h68','#d79a4a',4)+janelas([34,54,74],[46],12,14)+janelas([34],[80],14,14)+rect(66,80,18,30,'#6d4425',1),
    quarto: sala('#e8eaf6')+em(20,34,.8,F.cama)+rect(12,14,30,26,'#b3e5fc',2)+rect(94,64,18,30,'#c99a6a',2)+em(92,40,.2,F['lâmpada']),
    cozinha: sala('#fff3d9')+em(6,34,.62,F.fogao_novo)+em(62,22,.72,F.geladeira)+rect(8,12,44,16,'#ef9a9a',3),
    banheiro: banheiro()+em(4,40,.6,F.vaso_sanitario)+tubo('M104 92V20H84v8','#90a4ae',5)+path('M74 28h20l4 8H70z','#cfd8dc')+rect(62,82,52,14,'#ffffff',5)+lin('M78 44v8M86 46v8M92 44v8','#4fc3f7',3),
    sala_estar: sala('#e8f5e9')+em(26,10,.52,F.tv_nova)+rect(14,62,92,30,'#5c9ded',10)+rect(8,70,16,28,'#5c9ded',6)+rect(96,70,16,28,'#5c9ded',6)+lin('M60 66v20','#33689e',3),
    quintal: fundo()+lin('M2 74h116M14 60v30M34 60v30M54 60v30M74 60v30M94 60v30','#c99a6a',5)+arv(94,52,1.1)+tubo('M10 26L70 30','#90a4ae',2)+em(20,24,.24,F.blusa)+em(44,26,.24,F.camisa)+em(22,84,.24,F.bola),
    garagem_casa: F.garagem
  });

  /* ================= Prédios da cidade ================= */
  // fachada com letreiro: sinal é uma figura pequena
  const cruz = (c,x=60,y=30,r=11) => c0(x,y,r+4,'#fff')+r0(x-3.6,y-r+1,7.2,r*2-2,c,1)+r0(x-r+1,y-3.6,r*2-2,7.2,c,1);
  const B = (k,cor,topo,sinal,o={}) => { F[k] = ceu()+solo('#cfd8dc',100)+rect(14,46,92,60,cor,2)+(o.teto==='reto'?rect(10,40,100,9,topo,2):path('M8 50l52-30 52 30z',topo))+(o.semJan?'':janelas(o.jan||[22,86],[60],12,14))+(o.toldo?[0,1,2,3,4,5].map(i=>p0(`M${22+i*13} 58h13v8q-6.5 7-13 0z`,i%2?'#fff':o.toldo)).join('')+rect(24,72,34,22,'#b3e5fc',1)+rect(72,72,20,34,'#8d6e63',1):rect(48,74,24,32,'#8d6e63',2))+(o.extra||'')+sinal; };
  const placaS = (k,s=.26,y=14) => circle(60,y+16,18,'#fff')+em(60-60*s,y+16-60*s,s,F[k]);
  B('escola','#ffe0b2','#ef6c57',placaS('livro',.2),{jan:[20,34,76,90],extra:tubo('M98 46V12','#90a4ae',3)+p0('M99 12h16v11H99z','#2e9e4f')});
  B('hospital','#ffffff','#90caf9',cruz('#e53935',60,30),{teto:'reto',jan:[20,36,76,92],extra:janelas([20,36,76,92],[84],12,12)});
  B('posto_saude','#e8f5e9','#66bb6a',cruz('#e53935',60,30,9),{});
  B('farmacia','#ffffff','#66bb6a',cruz('#43a047',60,28,10),{teto:'reto',toldo:'#66bb6a',semJan:1});
  B('padaria','#fff3d9','#ef9a4a',placaS('pão',.22),{teto:'reto',toldo:'#ef9a4a',semJan:1});
  B('mercado','#fffde7','#ef5350',placaS('maçã',.22),{teto:'reto',toldo:'#ef5350',semJan:1});
  B('loja','#f3e5f5','#ab47bc',placaS('blusa',.22),{teto:'reto',toldo:'#ab47bc',semJan:1});
  B('banco','#e0f2f1','#26a69a',placaS('dinheiro',.24),{teto:'reto',jan:[20,34,76,90]});
  B('biblioteca','#efe6dc','#8d6e63',placaS('livro_antigo',.2),{jan:[20,34,76,90]});
  B('correio','#fff59d','#1e66c0',placaS('carta',.24),{teto:'reto'});
  B('delegacia','#cfd8dc','#3f6fb5',placaS('estrela',.24),{teto:'reto',jan:[20,34,76,90]});
  B('corpo_bombeiros','#ef9a9a','#d84343',placaS('mangueira',.22),{teto:'reto',semJan:1,extra:rect(20,64,80,42,'#fff',2)+em(28,58,.52,F.carro)});
  B('teatro','#f8d7da','#c2185b',placaS('mascara_carnaval',.24),{});
  B('cinema','#d1c4e9','#5e35b1',placaS('tv_nova',.24),{teto:'reto'});
  B('rodoviaria','#e3f2fd','#546e7a','',{teto:'reto',semJan:1,extra:em(30,52,.52,F['ônibus'])+em(4,14,.24,F['relógio'])});
  B('estacao','#ffe0b2','#8d6e63',placaS('relógio',.2),{semJan:1,extra:em(18,54,.5,F.trem)+lin('M6 108h108','#78909c',4)});
  B('secretaria','#e8eaf6','#7986cb',placaS('documento',.22),{teto:'reto'});
  A({
    museu: F.templo, camara: ceu()+solo('#cfd8dc',100)+path('M8 48l52-32 52 32z','#fff3d9')+rect(12,48,96,8,'#e8d3ad',1)+[20,38,56,74,92].map(x=>rect(x,56,9,40,'#ffffff',2)).join('')+rect(8,96,104,9,'#e8d3ad',2)+em(48,20,.2,F.microfone),
    prefeitura: ceu()+solo('#c5e8b7',100)+rect(10,50,100,54,'#fff3d9',2)+path('M36 50l24-18 24 18z','#d8694a')+janelas([16,30,82,96],[60,80],8,12)+rect(50,74,20,30,'#8d6e63',2)+circle(60,44,5,'#ffca28')+tubo('M60 32V6','#90a4ae',3)+p0('M61 6h20v13H61z','#2e9e4f')+p0('M71 8l7 4.5-7 4.5-7-4.5z','#ffd21f'),
    forum: ceu()+solo('#cfd8dc',100)+path('M10 46l50-28 50 28z','#eceff1')+rect(14,46,92,58,'#eceff1',2)+[24,42,70,88].map(x=>r0(x,50,8,50,'#cfd8dc',1)).join('')+lin('M60 54v34M44 60h32M50 88h20','#8d6e63',4)+lin('M44 60l-6 14h12zM76 60l-6 14h12z','#c98a1c',2.6),
    aeroporto: ceu()+solo('#90a4ae',84)+rect(8,54,46,34,'#eceff1',2)+janelas([14,26,38],[62],9,10)+rect(24,26,14,30,'#cfd8dc',2)+path('M18 14h26l-4 14H22z','#64b5f6')+em(48,12,.6,F['avião'])+lin('M58 104h12M78 104h12M98 104h12','#fff',4),
    porto: ceu()+mar(76)+em(52,26,.58,F.navio)+rect(4,72,48,34,'#b0bec5',2)+tubo('M20 72V20M20 24h44','#ffb300',5)+lin('M56 24v16','#546e7a',3)+rect(48,40,16,11,'#ef5350',1)+rect(8,60,16,12,'#42a5f5',1)+rect(28,60,16,12,'#66bb6a',1),
    praca: fundo()+arv(22,62,1)+arv(100,62,1)+rect(40,80,40,8,'#c99a6a',3)+rect(40,68,40,6,'#c99a6a',3)+r0(44,88,5,12,'#8d6e63')+r0(71,88,5,12,'#8d6e63')+tubo('M60 66V26','#78909c',4)+circle(60,22,8,'#ffe082'),
    parque: fundo()+tubo('M16 98L34 36h50l18 62','#ef5350',5)+lin('M48 38v38M66 38v38','#90a4ae',3)+rect(42,76,30,6,'#42a5f5',2)+path('M84 40l24 54h-12L78 52z','#ffca28')+arv(12,54,.7),
    quadra: ceu('#ffe0b2')+r0(1,60,118,41,'#ef8f5a')+p0('M1 100h118q0 19-18 19H19Q1 119 1 100z','#ef8f5a')+lin('M4 78h112M60 60v58','#fff',3)+`<circle cx="60" cy="88" r="14" fill="none" stroke="#fff" stroke-width="3"/>`+tubo('M16 60V22','#78909c',4)+rect(8,12,28,20,'#fff',2)+lin('M20 30h14','#ef5350',4)+em(76,34,.28,F.bola),
    rua: ceu()+predio(8,28,26,50,'#ffcc80',3)+predio(86,20,26,58,'#90caf9',4)+casinha(60,54,1)+r0(1,78,118,8,'#cfd8dc')+p0('M1 86h118v15q0 18-18 18H19Q1 119 1 101z','#607d8b')+lin('M10 102h16M42 102h16M74 102h16','#fff',4),
    patio: F.recreio, feira: fundo('#e3f4ff','#cfd8dc')+[0,1,2,3,4,5,6].map(i=>p0(`M${11+i*14} 30h14v12q-7 8-14 0z`,i%2?'#fff':'#ef5350')).join('')+tubo('M12 32v68M108 32v68','#8d6e63',4)+rect(8,72,104,12,'#c99a6a',2)+em(14,52,.2,F['maçã'])+em(32,52,.2,F.banana)+em(50,52,.2,F.tomate)+em(68,52,.2,F.alface)+em(86,52,.2,F.cenoura),
    fazenda: ceu()+solzinho(98,20,9)+p0('M1 62q50-22 118-4v43q0 18-18 18H19Q1 119 1 101z','#aedb8c')+rect(12,52,36,32,'#ef6c57',2)+path('M6 56l24-22 24 22z','#fff3d9')+rect(24,66,12,18,'#8d3a2a',1)+em(56,56,.38,F.vaca)+lin('M4 98h112M14 90v18M38 90v18M62 90v18M86 90v18M108 90v18','#c99a6a',4),
    ponte: ceu()+mar(84)+tubo('M24 88V30M96 88V30','#d84343',6)+lin('M2 70L24 32q36 50 72 0l22 38','#d84343',3.4)+lin('M36 48v24M48 56v16M60 58v14M72 56v16M84 48v24','#d84343',2.4)+rect(2,70,116,9,'#90a4ae',1),
    sitio: ceu()+p0('M1 66q60-20 118 0v35q0 18-18 18H19Q1 119 1 101z','#aedb8c')+casinha(40,54,1.2,'#fff3d9','#d8694a')+arv(92,50,1)+em(56,76,.28,F.galinha)+em(82,78,.24,F.galinha)+em(10,84,.26,F.alface),
    vizinhos: ceu()+solo('#c5e8b7',88)+casinha(30,42,1.3,'#ffe0b2','#ef6c57')+casinha(90,42,1.3,'#b3e5fc','#5c6bc0')+gente('Vovó',{x:36,y:70,s:.6,b2:[[18,24],[24,10]]})+gente('Tio',{x:84,y:69,s:.6,b1:[[-18,24],[-24,10]]}),
    condominio: ceu()+solo('#c5e8b7',98)+predio(8,26,30,76,'#ffcc80',5)+predio(45,14,30,88,'#90caf9',6)+predio(82,26,30,76,'#a5d6a7',5)
  });

  /* ================= Paisagens ================= */
  const morros = (c1='#8fbf7f',c2='#7aad6b') => p0('M1 72L30 30l26 34 24-40 39 48v20H1z',c1)+p0('M80 24l14 17-10 3-8-4-6 0z','#fff');
  A({
    natural: ceu()+solzinho(20,20,9)+morros()+p0('M1 70q60-10 118 0v31q0 18-18 18H19Q1 119 1 101z','#aedb8c')+p0('M58 74q-18 14 8 22 18 6 8 23h34q0-22-22-28-24-6-6-17z','#4fc3f7')+pinheiro(20,78,.8)+pinheiro(40,82,.9)+pinheiro(106,76,.7),
    rural: F.fazenda, urbana: ceu()+predio(6,40,22,54,'#90caf9',4)+predio(30,18,24,76,'#ffcc80',5)+predio(56,32,20,62,'#a5d6a7',4)+predio(78,12,24,82,'#ce93d8',5)+predio(100,46,16,48,'#ef9a9a',3)+p0('M1 92h118v9q0 18-18 18H19Q1 119 1 101z','#607d8b')+em(20,88,.26,F.carro)+em(66,88,.26,F.carro),
    litoral: ceu()+solzinho(98,20,9)+mar(56)+p0('M1 101q20-34 118-22v22q0 18-18 18H19Q1 119 1 101z','#ffe082')+tubo('M26 92q2-26 14-42','#a1663a',5)+[-70,-20,30,80,140].map(g=>`<g transform="translate(41 48) rotate(${g})">${path('M0 0q12-10 24-2-12 4-24 2z','#66bb6a')}</g>`).join('')+em(68,40,.3,F.barco),
    montanha: ceu()+p0('M4 100L58 16l60 84z','#8d9aa3')+p0('M58 16l60 84H70z','#76848e')+p0('M58 16l16 22-9 5-8-6-9 7-5-7z','#fff')+solo('#aedb8c',94),
    planalto: ceu()+p0('M1 96L22 44h74l23 52z','#c9945a')+p0('M22 44h74l4 9H18z','#8bc34a')+lin('M30 62h50M26 76h70','#a9764d',3)+solo('#aedb8c',94),
    planicie: ceu()+solzinho(96,22,10)+solo('#aedb8c',72)+lin('M10 84h24M50 92h30M84 82h22M18 104h40','#7cb85c',3)+p0('M1 100q40-10 60 0t58-2v6q-30 8-58 2t-60 0z','#4fc3f7'),
    depressao: ceu()+p0('M1 46h32q12 0 18 24 4 14 12 14t14-14q6-24 18-24h24v55q0 18-18 18H19Q1 119 1 101z','#c9945a')+p0('M1 46h32q6 0 10 6l-4 5q-4-3-8-3H1zM119 46H95q-6 0-10 6l4 5q4-3 8-3h22z','#8bc34a')+lin('M63 40v30m-8-9l8 9 8-9','#ef5350',4),
    vale: ceu()+p0('M1 30L56 92 1 100z','#8fbf7f')+p0('M119 30L64 92l55 8z','#7aad6b')+p0('M1 88q60 6 118 0v13q0 18-18 18H19Q1 119 1 101z','#aedb8c')+p0('M54 82h12q6 18 16 37H38q10-19 16-37z','#4fc3f7')+solzinho(60,26,10),
    serra: ceu()+p0('M1 84L20 44l16 24 20-40 22 36 18-26 23 46v17H1z','#7aad6b')+p0('M1 92L28 62l22 26 24-30 24 30 21-18v31q0 18-18 18H19Q1 119 1 101z','#94c983'),
    cachoeira: ceu()+p0('M1 34h42v85H19Q1 119 1 101zM119 34H77v85h24q18 0 18-18z','#8d9aa3')+p0('M1 34h42v8H1zM77 34h42v8H77z','#8bc34a')+r0(43,38,34,62,'#81d4fa')+lin('M50 42v52M60 40v56M70 42v52','#e1f5fe',4)+e0(60,102,38,12,'#4fc3f7')+c0(42,98,6,'#fff')+c0(60,102,7,'#fff')+c0(78,98,6,'#fff'),
    lago: ceu()+morros()+solo('#aedb8c',70)+ellipse(60,94,48,16,'#4fc3f7')+onda(34,92,2)+onda(50,102,1)+pinheiro(14,78,.7),
    rio_seco: ceu('#fde9c4')+c0(98,22,11,'#ffb300')+solo('#e3b778',46)+p0('M46 46h16q-4 14 10 24 20 14 24 49H26q10-28 2-44-6-14 18-29z','#c58f56')+lin('M52 52l4 8-6 8 8 8-8 10M56 60l8 4M58 76l12 6-4 12 12 8M50 86l-6 10 8 14M66 94l-12 6','#8d5f36',2.6)+[[16,62],[104,72]].map(([x,y])=>tubo(`M${x} ${y+16}V${y-8}M${x} ${y+4}h-7v-8M${x} ${y+8}h7v-9`,'#5f9f4a',5)).join(''),
    mar_plastico: ceu()+mar(40,'#4fc3f7')+em(8,42,.62,F.tartaruga)+em(70,34,.36,F.plastico)+em(74,72,.36,F.plastico)+onda(16,56,2),
    poste_luz: r0(1,1,118,118,'#3f51b5',18)+c0(96,22,8,'#fff3c4')+solo('#78909c',100)+p0('M50 34L22 102h56z','#ffe082')+tubo('M84 104V26q0-10-10-10H56','#455a64',6)+path('M36 24q2-12 16-12t16 12z','#607d8b')+c0(52,27,7,'#fff59d')+r0(76,100,16,6,'#37474f',2),
    nasce_rio: ceu('#aedb8c')+p0('M1 70V44L30 14l24 30 18-16 30 34 17 8z','#94a89a')+p0('M30 14l11 14-10 6-10-8z','#fff')+p0('M1 62q60-18 118 4v4H1z','#aedb8c')+e0(58,62,15,6,'#78909c')+p0('M50 62h16q4 14 18 20 22 10 14 37H54q10-20-2-32-10-10-2-25z','#4fc3f7')+arv(18,66,.8)+arv(100,52,.7)+lin('M60 72q4 8 12 12M72 96q4 8 0 14','#e1f5fe',3),
    foz: ceu('#aedb8c')+mar(74,'#29a3dd')+p0('M44 1h18q-14 26 2 42 18 14 10 36H36q8-18-4-34Q18 26 44 1z','#4fc3f7')+arv(16,30,.8)+arv(98,28,.8)+arv(94,58,.7)+onda(20,96,3),
    afluente: ceu('#aedb8c')+p0('M50 1h22q-10 30 0 60t-6 58H40q10-34 2-60T50 1z','#4fc3f7')+p0('M119 24q-30 4-48 30l-4 18q24-32 52-34z','#81d4fa')+arv(20,40,.9)+arv(100,84,.9)+arv(18,90,.8),
    bacia: ceu('#aedb8c')+lin('M60 4v110M60 40L22 14M60 66l40-34M60 88L18 58M60 94l42-20','#29a3dd',7)+p0('M50 104h20v15H50z','#29a3dd')+`<path d="M60 3Q6 6 8 60t50 56q54-4 54-56T60 3z" fill="none" stroke="#5d8a3a" stroke-width="3.4" stroke-dasharray="7 6"/>`,
    amazonia: ceu('#d8f3dc')+[[14,38,1.1,'#3f9d56'],[42,30,1.25,'#56b56c'],[74,30,1.2,'#3f9d56'],[104,38,1.1,'#56b56c'],[26,58,1.1,'#6cc784'],[92,58,1.1,'#6cc784']].map(a=>arv(...a)).join('')+p0('M1 84q30-10 60 0t58-2v19q0 18-18 18H19Q1 119 1 101z','#4aa3b8')+em(54,60,.3,F.arara)+onda(14,102,2)+onda(70,106,2),
    mata_atlantica: ceu()+p0('M1 70L34 26l26 32 26-34 33 46v20H1z','#5fae6e')+[[14,72,.9,'#3f9d56'],[38,68,1,'#56b56c'],[62,74,.9,'#3f9d56'],[86,68,1,'#56b56c'],[108,74,.8,'#3f9d56']].map(a=>arv(...a)).join('')+solo('#8ecb7a',92)+em(76,84,.26,F.macaco),
    cerrado: ceu('#fff3d9')+solo('#e3c56a',78)+tubo('M34 92q-8-14 4-24t2-26M38 66l14-10','#7a4a28',5)+circle(38,34,13,'#8bb04a')+circle(56,50,9,'#8bb04a')+tubo('M86 94q8-14-4-26l6-16M82 70l-12-8','#7a4a28',5)+circle(90,44,12,'#8bb04a')+circle(68,58,8,'#8bb04a')+lin('M10 90l3-8 3 8M56 98l3-8 3 8M104 92l3-8 3 8','#a9843a',3),
    caatinga: ceu('#ffe7c2')+solzinho(98,22,11)+solo('#d9a066',82)+tubo('M40 98V38M40 74H24V56M40 62h16V46','#4c9a52',10)+lin('M36 50v4M44 70v4M36 84v4','#fff',2)+tubo('M88 98V66l-12-14M88 72l14-14M88 66V46','#8d6e63',4)+lin('M8 104l12 4 10-4M60 108l14-4 10 6','#a9764d',2.4),
    pantanal: ceu()+solo('#8ecb7a',56)+[[24,78,22,9],[84,72,26,9],[58,100,34,11]].map(([x,y,a,b])=>ellipse(x,y,a,b,'#4fc3f7')).join('')+arv(14,46,.8)+arv(104,44,.8)+tubo('M60 84V66','#e57373',2.4)+ellipse(60,58,12,8,'#ffffff')+tubo('M70 56q8-4 6-16','#fff',4)+c0(76,38,4,'#33343c')+lin('M79 38l12 6','#33343c',4)+em(76,82,.24,F['jacaré']),
    pampa: ceu()+p0('M1 74q30-20 60-6t58-8v41q0 18-18 18H19Q1 119 1 101z','#b9dc7a')+p0('M1 90q50-14 118 0v11q0 18-18 18H19Q1 119 1 101z','#a3cf63')+em(18,54,.36,F.cavalo)+em(62,62,.36,F.vaca)+lin('M12 100l3-7 3 7M96 98l3-7 3 7','#7ba83c',3),
    araucaria: ceu()+solo('#8ecb7a',92)+[[36,1],[88,.8]].map(([x,s])=>`<g transform="translate(${x} 96) scale(${s})">${tubo('M0 0V-66','#8d6e63',6)+path('M-34 -72q34 26 68 0-8-10-34-8t-34 8z','#3f8f56')+path('M-24 -58q24 18 48 0-24-8-48 0z','#4fa368')}</g>`).join(''),
    mangue: ceu()+mar(80,'#7fb8a8')+[34,84].map(x=>tubo(`M${x} 52L${x-16} 92M${x} 52l16 40M${x} 52v40M${x} 52V36`,'#8d6e63',4)+circle(x,28,19,'#56b56c')).join('')+ellipse(60,102,11,7,'#ef6c57')+lin('M50 98l-7-7M70 98l7-7M50 106l-6 4M70 106l6 4','#d8492f',3)+c0(56,97,2,'#33343c')+c0(64,97,2,'#33343c'),
    ilha_mapa: ceu('#4fc3f7')+path('M30 40q24-22 52-8 28 14 14 40-18 26-46 16-34-10-20-48z','#ffe082')+p0('M40 46q18-14 38-4 18 10 8 26-12 16-32 10-22-8-14-32z','#8bc34a')+onda(8,20,1)+onda(84,104,1),
    baia: ceu('#aedb8c')+p0('M119 30Q70 30 50 50t10 40 59 8v3q0 18-18 18H40Q8 90 22 52T80 1h21q18 0 18 18z','#ffe082')+p0('M119 40Q78 38 60 54t10 30 49 4z','#29a3dd')+p0('M84 1h17q18 0 18 18v24L96 40z','#29a3dd',0)+em(76,48,.28,F.barco),
    restinga: ceu()+mar(50)+p0('M1 101q30-40 118-34v34q0 18-18 18H19Q1 119 1 101z','#ffe6a8')+[[24,94],[44,86],[66,96],[88,84],[104,98]].map(([x,y])=>circle(x,y,9,'#7cb85c')+c0(x+3,y-3,2.4,'#f06292')).join(''),
    deserto: ceu('#ffe7c2')+solzinho(96,22,11)+p0('M1 82q34-24 62-6t56-10v35q0 18-18 18H19Q1 119 1 101z','#f0c96b')
  });
  A({
    antes_lugar: F.natural,
    lugar_vila: ceu()+morros()+solo('#aedb8c',74)+casinha(28,78,.8)+casinha(62,84,.9,'#fff3d9','#d8694a')+casinha(98,78,.8,'#b3e5fc','#5c6bc0'),
    lugar_cidade: F.urbana,
    desmatamento: ceu('#fbe9c7')+solo('#c9945a',62)+[[18,80],[46,92],[74,80],[102,94]].map(([x,y])=>rect(x-8,y-8,16,14,'#a1663a',2)+ellipse(x,y-8,8,4,'#e8bd85')).join('')+arv(104,46,.7),
    mineracao: ceu('#fbe9c7')+solo('#c9945a',50)+ellipse(60,80,50,24,'#a9764d')+ellipse(60,84,36,16,'#8d5a34')+ellipse(60,88,20,9,'#6d4425')+em(66,28,.36,F.carro),
    lixao: ceu('#d7ccc8')+p0('M1 101q20-56 58-58t60 58q0 18-18 18H19Q1 119 1 101z','#8d8272')+em(20,64,.24,F.pet_reciclada?F.garrafa_vaso:F.lata)+em(46,48,.24,F.caixa)+em(74,60,.24,F.lata)+em(40,82,.26,F.papel)+em(68,86,.24,F.pote_plastico)+lin('M30 34q4-6 8 0q4-6 8 0M74 26q4-6 8 0q4-6 8 0','#33343c',3)
  });

  /* ================= Transportes ================= */
  const roda = (x,y,r=11) => circle(x,y,r,'#37474f')+c0(x,y,r*.42,'#cfd8dc');
  A({
    metro: r0(1,1,118,118,'#546e7a',18)+rect(20,18,80,78,'#eceff1',14)+rect(28,26,64,30,'#4fc3f7',5)+r0(20,64,80,8,'#ef5350')+c0(34,82,5,'#ffe082')+c0(86,82,5,'#ffe082')+lin('M30 98l-12 18M90 98l12 18M36 106h48','#cfd8dc',4),
    moto: roda(26,86,18)+roda(94,86,18)+path('M34 78l14-26h24l12 20-10 10H46z','#ef5350')+rect(44,42,32,9,'#37474f',4)+tubo('M80 74L74 34h12','#78909c',5)+circle(84,46,6,'#ffe082')+rect(50,72,20,14,'#90a4ae',3),
    caminhao: rect(4,28,68,56,'#ffb74d',3)+path('M74 46h22l16 20v18H74z','#42a5f5')+path('M80 52h13l10 14H80z','#b3e5fc')+rect(2,82,112,7,'#546e7a',2)+roda(24,94)+roda(50,94)+roda(94,94),
    balsa: ceu()+mar(74)+path('M6 74h108l-10 20H16z','#90a4ae')+em(18,40,.36,F.carro)+em(58,40,.36,F.carro)+lin('M10 74V60M110 74V60','#ef5350',4),
    jangada: ceu()+mar(80)+path('M56 14q44 24 40 62H56z','#ffffff')+tubo('M54 84V12','#8d6e63',4)+rect(14,78,92,9,'#c99a6a',4)+lin('M14 82h92','#a1663a',2.4),
    carro_boi: em(-4,22,.68,F.carroca)+em(70,34,.44,F.vaca),
    bonde: lin('M4 14h112','#546e7a',3)+tubo('M60 28V16','#546e7a',3)+rect(14,28,92,62,'#ffca28',6)+rect(10,24,100,9,'#c0392b',3)+janelas([22,42,62,82],[42],15,20)+r0(14,68,92,7,'#c0392b')+roda(34,96,10)+roda(86,96,10)+lin('M4 108h112','#78909c',4),
    patinete: tubo('M34 92L28 20M16 20h24','#42a5f5',6)+rect(28,82,66,8,'#33434f',4)+roda(30,98,10)+roda(92,98,10),
    navio_carga: ceu()+mar(84)+[[24,'#ef5350'],[42,'#42a5f5'],[60,'#ffca28'],[78,'#66bb6a']].map(([x,c],i)=>rect(x,48,17,12,c,1)+(i<3?rect(x+8,36,17,12,['#66bb6a','#ab47bc','#ef5350'][i],1):'')).join('')+rect(96,30,14,30,'#fff',1)+path('M6 60h110l-12 34H18z','#c0392b'),
    trem_carga: [0,1,2].map(i=>rect(4+i*28,52,25,28,['#ef5350','#8d6e63','#ffb74d'][i],2)+roda(12+i*28,88,6)+roda(22+i*28,88,6)).join('')+path('M88 40h16l12 22v18H88z','#42a5f5')+rect(93,46,10,12,'#b3e5fc',1)+roda(96,88,6)+roda(108,88,6)+lin('M2 98h116','#78909c',4),
    onibus_escolar: rect(6,34,100,54,'#ffca28',8)+janelas([14,34,54],[44],15,16)+rect(76,42,14,40,'#b3e5fc',2)+r0(6,68,68,6,'#33434f')+path('M104 58h8q4 4 4 12v18h-12z','#ffca28')+roda(30,92)+roda(88,92),
    trilho: ceu()+solo('#c9b27a',50)+p0('M50 50h20l34 69H16z','#a1887f')+lin('M47 60h26M43 72h34M38 86h44M32 102h56','#6d4c41',6)+lin('M54 50L30 118M66 50l24 68','#90a4ae',5),
    rio_via: ceu('#aedb8c')+p0('M50 1h30q-24 30 0 60t0 58H34q-14-30 6-58T50 1z','#4fc3f7')+em(40,46,.32,F.canoa)+arv(16,40,.9)+arv(102,60,.9),
    ceu_via: ceu('#90d5ff')+em(4,14,.42,F.nuvem)+em(66,60,.42,F.nuvem)+lin('M20 100L92 40','#fff',4),
    mar_via: F.oceano, rua_via: F.estrada
  });

  /* ================= Trânsito ================= */
  const sem = a => rect(38,6,44,92,'#37474f',12)+rect(55,98,10,18,'#78909c',2)+[['#ef5350',24],['#ffca28',52],['#66bb6a',80]].map(([c,y],i)=>i===a?`<circle cx="60" cy="${y}" r="17" fill="${c}" opacity=".3" stroke="none"/>`+circle(60,y,12,c)+brilho(56,y-4,2.6,5,40):c0(60,y,12,'#56666f')).join('');
  const bonecoPed = (c,anda) => c0(60,anda?66:22,5,c)+(anda?lin('M60 72v14l-7 12M60 86l7 12M60 76l-8 6M60 76l8 6',c,4.4):lin('M60 28v14l-4 12M60 42l4 12M60 30l-7 10M60 30l7 10',c,4.4));
  const pl = {regul:c=>tubo('M60 78v38','#90a4ae',6)+circle(60,44,38,'#e53935')+c0(60,44,30,'#fff')+c, adv:c=>tubo('M60 84v32','#90a4ae',6)+`<g transform="rotate(45 60 44)">${rect(30,14,60,60,'#ffca28',5)}</g>`+c, ind:(c,cor='#1e66c0')=>tubo('M60 80v36','#90a4ae',6)+rect(24,8,72,74,cor,7)+c};
  const pessoinha = (x,y,s,c='#263238') => `<g transform="translate(${x} ${y}) scale(${s})">${c0(0,-18,5.5,c)+lin('M0 -11v14l-8 14M0 3l9 13M0 -7l-9 8M0 -7l9 7',c,5)}</g>`;
  A({
    semaforo: sem(1), sem_vermelho: sem(0), sem_amarelo: sem(1), sem_verde: sem(2),
    ped_vermelho: rect(36,4,48,104,'#37474f',10)+r0(43,10,34,44,'#1f2a30',4)+r0(43,58,34,44,'#1f2a30',4)+bonecoPed('#ff5a52',false)+c0(60,66,5,'#4b5a62')+lin('M60 72v14l-7 12M60 86l7 12','#4b5a62',4),
    ped_verde: rect(36,4,48,104,'#37474f',10)+r0(43,10,34,44,'#1f2a30',4)+r0(43,58,34,44,'#1f2a30',4)+bonecoPed('#5fe07a',true)+c0(60,22,5,'#4b5a62')+lin('M60 28v14l-4 10M60 42l4 10','#4b5a62',4),
    placa_pare: tubo('M60 80v36','#90a4ae',6)+path('M44 6h32l22 22v32L76 82H44L22 60V28z','#e53935')+txt(60,53,24,'PARE','#fff'),
    placa_preferencia: tubo('M60 70v46','#90a4ae',6)+path('M14 12h92L60 88z','#e53935')+p0('M30 21h60L60 71z','#fff'),
    placa_virar: pl.regul(lin('M66 62V44q0-8-8-8H46','#263238',6)+path('M48 26L34 36l14 10z','#263238')+lin('M34 20l52 50','#e53935',7)),
    placa_estacionar: pl.regul(txt(60,57,38,'E','#263238')+lin('M34 20l52 50','#e53935',7)),
    placa_velocidade: pl.regul(txt(60,56,32,'40','#263238')),
    placa_buzina: pl.regul(em(36,20,.42,F.buzina)+lin('M34 20l52 50','#e53935',7)),
    placa_escola: pl.adv(pessoinha(50,50,1)+pessoinha(70,52,.85)),
    placa_pedestre: pl.adv(pessoinha(60,46,1.2)+lin('M42 70h8M56 70h8M70 70h8','#263238',5)),
    placa_lombada: pl.adv(p0('M36 56q24-26 48 0z','#263238')),
    placa_curva: pl.adv(lin('M50 66V46q0-8 9-10l12-4','#263238',7)+p0('M66 20l16 10-14 12z','#263238')),
    placa_escorregadia: pl.adv(em(42,24,.32,F.carro)+lin('M46 66q4-6 8 0t8 0M62 66q4-6 8 0t6 0','#263238',3.4)),
    placa_hospital: pl.ind(cruz('#e53935',60,44,16)), placa_bici: pl.ind(r0(32,20,56,48,'#fff',4)+em(34,18,.44,F.bicicleta)),
    placa_aeroporto: pl.ind(r0(32,20,56,48,'#fff',4)+em(36,20,.4,F['avião'])),
    placa_seta: tubo('M60 60v56','#90a4ae',6)+path('M8 18h80l22 22-22 22H8z','#2e7d4f')+lin('M20 34h48M20 46h34','#fff',5),
    faixa_pedestre: ceu('#78909c')+r0(1,40,118,8,'#cfd8dc')+[0,1,2,3,4].map(i=>r0(10+i*21,54,13,50,'#fff',1)).join('')+p0('M1 40V19Q1 1 19 1h82q18 0 18 18v21z','#c5e8b7')+arv(22,18,.6)+arv(98,18,.6),
    ciclovia: ceu()+arv(20,40,.8)+arv(100,40,.8)+p0('M1 66h118v35q0 18-18 18H19Q1 119 1 101z','#d8694a')+lin('M8 92h14M36 92h14M64 92h14M92 92h14','#ffe082',4)+em(34,34,.5,F.bicicleta),
    cinto: rect(34,8,52,96,'#546e7a',12)+rect(40,4,40,24,'#78909c',8)+gente('Papai',{x:60,y:42,s:1,semPernas:1})+tubo('M48 62L76 92','#263238',5)+rect(24,92,72,18,'#546e7a',8),
    cadeirinha: path('M28 30q0-22 32-22t32 22v56q0 20-20 20H48q-20 0-20-20z','#5c6bc0')+em(28,26,.54,F['bebê'])+tubo('M46 60l12 24M74 60L62 84','#ffca28',4)+rect(52,82,16,10,'#ef5350',3),
    capacete_bici: path('M12 78q0-54 50-54 44 0 46 54z','#ef5350')+lin('M36 72q2-30 24-44M60 74q0-28 6-46M84 74q-2-28-14-42','#b71c1c',5)+tubo('M30 80q14 26 30 30M84 80q-8 24-22 30','#33434f',4)+r0(10,74,100,9,'#ffca28',4),
    atravessar_faixa: null, 
    bola_rua: ceu()+r0(1,44,118,8,'#cfd8dc')+p0('M1 52h118v49q0 18-18 18H19Q1 119 1 101z','#78909c')+lin('M8 86h16M40 86h16M96 86h16','#fff',4)+em(82,24,.3,F.carro)+em(58,76,.24,F.bola)+gente('Léo',{x:30,y:40,s:.8,boca:'rindo',b2:[[20,30],[30,38]],p2:[[16,56],[26,66]]})+nao(98,96),
    celular_rua: ceu()+r0(1,44,118,8,'#cfd8dc')+p0('M1 52h118v49q0 18-18 18H19Q1 119 1 101z','#78909c')+gente('Nina',{x:46,y:34,s:.95,boca:'neutro',b2:[[14,36],[20,26]]})+em(56,46,.18,F.celular)+em(80,26,.32,F.carro)+nao(98,96),
    sem_cinto: rect(34,8,52,96,'#546e7a',12)+rect(40,4,40,24,'#78909c',8)+gente('Tio',{x:60,y:42,s:1,semPernas:1})+rect(24,92,72,18,'#546e7a',8)+nao(98,96),
    bici_sem_capacete: fundo()+em(24,46,.6,F.bicicleta)+gente('Davi',{x:58,y:20,s:.76,b2:[[16,30],[24,34]],p1:[[-2,58],[2,74]],p2:[[8,56],[4,70]]})+nao(98,96),
    bici_capacete: fundo()+em(24,46,.6,F.bicicleta)+gente('Bia',{x:58,y:24,s:.76,b2:[[16,30],[24,34]],p1:[[-2,58],[2,74]],p2:[[8,56],[4,70]],depois:path('M-18 -4Q-18 -22 0 -22T18 -4z','#42a5f5')+lin('M-8 -8v-10M4 -8v-12','#1e66c0',3)}),
    andar_calcada: ceu()+predio(6,10,26,44,'#ffcc80',2)+r0(1,54,118,36,'#e0e6ea')+p0('M1 90h118v11q0 18-18 18H19Q1 119 1 101z','#78909c')+gente('Mamãe',{x:52,y:22,s:.88,b2:[[18,34],[24,44]]})+gente('Léo',{x:84,y:44,s:.64,b1:[[-14,26],[-18,20]]}),
    dirigir_bebido: null, rua_parada: null
  });
  for (const k of ['atravessar_faixa','dirigir_bebido','rua_parada']) delete F[k];
  A({
    atravessar_faixa: ceu('#78909c')+p0('M1 26V19Q1 1 19 1h82q18 0 18 18v7z','#cfd8dc')+[0,1,2,3,4].map(i=>r0(8+i*22,40,13,62,'#fff',1)).join('')+gente('Vovó',{x:46,y:30,s:.92,b2:[[18,34],[24,44]]})+gente('Ana',{x:80,y:52,s:.7,b1:[[-14,24],[-18,18]]}),
    atravessar_fora: ceu('#78909c')+p0('M1 26V19Q1 1 19 1h82q18 0 18 18v7z','#cfd8dc')+lin('M8 72h16M40 72h16M96 72h16','#fff',4)+gente('Caio',{x:44,y:34,s:.9,p1:[[-16,58],[-28,64]],p2:[[14,56],[14,74]]})+em(74,30,.36,F.carro)+nao(98,98),
    janela_onibus: em(0,14,1,F['ônibus'])+nao(98,98)
  });

  /* ================= Economia, energia e tecnologia ================= */
  A({
    boi: F.vaca, porco: ellipse(58,70,42,28,'#f8a5b8')+tubo('M34 92v14M50 94v14M70 94v14M84 90v14','#f8a5b8',9)+circle(92,58,20,'#f8a5b8')+path('M80 42l2-16 14 10zM98 38l12-8 0 16z','#ef8aa2')+ellipse(104,64,9,8,'#ef8aa2')+c0(101,63,2,'#a84a62')+c0(107,63,2,'#a84a62')+olho(92,54,3)+lin('M16 64q-12-4-8 8t8-4','#ef8aa2',4),
    cabra: ellipse(54,66,36,21,'#efe0cc')+tubo('M32 80v26M44 84v22M66 84v22M78 78v28','#d9c3a5',6)+path('M78 60L88 30l16 6 6 14-14 8-8 18z','#efe0cc')+tubo('M88 32Q80 14 70 16M96 32Q92 12 80 8','#a1887f',4)+olho(98,42,2.6)+path('M98 58l4 14 4-14z','#d9c3a5'),
    trator: path('M44 32h30l6 32H44z','#b3e5fc')+rect(40,24,40,8,'#43a047',3)+path('M30 62h74q8 0 8 8v14H30z','#66bb6a')+tubo('M96 62V40','#78909c',5)+roda(38,84,25)+roda(96,94,15),
    colheitadeira: rect(30,34,56,44,'#ffca28',5)+rect(62,20,26,26,'#b3e5fc',3)+path('M88 72h20l8 28H90z','#ef5350')+lin('M94 78l-6 20M102 78l0 22M110 78l6 22','#8a2a20',3)+tubo('M34 34L10 16','#f2b01e',7)+roda(44,90,17)+roda(80,96,12),
    drone: rect(44,48,32,22,'#546e7a',8)+tubo('M46 52L22 38M74 52l24-14M46 66L22 78M74 66l24 12','#78909c',5)+[[20,34],[100,34],[20,78],[100,78]].map(([x,y])=>e0(x,y,18,4,'rgba(100,181,246,.65)')+c0(x,y,4,'#33434f')).join('')+c0(60,68,6,'#ef5350')+lin('M50 84l-4 14M60 86v14M70 84l4 14','#4fc3f7',3),
    irrigacao: fundo('#e3f4ff','#a9764d',78)+tubo('M10 34h100','#90a4ae',6)+[24,48,72,96].map(x=>lin(`M${x} 38v6M${x-7} 50l-3 8M${x} 52v8M${x+7} 50l3 8`,'#4fc3f7',3.4)+em(x-13,72,.22,F.broto)).join('')+roda(14,60,8)+roda(106,60,8)+lin('M14 36v16M106 36v16','#90a4ae',4),
    soja: tubo('M60 112V20','#7cb85c',6)+[[36,34,-30],[84,34,30],[34,66,-20],[86,66,20]].map(([x,y,g])=>ellipse(x,y,20,10,'#81c784',g)).join('')+[[48,54,20],[72,84,-20],[46,92,20]].map(([x,y,g])=>ellipse(x,y,7,16,'#d9c05a',g)+c0(x,y-6,3,'#f5e9a8')+c0(x,y+4,3,'#f5e9a8')).join(''),
    cacau: ellipse(60,62,30,46,'#e8823a',18)+lin('M46 24q-14 36 4 78M62 16q-6 44 10 92M78 26q12 34 0 70','#b8561f',4)+tubo('M66 18l6-14','#7a4a28',6)+brilho(46,46,4,12,18),
    acai: ellipse(60,82,48,26,'#8d6e63')+e0(60,70,42,14,'#4a235a')+[[46,68],[58,64],[70,68],[60,74]].map(([x,y])=>c0(x,y,5,'#6c3483')).join('')+em(70,8,.4,F.folha),
    seringueira: tubo('M60 116V40','#a1887f',22)+circle(36,30,22,'#66bb6a')+circle(84,30,22,'#66bb6a')+circle(60,20,20,'#7ccf80')+lin('M52 62l16 8M52 72l16 8M52 82l16 8','#fff',4)+path('M62 92h20l-4 16H66z','#90a4ae')+e0(72,93,9,3,'#fff'),
    castanha: ellipse(60,62,44,42,'#7a4a28')+c0(60,62,30,'#5d3a1c')+[[48,54,-30],[72,54,30],[60,76,0]].map(([x,y,g])=>ellipse(x,y,9,15,'#d9a066',g)).join(''),
    salina: ceu()+mar(60,'#7fc7e8')+[[28,96],[62,92],[94,98]].map(([x,y])=>path(`M${x-22} ${y+8}L${x} ${y-26}l22 34z`,'#ffffff')).join('')+solzinho(98,22,10),
    petroleo: ceu()+mar(86)+rect(18,56,84,12,'#ffb300',2)+tubo('M28 68v34M92 68v34M60 68v34','#90a4ae',5)+lin('M44 56L58 12l14 44M50 40h16M54 26h8','#546e7a',4)+rect(78,38,18,18,'#eceff1',2)+chama(20,14,.8)+tubo('M34 56V46','#90a4ae',4),
    carvao: [[34,80,24],[80,82,26],[58,54,24]].map(([x,y,r])=>path(`M${x-r} ${y}l${r*.5} ${-r*.8} ${r*.9} ${-r*.1} ${r*.6} ${r*.8} ${-r*.4} ${r*.7} ${-r*1.1} ${r*.1}z`,'#3b444b')).join('')+p0('M50 46l8-6 8 4-8 5zM28 72l7-6 8 4-8 5z','#78868f'),
    eolica: ceu()+solo('#aedb8c',94)+[[40,40,1],[88,54,.7]].map(([x,y,s])=>`<g transform="translate(${x} ${y}) scale(${s})">${tubo(`M0 4V${58/s*.9}`,'#eceff1',5)+[90,210,330].map(a=>`<g transform="rotate(${a})">${path('M0 -3q16-6 36 2l-36 4z','#ffffff')}</g>`).join('')+c0(0,0,4.5,'#90a4ae')}</g>`).join(''),
    solar: ceu()+solzinho(26,24,13)+solo('#aedb8c',94)+path('M30 88L46 42h64L98 88z','#2f5fc4')+lin('M35 73h67M40 58h66M52 88l14-46M75 88l13-46','#bcd3ff',3)+tubo('M66 88v18','#90a4ae',5),
    hidreletrica: F.represa, torre_energia: ceu()+solo('#aedb8c',98)+lin('M40 106L56 18h8l16 88M46 74h28M50 50h20M44 90l30-16M50 74l22-24M30 34h60M36 48h48M30 34l8 14M90 34l-8 14','#607d8b',4)+lin('M2 40q14 8 28-4M90 36q14 10 28 2','#33434f',2.4),
    caixas: rect(8,58,48,48,'#d9a066',3)+rect(60,58,48,48,'#d9a066',3)+rect(34,10,48,46,'#e0b07a',3)+[[8,58],[60,58],[34,10]].map(([x,y])=>r0(x+18,y+2,12,44,'#f7e0bd')).join(''),
    tecido: rect(16,20,88,80,'#64b5f6',6)+lin('M16 40h88M16 60h88M16 80h88','#1e66c0',3)+path('M16 88q44 24 88 0v14q-44 22-88 0z','#90caf9'),
    toras_corte: F.toras, moveis: em(0,20,.72,F.cadeira)+em(46,30,.62,F.mesa),
    chocolate: rect(20,14,80,92,'#6d4425',5)+[0,1,2].map(i=>[0,1,2].map(j=>rect(27+i*23,22+j*20,19,16,'#8a5630',2)).join('')).join('')+path('M16 74h88v36H16z','#ef5350')+lin('M24 92h72','#fff',4),
    suco: path('M34 30h52l-6 74q0 6-6 6H46q-6 0-6-6z','#e3f6ff')+p0('M38 48h44l-5 54q0 4-4 4H47q-4 0-4-4z','#ffa726')+tubo('M62 52L76 8','#ef5350',4)+circle(88,34,14,'#ffa726')+lin('M88 22v24M77 34h22','#fff3d0',2.4),
    sorvete: path('M36 60h48L60 114z','#e0a050')+lin('M44 66l24 26M76 66L52 92','#a9702c',2.6)+circle(44,48,17,'#f48fb1')+circle(76,48,17,'#fff3c4')+circle(60,30,18,'#8a5630')+c0(62,12,6,'#ef5350'),
    chocolate_quente: rect(24,44,60,58,'#ef6c57',12)+tubo('M84 56q22-2 20 18-2 16-22 14','#ef6c57',7)+e0(54,48,27,7,'#6d4425')+c0(46,46,5,'#fff')+c0(60,48,5,'#fff')+lin('M42 32q6-8 0-18M58 32q6-8 0-18M72 32q6-8 0-18','#b0bec5',4),
    bota: path('M36 10h36v56l30 14q8 4 8 14v12H36z','#ffca28')+r0(34,100,76,8,'#8d6e63',2)+r0(36,18,36,8,'#f2a51e'),
    imposto: em(10,8,.7,F.documento)+em(56,58,.5,F.dinheiro), nota_fiscal: path('M26 8h68v98l-8-6-9 8-9-8-8 8-9-8-9 8-8-6-8 6z','#fff')+linhas(36,24,48,4,'#90a4ae',11)+lin('M36 74h22M70 74h14','#43a047',5),
    carrinho_compras: tubo('M8 22h14l14 56h58','#78909c',6)+path('M26 34h82l-10 36H36z','#90caf9')+lin('M32 46h72M35 58h66M50 34l4 36M70 34v36M90 34l-4 36','#5c8db5',2.6)+roda(46,94,9)+roda(86,94,9)+em(46,6,.26,F['maçã'])+em(68,4,.28,F['pão']),
    abaixo_assinado: rect(14,10,72,98,'#c99a6a',5)+r0(20,18,60,84,'#fff',2)+rect(38,4,24,12,'#90a4ae',3)+linhas(28,34,44,2,'#90a4ae',10)+lin('M28 64q6-10 10 0t10-2M28 82q8-8 12 2t14-4','#1e66c0',3)+em(66,34,.46,F['lápis'])
  });

  /* ================= Terra, espaço e mapas ================= */
  const planeta = (c,extra='',r=42) => r0(1,1,118,118,'#26325e',18)+c0(16,20,1.8,'#fff')+c0(104,30,1.6,'#fff')+c0(100,102,1.8,'#fff')+c0(18,98,1.4,'#fff')+circle(60,60,r,c)+extra;
  const terra = (x=60,y=60,s=1) => `<g transform="translate(${x-60*s} ${y-60*s}) scale(${s})">${F.mundo||''}</g>`;
  const globoL = extra => circle(60,62,46,'#8fd3f4')+em(24,14,1,'')+p0('M40 30q14-8 24 0 14 4 10 16-8 8-14 16 12 4 8 18-6 14-14 18-8-10-10-22-10-10-8-22-4-14 4-24z','#81c784')+p0('M84 44q12 4 14 14-2 16-12 22-8-8-6-18-4-10 4-18z','#81c784')+extra;
  A({
    planeta_terra: r0(1,1,118,118,'#26325e',18)+c0(14,18,1.8,'#fff')+c0(106,26,1.8,'#fff')+c0(16,104,1.8,'#fff')+terra(60,60,.8),
    sistema_solar: r0(1,1,118,118,'#26325e',18)+[41,58,75,92,107].map(r=>`<path d="M${(-2+Math.sqrt(r*r-Math.min(59,r)**2)).toFixed(1)} ${60-Math.min(59,r)}A${r} ${r} 0 0 1 ${(-2+Math.sqrt(r*r-Math.min(59,r)**2)).toFixed(1)} ${60+Math.min(59,r)}" fill="none" stroke="#5a6aa8" stroke-width="1.6"/>`).join('')+circle(-2,60,26,'#ffca28')+c0(36.5,46,3.6,'#b0a090')+c0(53,78,5.4,'#e8b86a')+c0(71.3,44,6,'#4fc3f7')+c0(87.8,80,4.6,'#e5603d')+circle(105,60,9,'#d9a27a'),
    mercurio: planeta('#b3a79b',c0(48,48,7,'#978a7d')+c0(74,66,9,'#978a7d')+c0(56,78,5,'#978a7d'),28), venus: planeta('#eec27a',lin('M28 50q30-12 64 2M26 68q34 12 66 0','#d79a4a',5),36),
    marte: planeta('#e0633f',c0(44,50,7,'#b9472a')+c0(72,72,9,'#b9472a')+p0('M46 28q14-6 28 0-14 6-28 0z','#fff'),32),
    jupiter: planeta('#e0b48a',p0('M13 46q46-8 94 0v7q-48-7-94 0zM14 72q46 8 92 0l-3 8q-42 7-86 0z','#b9774d')+e0(76,64,11,6,'#c0503a'),48),
    saturno: planeta('#ecd08a',`<ellipse cx="60" cy="60" rx="55" ry="14" fill="none" stroke="#c9a45a" stroke-width="8" transform="rotate(-16 60 60)"/>`+p0('M27 52q32-20 66-10-6-26-32-26T27 52z','#ecd08a'),34),
    urano: planeta('#9fe3e6','',36), netuno: planeta('#4a72e0',lin('M30 52q26-8 60 2','#8aa6f5',4)+e0(74,70,8,4,'#2f4fb0'),36),
    rotacao: r0(1,1,118,118,'#26325e',18)+terra(60,64,.62)+`<path d="M60 26a38 38 0 0 1 38 38" fill="none"/>`+tubo('M60 12v102','#ef9a9a',2.6)+lin('M22 96q38 24 76 0m-2 12l2-12-12 2','#ffca28',5),
    translacao: r0(1,1,118,118,'#26325e',18)+`<ellipse cx="60" cy="60" rx="50" ry="32" fill="none" stroke="#ffca28" stroke-width="3.4" stroke-dasharray="7 6"/>`+circle(60,60,16,'#ffca28')+terra(104,46,.24)+terra(16,74,.24)+lin('M70 92l-14 0m8-7l-9 7 9 7','#ffca28',4),
    dia_noite: r0(1,1,118,118,'#26325e',18)+circle(4,60,20,'#ffca28')+terra(74,60,.68)+p0('M74 24a36 36 0 0 1 0 72z','rgba(10,16,48,.72)')+lin('M30 46h10M32 60h8M30 74h10','#ffe082',4),
    globo_equador: globoL(lin('M14 62h92','#e53935',5)), globo_tropicos: globoL(lin('M18 44h84M18 80h84','#1a237e',4)+lin('M14 62h92','#ef9a9a',2.4)), globo_greenwich: globoL(lin('M60 16v92','#e53935',5)),
    globo_norte: globoL('')+p0('M14 62a46 46 0 0 1 92 0z','rgba(229,57,53,.5)'), globo_sul: globoL('')+p0('M14 62a46 46 0 0 0 92 0z','rgba(229,57,53,.5)'),
    globo_polar: globoL(lin('M34 24h52M34 100h52','#1a237e',4)+e0(60,18,18,5,'#fff')+e0(60,106,18,5,'#fff')),
    planisferio: `<g transform="translate(2 28) scale(.181)">${M.mundo}</g>`,
    brasil: `<g transform="translate(6 4) scale(.176)">${M.brasil()}</g>`, brasil_regioes: `<g transform="translate(6 4) scale(.176)">${M.brasil(s=>M.REG[M.EST[s][0]][1])}</g>`,
    america_sul: `<g transform="translate(20 2) scale(.2)">${M.amsul}</g>`,
    mapa_politico: rect(4,4,112,112,'#d3f0ff',6)+`<g transform="translate(12 8) scale(.158)">${M.brasil(s=>['#ffd54f','#f48fb1','#81c784','#64b5f6','#ffa94d','#ba68c8'][(s.charCodeAt(0)*3+s.charCodeAt(1))%6])}</g>`,
    mapa_fisico: rect(4,4,112,112,'#d3f0ff',6)+`<g transform="translate(12 8) scale(.158)"><path d="${M.contorno}" fill="#a5d6a7"/><path d="M300 330q90-90 220-40l-20 130-110 90-90 20-30-90z" fill="#e0a45a"/><path d="M170 60l80-20 40 30-90 40z" fill="#c9803a"/><path d="M40 190L270 150 420 90M330 130l40 160M480 380l-40-90 70-80M260 330l30 120" fill="none" stroke="#1e88e5" stroke-width="14"/></g>`,
    mapa_estradas: rect(4,4,112,112,'#e8f1e4',6)+lin('M4 84q40-30 62-10t50-34M52 4q-8 40 6 66t0 46','#fff',9)+lin('M4 84q40-30 62-10t50-34M52 4q-8 40 6 66t0 46','#ef5350',4)+[[56,72],[100,48],[20,74],[50,18]].map(([x,y])=>circle(x,y,7,'#33434f')).join('')+r0(70,88,20,13,'#1e66c0',3)+r0(16,30,20,13,'#1e66c0',3),
    planta_bairro: rect(4,4,112,112,'#dfe7ec',6)+[[10,10,'#ffcc80'],[46,10,'#a5d6a7'],[82,10,'#90caf9'],[10,46,'#ef9a9a'],[46,46,'#81c784'],[82,46,'#ffcc80'],[10,82,'#ce93d8'],[46,82,'#ffcc80'],[82,82,'#fff59d']].map(([x,y,c])=>rect(x,y,28,28,c,2)).join('')+c0(60,60,7,'#4caf50'),
    maquete: path('M4 78l56-26 56 26-56 28z','#aedb8c')+[[34,66,20,26,'#ffcc80'],[60,52,18,34,'#90caf9'],[78,72,18,20,'#ef9a9a']].map(([x,y,w,h,c])=>path(`M${x} ${y-h+10}l${w/2}-6 ${w/2} 6-${w/2} 6z`,mix(c,'#ffffff',.4))+path(`M${x} ${y-h+10}v${h-8}l${w/2} 6v-${h-8}z`,c)+path(`M${x+w} ${y-h+10}v${h-8}l-${w/2} 6v-${h-8}z`,mix(c,'#3b1f4d',.2))).join('')+arv(52,84,.5),
    gps: rect(26,6,68,108,'#37474f',10)+r0(32,14,56,82,'#e8f1e4',3)+lin('M32 70q26-20 28-34t28-14','#fff',9)+lin('M46 60q14-12 16-24','#1e88e5',6)+path('M62 40q-14-16 0-24 14 8 0 24z','#ef5350')+c0(62,27,3.4,'#fff'),
    satelite: `<g transform="rotate(-30 60 56)">${rect(44,42,32,28,'#cfd8dc',4)+rect(2,46,34,20,'#2f5fc4',1)+rect(84,46,34,20,'#2f5fc4',1)+lin('M36 56h8M76 56h8','#78909c',5)+lin('M13 46v20M24 46v20M95 46v20M106 46v20','#9db8f0',2)}</g>`+lin('M66 82a20 20 0 0 0 20-16M68 96a34 34 0 0 0 34-28','#ffca28',4),
    legenda: rect(10,10,100,100,'#fff',6)+[[28,'maçã'],[58,'árvore'],[88,'casa']].map(([y,k])=>em(18,y-15,.26,F[k])+lin(`M58 ${y}h40`,'#90a4ae',5)).join(''),
    foto_aerea: rect(6,6,108,108,'#aedb8c',4)+r0(52,6,16,108,'#90a4ae')+r0(6,54,108,14,'#90a4ae')+[[16,16],[80,18],[18,80],[82,82]].map(([x,y],i)=>rect(x,y,22,20,['#ef6c57','#ffcc80','#90caf9','#ef6c57'][i],1)+lin(`M${x} ${y+10}h22`,'#fff',2)).join('')+[[44,20],[74,46],[42,78],[108,72]].map(([x,y])=>circle(x,y,7,'#4caf50')).join('')
  });

  /* ================= Visto de cima, de lado ================= */
  A({
    mesa_cima: rect(18,28,84,64,'#c99a6a',6)+lin('M26 44h68M26 60h68M26 76h68','#b5824f',2.4), cadeira_cima: rect(34,34,52,52,'#a1663a',8)+rect(34,26,52,14,'#8a5630',5),
    cama_cima: rect(26,8,68,104,'#c99a6a',6)+r0(32,14,56,92,'#fff',4)+rect(38,18,44,20,'#e3f2fd',7)+rect(32,48,56,58,'#5c9ded',4), casa_cima: rect(18,18,84,84,'#ef6c57',2)+lin('M18 60h84','#fff3d9',4)+lin('M18 32h84M18 46h84M18 74h84M18 88h84','#c94f3c',2.4)+rect(76,28,14,14,'#b0bec5',1),
    carro_cima: rect(38,8,44,104,'#ef5350',16)+rect(43,32,34,16,'#b3e5fc',4)+rect(43,78,34,14,'#b3e5fc',4)+r0(45,50,30,26,'#d84343',4)+c0(46,13,4,'#ffe082')+c0(74,13,4,'#ffe082'), arvore_cima: [0,60,120,180,240,300].map(a=>circle(+(60+26*Math.cos(a*Math.PI/180)).toFixed(1),+(60+26*Math.sin(a*Math.PI/180)).toFixed(1),22,'#66bb6a')).join('')+circle(60,60,22,'#7ccf80'),
    escola_cima: rect(4,4,112,112,'#c5e8b7',6)+rect(14,14,58,40,'#ef6c57',1)+lin('M14 34h58','#fff3d9',3)+rect(14,60,30,44,'#ef6c57',1)+lin('M29 60v44','#fff3d9',3)+rect(54,66,50,36,'#ef8f5a',1)+`<rect x="59" y="71" width="40" height="26" fill="none" stroke="#fff" stroke-width="2.6"/>`+lin('M79 71v26','#fff',2.6)+[[92,22],[92,44]].map(([x,y])=>circle(x,y,9,'#4caf50')).join(''),
    escola_obliqua: rect(4,4,112,112,'#c5e8b7',6)+path('M18 44l44-22 40 18-44 24z','#ef6c57')+path('M18 44l40 20v34L18 76z','#ffe0b2')+path('M102 40L58 64v34l44-24z','#f0c48a')+janelas([26,40],[62],8,10)+rect(74,64,12,22,'#8d6e63',1),
    copo_cima: circle(60,60,36,'#b3e5fc')+c0(60,60,25,'#e3f6ff'), bola_cima: F.bola, panela_cima: circle(56,60,38,'#78909c')+c0(56,60,28,'#b0bec5')+rect(92,54,26,12,'#37474f',5),
    prof_mesa: rect(40,8,40,30,'#a1663a',7)+rect(16,38,88,56,'#c99a6a',6)+em(46,44,.26,F.livro), carteira_cima: rect(42,72,36,28,'#5c9ded',7)+rect(26,34,68,46,'#ffcc80',5),
    armario_cima: rect(12,42,96,36,'#a1887f',3)+lin('M60 42v36','#6d4c41',3)
  });

  /* ================= Povos, costumes e comidas ================= */
  const pess = (l) => l.map(([q,x,y,s,o])=>gente(q,{x,y,s,...o})).join('');
  A({
    indigenas: fundo('#dff3ff','#dcc58c')+em(58,8,.52,F.oca)+pess([['_artesa',34,34,.88],['Nina',72,56,.62]])+em(82,76,.3,F.cesto),
    quilombolas: fundo('#fff3d9','#c5e8b7')+em(62,14,.46,F.casa_barro)+pess([['Tia',26,36,.84],['Papai',58,34,.86]])+em(82,70,.38,F.tambor),
    ribeirinhos: ceu()+em(48,-2,.6,F.palafita.replace(/^<rect[^>]*>/,'').replace(/^<path[^>]*>/,''))+mar(76)+pess([['Tio',30,40,.72,{semPernas:1,b2:[[16,30],[24,24]]}]])+em(4,52,.46,F.canoa),
    caicaras: ceu()+mar(64)+p0('M1 101q20-30 118-20v20q0 18-18 18H19Q1 119 1 101z','#ffe082')+em(60,20,.46,F.barco)+pess([['Papai',34,34,.88]])+em(46,62,.34,F.rede_pesca),
    migrantes: fundo('#e3f4ff','#cfd8dc')+pess([['Papai',28,32,.88],['Mamãe',64,32,.88],['Nina',94,56,.62]])+em(38,74,.3,F.mala)+em(84,82,.24,F.mochila),
    chimarrao: path('M26 46h56q10 30-6 50-22 14-44 0Q16 76 26 46z','#a1663a')+rect(24,40,60,10,'#cfd8dc',4)+e0(54,42,26,6,'#7cb85c')+tubo('M64 40L92 8h14','#b0bec5',5),
    feijoada: ellipse(60,80,50,26,'#37474f')+e0(60,70,42,15,'#4a2c20')+[[44,68],[58,64],[72,70],[60,75]].map(([x,y])=>c0(x,y,5,'#7a4a34')).join('')+tubo('M8 72h-2M112 72h2','#37474f',9)+lin('M42 44q6-8 0-16M60 42q6-8 0-16M78 44q6-8 0-16','#cfd8dc',4),
    tapioca: ellipse(60,72,50,28,'#eceff1')+path('M20 72q40-56 80 0-40 20-80 0z','#fffdf5')+p0('M30 68q30-32 60 0-30 10-60 0z','#ffe9b8')+lin('M44 58l8 6M62 52l6 8','#d9a066',3),
    cuscuz: ellipse(60,96,50,12,'#e3f2fd')+path('M28 94q0-60 32-60t32 60z','#ffd54f')+[[46,62],[62,50],[74,70],[52,80],[70,86]].map(([x,y])=>c0(x,y,2.6,'#d9a01e')).join('')+em(48,14,.2,F.folha),
    churrasco: tubo('M10 104L108 14','#b0bec5',4)+[[36,80],[58,60],[80,40]].map(([x,y])=>`<g transform="rotate(-42 ${x} ${y})">${rect(x-13,y-12,26,24,'#a8452c',7)+lin(`M${x-7} ${y-6}v12M${x+3} ${y-6}v12`,'#7a2c1a',3)}</g>`).join(''),
    peixe_folha: ellipse(60,74,52,24,'#66bb6a')+em(18,26,.7,F.peixe_salgado?F.peixe:F.peixe),
    frevo: fundo('#ffe3f0','#f8bbd0')+gente('Caio',{x:58,y:44,s:.9,boca:'rindo',b1:[[-20,14],[-24,2]],b2:[[18,12],[24,-6]],p1:[[-18,52],[-24,66]],p2:[[16,52],[24,64]]})+path('M52 34Q56 6 84 6t32 28z','#ffca28')+p0('M52 34Q56 6 84 6 70 14 68 34zM100 34q0-20-16-28 32 0 32 28z','#ef5350')+tubo('M84 34v10','#8d6e63',3),
    cirio: rect(20,40,80,64,'#ffe082',4)+path('M12 44l48-32 48 32z','#64b5f6')+c0(60,34,6,'#fff')+path('M48 104V72q12-16 24 0v32z','#fff')+em(48,62,.2,F.vela)+['#ef5350','#42a5f5','#66bb6a'].map((c,i)=>lin(`M${8+i*7} 60q4 22-2 46`,c,5)).join(''),
    vaquejada: null, maracuja: null, danca_gaucha: fundo('#e3f4ff','#c5e8b7')+pess([['Tio',38,30,.95,{boca:'rindo',b2:[[18,22],[26,14]]}],['Mamãe',84,30,.95,{boca:'rindo',b1:[[-18,22],[-24,14]]}]])+path('M62 74h44l10 32H54z','#f06292')+lin('M57 98h56','#fff',3),
    libras: em(-6,0,1,path('M20 60l14-8 20 6V22q0-6 6-6t6 6v24l2-28q1-6 7-5t5 7l-2 28 8-22q3-5 8-3t3 8l-9 40q-4 30-34 30-18 0-28-20z','#c68c5e'))+lin('M96 20q8 4 8 12M100 8q16 6 16 24','#42a5f5',4)
  });
  for (const k of ['vaquejada','maracuja']) delete F[k];
  F.peixe_folha = ellipse(60,74,54,26,'#66bb6a')+lin('M10 74h100','#3f8f56',3)+em(22,32,.66,F.peixe);
  F.gado = fundo()+em(4,30,.5,F.vaca)+em(58,34,.46,F.vaca)+em(34,62,.44,F.vaca);
  F.mineracao = F.mineracao.replace(em(66,28,.36,F.carro),em(64,24,.4,F.trator));

  const nomes = `o prédio:predio|a palafita:palafita|a casa de madeira:casa_madeira|a casa de barro:casa_barro|o iglu:iglu|o sobrado:sobrado|o quarto:quarto|a cozinha:cozinha|o banheiro:banheiro|a sala:sala_estar|o quintal:quintal
a escola:escola|o hospital:hospital|o posto de saúde:posto_saude|a farmácia:farmacia|a padaria:padaria|o mercado:mercado|a loja:loja|o banco:banco|a biblioteca:biblioteca|o correio:correio|a delegacia:delegacia|o Corpo de Bombeiros:corpo_bombeiros|o teatro:teatro|o cinema:cinema|a rodoviária:rodoviaria|a estação de trem:estacao|a secretaria:secretaria|o museu:museu|a Câmara Municipal:camara|a prefeitura:prefeitura|o fórum:forum|o aeroporto:aeroporto|o porto:porto|a praça:praca|o parque:parque|a quadra:quadra|a rua:rua|o pátio:patio|a feira:feira|a fazenda:fazenda|a ponte:ponte|o sítio:sitio|os vizinhos:vizinhos|o condomínio:condominio
a paisagem natural:natural|a paisagem rural:rural|a paisagem urbana:urbana|o litoral:litoral|a montanha:montanha|o planalto:planalto|a planície:planicie|a depressão:depressao|o vale:vale|a serra:serra|a cachoeira:cachoeira|o lago:lago|a foz:foz|o poste de luz:poste_luz|o rio seco:rio_seco|o plástico no mar:mar_plastico|o afluente:afluente|a bacia hidrográfica:bacia|a Amazônia:amazonia|a Mata Atlântica:mata_atlantica|o Cerrado:cerrado|a Caatinga:caatinga|o Pantanal:pantanal|o Pampa:pampa|a Mata de Araucárias:araucaria|o manguezal:mangue|a ilha:ilha_mapa|a baía:baia|a restinga:restinga|o deserto:deserto|a natureza:antes_lugar|a vila:lugar_vila|a cidade grande:lugar_cidade|o desmatamento:desmatamento|a mineração:mineracao|o lixão:lixao
o metrô:metro|a moto:moto|o caminhão:caminhao|a balsa:balsa|a jangada:jangada|o carro de boi:carro_boi|o bonde:bonde|o patinete:patinete|o navio de carga:navio_carga|o trem de carga:trem_carga|o ônibus escolar:onibus_escolar|o trilho:trilho|o rio:rio_via|o céu:ceu_via|o mar:mar_via|a rua:rua_via
o semáforo:semaforo|o sinal vermelho:sem_vermelho|o sinal amarelo:sem_amarelo|o sinal verde:sem_verde|o pedestre vermelho:ped_vermelho|o pedestre verde:ped_verde|a placa Pare:placa_pare|a placa Dê a preferência:placa_preferencia|a placa Proibido virar à esquerda:placa_virar|a placa Proibido estacionar:placa_estacionar|a placa de velocidade máxima:placa_velocidade|a placa Proibido buzinar:placa_buzina|a placa de área escolar:placa_escola|a placa de travessia de pedestres:placa_pedestre|a placa de lombada:placa_lombada|a placa de curva:placa_curva|a placa de pista escorregadia:placa_escorregadia|a placa de hospital:placa_hospital|a placa de ciclistas:placa_bici|a placa de aeroporto:placa_aeroporto|a placa de direção:placa_seta
a faixa de pedestres:faixa_pedestre|a ciclovia:ciclovia|o cinto de segurança:cinto|a cadeirinha:cadeirinha|o capacete:capacete_bici|brincar de bola na rua:bola_rua|olhar o celular na rua:celular_rua|andar sem cinto:sem_cinto|pedalar sem capacete:bici_sem_capacete|pedalar com capacete:bici_capacete|andar na calçada:andar_calcada|atravessar na faixa:atravessar_faixa|atravessar fora da faixa:atravessar_fora
o boi:boi|o porco:porco|a cabra:cabra|o trator:trator|a colheitadeira:colheitadeira|o drone:drone|a irrigação:irrigacao|a soja:soja|o cacau:cacau|o açaí:acai|a seringueira:seringueira|a castanha:castanha|a salina:salina|o petróleo:petroleo|o carvão mineral:carvao|a energia eólica:eolica|a energia solar:solar|a hidrelétrica:hidreletrica|a torre de energia:torre_energia|as caixas:caixas|o tecido:tecido|os móveis:moveis|o chocolate:chocolate|o suco gelado:suco|o sorvete:sorvete|o chocolate quente:chocolate_quente|a bota:bota|o imposto:imposto|a nota fiscal:nota_fiscal|o carrinho de compras:carrinho_compras|o abaixo-assinado:abaixo_assinado|o gado:gado
a Terra:planeta_terra|o Sistema Solar:sistema_solar|Mercúrio:mercurio|Vênus:venus|Marte:marte|Júpiter:jupiter|Saturno:saturno|Urano:urano|Netuno:netuno|a rotação:rotacao|a translação:translacao|o dia e a noite:dia_noite|a linha do Equador:globo_equador|os trópicos:globo_tropicos|o meridiano de Greenwich:globo_greenwich|o Hemisfério Norte:globo_norte|o Hemisfério Sul:globo_sul|os círculos polares:globo_polar|o planisfério:planisferio|o Brasil:brasil|o mapa das regiões:brasil_regioes|a América do Sul:america_sul|o mapa político:mapa_politico|o mapa físico:mapa_fisico|o mapa de estradas:mapa_estradas|a planta do bairro:planta_bairro|a maquete:maquete|o GPS:gps|o satélite:satelite|a legenda:legenda|a foto aérea:foto_aerea
a mesa vista de cima:mesa_cima|a cadeira vista de cima:cadeira_cima|a cama vista de cima:cama_cima|a casa vista de cima:casa_cima|o carro visto de cima:carro_cima|a árvore vista de cima:arvore_cima|a escola vista de cima:escola_cima|a escola vista do alto e de lado:escola_obliqua|o copo visto de cima:copo_cima|a panela vista de cima:panela_cima|a mesa da professora:prof_mesa|a carteira:carteira_cima|o armário:armario_cima
os povos indígenas:indigenas|os quilombolas:quilombolas|os ribeirinhos:ribeirinhos|os caiçaras:caicaras|os migrantes:migrantes|o chimarrão:chimarrao|a feijoada:feijoada|a tapioca:tapioca|o cuscuz:cuscuz|o churrasco:churrasco|o peixe na folha:peixe_folha|o frevo:frevo|o Círio de Nazaré:cirio|a dança gaúcha:danca_gaucha|a Libras:libras`;
  for (const par of nomes.split(/[|\n]/)) { const k=par.lastIndexOf(':'); D.nomear(par.slice(k+1),par.slice(0,k)); }
  // nomes com artigo para figuras de outras camadas
  for (const x of 'Bia:a Bia|Ana:a Ana|Nina:a Nina|Léo:o Léo|Davi:o Davi|Caio:o Caio|balao:o balão|geladeira:a geladeira|camisa:a camisa|princesa:a princesa|tesoura:a tesoura|coruja:a coruja|igreja:a igreja|jarra:a jarra|garagem:a garagem|berinjela:a berinjela|régua:a régua|bicicleta:a bicicleta|coroa:a coroa|cadeira:a cadeira|escada:a escada|bebida:a bebida|floresta:a floresta|horta:a horta|estrada:a estrada|poluicao_rio:o rio poluído|rio_poluido:o rio poluído|calendario:o calendário|oculos:os óculos|bussola:a bússola|rosa_ventos:a rosa dos ventos|celular:o celular|minerio:o minério|algodao:o algodão|solo_vida:o solo|lanterna:a lanterna|ambulancia:a ambulância|construcao:a construção|tambor:o tambor|violao:o violão|agua_sal:a água do mar|vaso_sanitario:o vaso sanitário|crianca:a criança|verao:o verão|inverno:o inverno|mapa_parede:o mapa|luneta:a luneta|esgoto:o esgoto|erosao:a erosão|respeito:o respeito|conversar:conversar|cozinhar:cozinhar|apagar_luz:apagar a luz|transito:o trânsito|roupa_leve:a roupa leve|oleo_rio:o óleo no rio|lixo_rua:o lixo na rua|mata_ciliar:a mata ciliar|caminhao_lixo:o caminhão de lixo|telefone_emergencia:o telefone de emergência|caixa_som:a caixa de som|apito:o apito|fogao:o fogão|trovao:o trovão|continente:o continente|poca:a poça|reciclar:reciclar|consertar:consertar|sal_mar:o sal|clima_mapa:o clima|bueiro:o bueiro|desvio_rio:o desvio do rio|frio:o frio'.split('|')) { const [k,n]=x.split(':'); if (F[k]&&!D.temNome(k)) D.nomear(k,n); }
});

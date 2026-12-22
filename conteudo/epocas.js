/* Figuras de História: objetos de antes e de hoje, famílias, profissões, festas e símbolos do Brasil.
   Carregar depois de ciencias.js. Pessoas reais nunca são retratadas: usamos símbolos (coroa, documento, bandeira). */
window.TRILHA_CONTEUDO.push(api => {
  const D = api.D, F = api.F, T = api.T, gente = api.gente, TURMA = api.TURMA;
  const {path,circle,ellipse,rect,p0,c0,e0,r0,lin,tubo,brilho,olho,sorriso,em,mix} = T;
  const {fundo,sala,noite,solzinho,nao,nuv} = api.FUNDO;
  const txt = (x,y,s,t,c='#33434f') => `<text x="${x}" y="${y}" text-anchor="middle" font-size="${s}" font-weight="900" fill="${c}" stroke="none">${t}</text>`;
  const linhas = (x,y,w,n,c='#b0bec5',d=9) => Array.from({length:n},(_,i)=>lin(`M${x} ${y+i*d}h${i===n-1?w*.6:w}`,c,3)).join('');
  const janelas = (xs,ys,w=12,h=12,c='#b3e5fc') => ys.map(y=>xs.map(x=>r0(x,y,w,h,c,2)).join('')).join('');
  const chama = (x,y,s=1) => em(x,y,s,path('M20 40Q2 34 8 18q6 2 6 8Q14 8 24 0q0 12 8 18 8 16-12 22z','#ff9f43')+p0('M20 38q-8-4-4-12 4 2 4 6 2-6 6-8 6 12-6 14z','#ffe082'));
  const fumaca = (x,y,s=1) => em(x,y,s,c0(10,40,8,'#eceff1')+c0(18,28,10,'#eceff1')+c0(30,14,13,'#eceff1'));
  const A = Object.assign.bind(null,F);
  api.DES = {txt,linhas,janelas,chama,fumaca};

  /* ================= Mais gente ================= */
  Object.assign(TURMA,{
    Vovó:{pele:'#c98a5c',cab:'#dfe3e6',roupa:'#ba68c8',calca:'#7e57c2',tipo:'coque',oculos:1,adulto:1},
    Mamãe:{pele:'#c68c5e',cab:'#3b2a24',roupa:'#ef6c57',calca:'#3f51b5',tipo:'liso',adulto:1},
    Papai:{pele:'#8d5a3a',cab:'#1f1715',roupa:'#4db6ac',calca:'#455a64',tipo:'raspado',adulto:1},
    Tia:{pele:'#8d5a3a',cab:'#2b1f1a',roupa:'#ffb74d',calca:'#6a4c93',tipo:'crespo',adulto:1},
    Tio:{pele:'#f2c29b',cab:'#8d5524',roupa:'#7986cb',calca:'#5d4037',tipo:'curto',adulto:1}
  });
  const nenem = (x,y,s=1) => `<g transform="translate(${x} ${y}) scale(${s})">${path('M-15 14q15-8 30 0 6 18-4 28h-22q-10-10-4-28z','#fff59d')}${tubo('M-14 20l-10 8M14 20l10 8','#c98a5c',6)}${tubo('M-8 42l-8 6M8 42l8 6','#c98a5c',7)}${circle(0,0,17,'#c98a5c')}${lin('M-3 -17q6-6 6 2','#3b2a24',3)}${olho(-6,0,3)+olho(6,0,3)+sorriso(0,6,5,3)}</g>`;
  A({
    avo_m: gente('Vovô',{y:26,s:1.08,b2:[[21,30],[26,14]]}), avo_f: gente('Vovó',{y:33,s:1,b2:[[21,30],[26,14]]}),
    mamae: gente('Mamãe',{y:24,s:1.1,b2:[[21,30],[26,14]]}), papai: gente('Papai',{y:24,s:1.1,b2:[[21,30],[26,14]]}),
    tia: gente('Tia',{y:31,s:1.02,b2:[[21,30],[26,14]]}), tio: gente('Tio',{y:26,s:1.08,b2:[[21,30],[26,14]]}),
    irma: gente('Nina',{y:40,s:.92,b2:[[21,30],[26,14]]}), irmao: gente('Caio',{y:40,s:.92,b2:[[21,30],[26,14]]}),
    nenem: nenem(60,46,1.45), primos: gente('Bia',{x:34,y:40,s:.85})+gente('Davi',{x:84,y:40,s:.85}),
    andar: fundo()+nenem(58,40,1.05)+tubo('M52 84l-6 20M66 84l8 18','#c98a5c',8)+gente('Mamãe',{x:104,y:20,s:1,b1:[[-22,34],[-30,36]]}),
    entrar_escola: null,
    familia_grande: gente('Papai',{x:26,y:24,s:.9})+gente('Mamãe',{x:62,y:24,s:.9})+gente('Vovó',{x:98,y:26,s:.86})+gente('Nina',{x:44,y:58,s:.68})+gente('Caio',{x:80,y:58,s:.68}),
    familia_mae: gente('Mamãe',{x:42,y:24,s:1.05,b2:[[18,36],[26,46]]})+gente('Nina',{x:86,y:52,s:.8,b1:[[-14,26],[-18,20]]}),
    familia_pai: gente('Papai',{x:42,y:24,s:1.05,b2:[[18,36],[26,46]]})+gente('Caio',{x:86,y:52,s:.8,b1:[[-14,26],[-18,20]]}),
    familia_avos: gente('Vovô',{x:24,y:26,s:.95})+gente('Vovó',{x:96,y:27,s:.92})+gente('Bia',{x:60,y:54,s:.76}),
    familia_dois: gente('Papai',{x:24,y:24,s:1})+gente('Mamãe',{x:96,y:24,s:1})+gente('Léo',{x:60,y:54,s:.76}),
    familia_tia: gente('Tia',{x:40,y:24,s:1.05})+gente('Léo',{x:82,y:52,s:.8,b1:[[-14,28],[-20,24]]}),
    foto_antiga: rect(8,20,104,82,'#efe0c2',4)+r0(16,28,88,66,'#d9c199',2)+em(16,28,.58,`<g opacity=".95">${['#e8d3ad'].map(c=>[[24,30,11],[60,24,12],[96,30,11],[42,62,8],[78,62,8]].map(([x,y,r])=>p0(`M${x-r-5} 112V${y+r+14}q0-12 ${r+5}-12t${r+5} 12V112z`,'#8a6a48')+c0(x,y,r+4,'#5f4630')+c0(x,y+2,r,c)).join('')).join('')}</g>`)+lin('M8 32l12-12M100 102l12-12','#b99a6a',5),
    foto: rect(12,16,96,92,'#ffffff',5)+r0(20,24,80,62,'#bfe6ff',3)+p0('M20 72q40-12 80 0v14H20z','#9ccc65')+em(34,30,.42,gente('Bia'))+em(52,28,.44,gente('Léo'))+em(44,90,.0,'')
  });
  delete F.entrar_escola;
  F.foto = rect(12,14,96,94,'#ffffff',5)+r0(20,22,80,64,'#bfe6ff',3)+p0('M20 74q40-10 80 0v12H20z','#9ccc65')+`<g transform="translate(42 44) scale(.95)">${api.cabeca('Bia','rindo')}</g><g transform="translate(76 48) scale(.95)">${api.cabeca('Léo','rindo')}</g>`+p0('M28 86q14-26 28 0zM62 86q14-22 28 0z','#f06292');

  /* ================= Coisas de antes e de hoje ================= */
  A({
    telefone_disco: path('M24 58q36-14 72 0l12 46q0 6-6 6H18q-6 0-6-6z','#d84343')+path('M10 44q0-22 50-22t50 22v12q0 5-6 5H88q-5 0-5-6v-8q-23-6-46 0v8q0 6-5 6H16q-6 0-6-5z','#b03030')+circle(60,82,20,'#fff')+[0,1,2,3,4,5,6,7].map(i=>c0(60+13*Math.cos(i*.785),82+13*Math.sin(i*.785),3,'#90a4ae')).join('')+c0(60,82,5,'#d84343'),
    lampiao: tubo('M36 34Q60 -10 84 34','#90a4ae',4)+rect(44,24,32,10,'#607d8b',3)+path('M42 36h36q14 24 0 48H42q-14-24 0-48z','#fff3c4')+chama(44,42,.8)+rect(36,84,48,22,'#c0563f',6)+r0(36,90,48,4,'#ffca28'),
    carroca: path('M8 46h70v28H8z','#b5794a')+lin('M8 56h70M8 65h70','#8a5630',3)+tubo('M78 66h34','#8a5630',6)+[30,64].map(x=>`<circle cx="${x}" cy="88" r="18" fill="#f3dfc1" stroke="#7a4a28" stroke-width="6"/>`+[0,45,90,135].map(a=>{const k=a*Math.PI/180;return lin(`M${x-16*Math.cos(k)} ${88-16*Math.sin(k)}L${x+16*Math.cos(k)} ${88+16*Math.sin(k)}`,'#7a4a28',3);}).join('')+c0(x,88,5,'#7a4a28')).join('')+path('M14 46q10-18 28-8 16-10 28 8z','#e0b64c'),
    ferro_brasa: path('M10 92q4-36 44-38h52l4 38z','#4b5964')+r0(8,92,104,10,'#33434f',3)+tubo('M34 52V34h58v18','#4b5964',5)+rect(38,24,50,14,'#b5794a',7)+[56,72,88].map(x=>c0(x,72,5,'#ff9f43')).join('')+chama(82,34,.5),
    ferro_eletrico: path('M8 94q4-40 50-42h42q8 0 10 10l2 32z','#42a5f5')+r0(6,94,106,9,'#cfd8dc',3)+path('M40 52q2-26 26-26h30v12H70q-10 0-12 14z','#1e88e5')+tubo('M96 32q18-4 16-24','#546e7a',5)+circle(80,74,8,'#fff'),
    maquina_escrever: rect(32,6,56,44,'#ffffff',3)+linhas(40,16,40,3)+rect(14,44,92,14,'#33434f',7)+path('M20 58h80l12 46q0 6-6 6H14q-6 0-6-6z','#26a69a')+[0,1,2].map(j=>[0,1,2,3,4,5].map(i=>circle(28+i*13+j*0,70+j*12,5.5,'#fff')).join('')).join(''),
    computador: rect(10,14,100,68,'#37474f',7)+r0(17,21,86,54,'#64b5f6',3)+p0('M17 60q24-14 44-4t42-6v25H17z','#9ccc65')+circle(84,36,8,'#ffd54f')+path('M50 82h20l4 16H46z','#90a4ae')+rect(34,98,52,9,'#b0bec5',4),
    tablet: rect(22,8,76,104,'#37474f',10)+r0(29,18,62,82,'#e3f2fd',3)+[[34,24,'#ef5350'],[63,24,'#42a5f5'],[34,54,'#66bb6a'],[63,54,'#ffca28']].map(([x,y,c])=>r0(x,y,23,23,c,6)).join('')+c0(60,106,3,'#90a4ae'),
    lousa: rect(6,16,108,74,'#a1663a',5)+r0(13,23,94,60,'#2e7d5b',2)+lin('M24 40h34M24 54h48M24 68h26','#e8f5e9',4)+rect(20,90,80,7,'#8a5630',2)+r0(34,86,14,5,'#fff',2)+r0(54,86,14,5,'#ffe082',2),
    vitrola: rect(16,72,72,34,'#a1663a',5)+ellipse(48,70,34,9,'#33434f')+e0(48,69,9,3,'#ef5350')+tubo('M78 74q12-10 4-32','#ffca28',5)+path('M84 46L42 26q8-24 44-20 32 6 28 26z','#ffca28')+e0(77,22,32,10,'#d79a1e',-6)+c0(30,90,4,'#ffca28'),
    tv_antiga: lin('M60 28L38 6M60 28L84 8','#607d8b',4)+rect(8,28,104,72,'#a1663a',9)+rect(16,36,68,54,'#cfe3ec',14)+p0('M18 74q24-18 64 0v8q0 8-8 8H26q-8 0-8-8z','#9fb8c4')+c0(98,46,6,'#ffe0b2')+c0(98,62,6,'#ffe0b2')+lin('M92 78h12M92 85h12','#6d4425',3)+tubo('M28 102v8M92 102v8','#6d4425',6),
    tv_nova: rect(4,20,112,70,'#263238',5)+r0(9,25,102,58,'#81d4fa',2)+p0('M9 66q30-20 58-6t44-8v31H9z','#66bb6a')+circle(88,40,9,'#ffd54f')+path('M46 90h28l6 14H40z','#546e7a'),
    tinteiro: path('M30 62h42l10 40q0 8-8 8H28q-8 0-8-8z','#5c9ded')+rect(38,48,26,16,'#455a64',4)+p0('M26 82h50l4 20q0 5-5 5H27q-5 0-5-5z','#1a237e')+path('M56 56Q66 16 108 6q0 34-46 52z','#fff')+lin('M56 58Q76 28 100 12','#90a4ae',3),
    caderno: rect(20,10,82,100,'#ff8a65',6)+r0(30,10,72,100,'#ffab91',4)+rect(44,26,46,26,'#fff',4)+linhas(50,36,32,2)+[20,38,56,74,92].map(y=>tubo(`M14 ${y+4}h12`,'#b0bec5',3)).join(''),
    mochila: tubo('M44 22q0-14 16-14t16 14','#e65100',6)+rect(22,20,76,90,'#ef6c57',22)+rect(32,62,56,38,'#ffb74d',10)+lin('M34 76h52','#c96a12',3)+r0(55,72,10,12,'#ffe0b2',3)+lin('M30 44h60','#b23c2c',4),
    chupeta: `<circle cx="60" cy="88" r="17" fill="none" stroke="#42a5f5" stroke-width="8"/>`+path('M22 62q38-22 76 0-6 18-38 14-32 4-38-14z','#64b5f6')+path('M50 52q-10-30 10-34 20 4 10 34z','#ffe0b2'),
    mamadeira: path('M52 24q-4-18 8-18t8 18z','#ffcc80')+rect(38,24,44,14,'#f06292',4)+path('M36 38h48l6 64q0 8-8 8H38q-8 0-8-8z','#e3f6ff')+p0('M34 62h52l4 40q0 5-6 5H36q-6 0-6-5z','#fff')+lin('M74 60h10M74 74h10M76 88h10','#90caf9',3),
    chocalho: tubo('M60 66v28','#ffca28',9)+circle(60,100,9,'#ffca28')+circle(60,38,29,'#f06292')+p0('M32 32h56v12H32z','#fff')+[42,60,78].map(x=>c0(x,38,3.6,'#ffca28')).join(''),
    camera_antiga: tubo('M60 66L34 112M60 66l26 46M60 66v44','#a1663a',5)+rect(26,16,60,50,'#5d4037',5)+rect(82,26,14,30,'#33434f',3)+circle(56,41,17,'#90a4ae')+c0(56,41,10,'#263238')+c0(52,37,3,'#fff')+path('M26 20L8 14v52l18-6z','#33434f'),
    fogao_lenha: rect(10,44,100,66,'#c97b5a',4)+lin('M10 62h100M10 84h100M44 44v18M78 62v22M36 84v26','#a55f42',3)+path('M42 110V84q18-18 36 0v26z','#4e342e')+chama(44,72,.85)+r0(8,38,104,9,'#78909c',3)+path('M24 18h36v20H24z','#546e7a')+lin('M20 18h44','#455a64',5)+rect(84,4,14,34,'#b06a4c',2),
    fogao_novo: rect(20,30,80,80,'#eceff1',6)+r0(20,30,80,16,'#cfd8dc',4)+[34,50,66,82].map(x=>c0(x,38,4,'#546e7a')).join('')+rect(32,56,56,40,'#455a64',5)+r0(38,62,44,20,'#ffb74d',3)+rect(38,8,40,20,'#ef5350',4)+tubo('M32 14h52','#ef5350',4),
    pilao: tubo('M60 6v52','#c08a5a',10)+path('M26 48h68q-4 28-22 34l8 28H40l8-28Q30 76 26 48z','#a1663a')+e0(60,48,34,8,'#7a4a28')+e0(60,48,26,5,'#ffe0b2'),
    lavadeira: path('M12 58h96l-12 48H24z','#a1663a')+p0('M18 58h84l-3 12H21z','#b3e5fc')+[34,52,70,88].map((x,i)=>c0(x,56-(i%2)*6,9,'#fff')).join('')+path('M50 24h40l10 34H40z','#e3cfa8')+lin('M50 32h42M48 41h48M46 50h52','#b99a6a',4),
    maquina_lavar: rect(20,10,80,100,'#ffffff',7)+r0(20,10,80,18,'#cfe3ec',6)+c0(34,19,4,'#42a5f5')+r0(60,15,28,8,'#90a4ae',3)+circle(60,68,28,'#90a4ae')+c0(60,68,21,'#b3e5fc')+p0('M40 72q20-14 40 0-2 17-20 17t-20-17z','#42a5f5')+c0(52,66,4,'#fff')+c0(66,70,5,'#fff'),
    carta: rect(8,28,104,68,'#ffffff',5)+lin('M10 32l50 38 50-38M10 92l34-32M110 92L76 60','#90a4ae',4)+rect(88,34,16,18,'#ef5350',2)+c0(60,70,8,'#ef5350'),
    cartinha: rect(20,8,80,104,'#fff9e6',5)+linhas(32,28,56,5,'#90a4ae',13)+em(66,84,.22,F['coração']),
    jornal: rect(10,14,100,94,'#ffffff',3)+r0(18,22,84,14,'#546e7a',2)+r0(18,44,38,34,'#90caf9',2)+p0('M18 70q18-14 38 0v8H18z','#81c784')+linhas(64,48,38,4)+linhas(18,88,84,2),
    mensagem: rect(28,4,64,112,'#37474f',12)+r0(34,14,52,90,'#e8f5e9',3)+path('M40 24h32q6 0 6 6v10q0 6-6 6H50l-8 8v-8q-6 0-6-6V30q0-6 4-6z','#fff')+path('M82 62H54q-6 0-6 6v8q0 6 6 6h20l8 7v-7q4 0 4-6v-8q0-6-4-6z','#81c784')+lin('M44 32h24M44 39h16M56 70h20M56 76h12','#78909c',3),
    videogame: rect(20,8,80,52,'#37474f',5)+r0(26,14,68,40,'#7e57c2',2)+r0(34,42,20,6,'#ffca28')+r0(62,32,20,6,'#ffca28')+c0(44,35,6,'#66bb6a')+path('M30 74h60q22 4 20 28-10 14-24-6H34q-14 20-24 6-2-24 20-28z','#ef5350')+lin('M36 80v12M30 86h12','#fff',4)+c0(82,82,4.5,'#ffca28')+c0(92,89,4.5,'#64b5f6'),
    piao: tubo('M60 26V10','#8a5630',6)+path('M22 46q0-22 38-22t38 22q-4 34-38 64Q26 80 22 46z','#ef5350')+p0('M22 44q38 16 76 0l-3 12q-35 14-70 0z','#ffca28')+p0('M34 72q26 10 52 0l-8 11q-18 6-36 0z','#42a5f5')+c0(60,111,4,'#607d8b')+lin('M94 92q14 4 14 14M20 90Q8 96 10 108','#90a4ae',3),
    amarelinha: r0(1,1,118,118,'#dfe7ec',18)+[[46,86,0],[46,64,1],[32,42,2],[60,42,3],[46,20,4]].map(([x,y,i])=>rect(x,y,28,22,['#ff8a65','#ffd54f','#81c784','#64b5f6','#ba68c8'][i],3)+txt(x+14,y+17,15,i+1,'#fff')).join('')+e0(104,98,8,5,'#78909c'),
    peteca: em(0,0,1,path('M46 74Q24 30 44 8q18 26 16 66zM74 74Q96 30 76 8 58 34 60 74z','#ef6c57')+path('M52 76Q46 24 60 4q14 20 8 72z','#ffca28')+lin('M60 14v58M44 20l8 52M76 20l-8 52','#fff',2))+path('M36 74h48q8 30-24 36-32-6-24-36z','#d9a066')+lin('M38 84h44','#a1663a',3.4),
    pular_corda: fundo()+gente('Ana',{y:26,s:.9,boca:'rindo',b1:[[-20,30],[-28,24]],b2:[[20,30],[28,24]],p1:[[-8,54],[-4,66]],p2:[[8,54],[12,64]]})+lin('M34 48Q-6 112 60 110T86 48','#ef5350',4),
    bola_gude: circle(38,66,25,'#42a5f5')+p0('M22 58q16 16 32 0-2 20-16 22t-16-22z','#fff59d')+brilho(30,54,5,9)+circle(86,50,21,'#ef5350')+p0('M74 44q12 14 24 0-2 16-12 17T74 44z','#fff')+brilho(79,40,4,7)+circle(80,94,17,'#66bb6a')+brilho(74,87,3,6),
    cavalo_pau: tubo('M44 60L96 112','#c08a5a',7)+path('M26 66Q6 60 10 48l24-16 4-20 12 12q30 8 26 48H46q2-14-6-16z','#b5794a')+path('M50 22q34 6 28 50H64q2-34-18-42z','#5d4037')+olho(36,40,4)+lin('M18 58l26-14','#ef5350',4),
    bambole: `<circle cx="60" cy="62" r="46" fill="none" stroke="#c2185b" stroke-width="13"/><circle cx="60" cy="62" r="46" fill="none" stroke="#f06292" stroke-width="9"/><circle cx="60" cy="62" r="46" fill="none" stroke="#ffe082" stroke-width="9" stroke-dasharray="24 24"/>`,
    robo: tubo('M60 20V8','#90a4ae',4)+c0(60,7,5,'#ef5350')+rect(34,20,52,36,'#90caf9',8)+c0(48,36,7,'#fff')+c0(72,36,7,'#fff')+c0(48,36,3.4,'#263238')+c0(72,36,3.4,'#263238')+lin('M50 48h20','#37474f',4)+rect(30,60,60,36,'#42a5f5',6)+circle(48,78,7,'#ffca28')+r0(62,70,20,6,'#ef5350',2)+r0(62,80,20,6,'#66bb6a',2)+tubo('M26 66v20M94 66v20','#90a4ae',7)+rect(38,98,16,14,'#546e7a',3)+rect(66,98,16,14,'#546e7a',3),
    boneca_pano: tubo('M34 62l-14 16M86 62l14 16M50 98v12M70 98v12','#f2d3b3',9)+path('M42 54h36l14 46H28z','#ef5350')+[[46,72],[62,64],[74,84],[52,90]].map(([x,y])=>c0(x,y,4,'#fff')).join('')+circle(60,34,22,'#f2d3b3')+path('M36 34Q34 8 60 8t24 26q-8-14-24-14T36 34z','#ff8f3f')+tubo('M36 30l-10 18M84 30l10 18','#ff8f3f',7)+olho(52,34,3)+olho(68,34,3)+sorriso(60,42,6,3),
    ciranda: fundo()+[['Bia',22,34],['Caio',60,26],['Nina',98,34]].map(([q,x,y])=>gente(q,{x,y,s:.72,boca:'rindo',b1:[[-18,24],[-26,18]],b2:[[18,24],[26,18]]})).join('')+gente('Davi',{x:40,y:62,s:.66,b1:[[-18,24],[-26,14]],b2:[[18,24],[26,20]]})+gente('Ana',{x:80,y:62,s:.66,b1:[[-18,24],[-26,20]],b2:[[18,24],[26,14]]}),
    album: rect(14,14,92,92,'#7e57c2',6)+rect(24,24,72,72,'#ede7f6',3)+em(28,28,.52,F.foto)+em(30,66,.24,F['coração'])+em(60,58,.3,F['bebê']),
    quadro_giz: null
  });
  delete F.quadro_giz;

  /* ================= Documentos e fontes ================= */
  const papelada = (cor,corpo) => rect(16,6,88,108,cor,4)+corpo;
  const selo = (x,y,c='#ef5350',r=11) => path(`M${x-6} ${y+6}l-4 18 10-6 10 6-4-18z`,c)+circle(x,y,r,c)+c0(x,y,r*.5,'#fff');
  A({
    certidao: papelada('#fff6da',lin('M24 14h72v92H24z','#d9b45f',3)+em(46,18,.24,F['bebê'])+linhas(32,56,56,4,'#a1887f',9)+selo(80,86)),
    identidade: rect(6,28,108,68,'#c5e8d0',6)+r0(14,38,32,40,'#fff',3)+`<g transform="translate(30 58) scale(.8)">${api.cabeca('Nina')}</g>`+linhas(54,44,50,4,'#5a8f70',10)+c0(96,84,7,'#66bb6a'),
    boletim: papelada('#ffffff',r0(16,6,88,18,'#42a5f5',4)+[0,1,2,3].map(i=>lin(`M26 ${42+i*17}h34`,'#90a4ae',4)+c0(84,41+i*17,7,['#66bb6a','#66bb6a','#ffca28','#66bb6a'][i])).join('')),
    documento: papelada('#fbe9c0',linhas(28,24,64,6,'#a1887f',11)+selo(78,92,'#c62828')),
    lei: path('M24 12h70q10 0 10 10v8H92v72q0 10-10 10H16q-8 0-8-9h16z','#fbe9c0')+linhas(36,30,46,5,'#a1887f',11)+p0('M94 12q10 0 10 10v8H92v-8q0-10 2-10z','#d9b98a')+selo(74,92,'#c62828',9),
    constituicao: rect(18,8,84,104,'#2e7d32',6)+r0(26,8,4,104,'#1b5e20')+path('M64 26l26 18-26 18-26-18z','#ffca28')+circle(64,44,9,'#3f6fd0')+lin('M42 78h44M48 90h32','#ffe082',5),
    relato: gente('Vovó',{x:32,y:34,s:1.0,b2:[[18,32],[24,20]]})+path('M58 10h48q8 0 8 8v28q0 8-8 8H76L62 66V54h-4q-8 0-8-8V18q0-8 8-8z','#fff')+em(64,14,.32,F.casa),
    gravador: rect(34,8,52,104,'#546e7a',10)+r0(42,18,36,30,'#b2dfdb',3)+lin('M46 34h4l4-8 5 16 5-12 4 6h6','#00796b',3)+circle(60,68,12,'#ef5350')+c0(46,92,5,'#cfd8dc')+c0(60,92,5,'#cfd8dc')+c0(74,92,5,'#cfd8dc'),
    livro_antigo: rect(18,12,84,96,'#8a4b2a',5)+r0(28,12,5,96,'#6b3518')+lin('M40 24h52v72H40z','#e0b64c',3)+circle(66,60,14,'#e0b64c')+c0(66,60,6,'#8a4b2a'),
    ampulheta: rect(26,6,68,12,'#a1663a',4)+rect(26,102,68,12,'#a1663a',4)+path('M34 18h52q0 26-20 42 20 16 20 42H34q0-26 20-42-20-16-20-42z','#e3f6ff')+p0('M42 34h36q-4 14-18 24-14-10-18-24zM40 100q2-20 20-22 18 2 20 22z','#ffca28')+lin('M60 58v22','#ffca28',3),
    bau: path('M10 54q0-34 50-34t50 34z','#b5794a')+rect(10,54,100,52,'#a1663a',4)+r0(24,24,10,82,'#ffca28')+r0(86,24,10,82,'#ffca28')+rect(50,46,20,24,'#ffca28',4)+c0(60,56,4,'#6d4425'),
    agenda: rect(22,10,76,100,'#26a69a',7)+rect(34,24,52,30,'#fff',4)+linhas(40,34,40,2)+c0(60,78,12,'#b2dfdb')+em(48,66,.2,F['telefone']),
    placa_rua: tubo('M60 48v66','#78909c',7)+rect(6,14,108,36,'#1e66c0',5)+r0(12,20,96,24,'none')+lin('M22 28h76M36 38h48','#fff',5),
    numero_casa: rect(20,24,80,64,'#1e66c0',10)+`<rect x="27" y="31" width="66" height="50" rx="6" fill="none" stroke="#fff" stroke-width="3"/>`+txt(60,70,38,'25','#fff'),
    monumento: r0(1,1,118,118,'#e3f4ff',18)+p0('M1 92h118v9q0 18-18 18H19Q1 119 1 101z','#c5e8b7')+rect(24,88,72,16,'#b0bec5',3)+rect(34,74,52,16,'#cfd8dc',3)+path('M50 76l5-56 5-8 5 8 5 56z','#eceff1')+em(76,82,.24,F.flor)+em(18,82,.24,F.flor),
    estatua: r0(1,1,118,118,'#e3f4ff',18)+p0('M1 94h118v7q0 18-18 18H19Q1 119 1 101z','#c5e8b7')+rect(32,80,56,26,'#90a4ae',3)+r0(44,88,32,8,'#ffe082',2)+em(28,16,.56,path('M20 116h80l-6-20H26z','#6f9c8b')+path('M34 98V58l10-14 16 6h16l22-14 6 14-14 14v34H88V80H48v18z','#7fae9c')+path('M88 44l6-24 10-6 12 16-6 10-8-4-6 14z','#7fae9c')),
    museu: null
  });

  /* ================= Ferramentas ================= */
  A({
    martelo: tubo('M34 104L74 44','#c08a5a',10)+path('M46 26l14-14 48 34-14 18z','#78909c')+p0('M46 26l14-14 8 6-14 16z','#546e7a'),
    serrote: path('M8 46h72l20 34H8z','#cfd8dc')+[0,1,2,3,4,5,6,7,8].map(i=>p0(`M${8+i*10} 80l5 8 5-8z`,'#90a4ae')).join('')+path('M76 40h30q8 24 4 48H92q-8-24-16-48z','#c97b3a')+c0(97,62,7,'#fff'),
    pa_pedreiro: tubo('M74 44l28-28','#c97b3a',12)+tubo('M60 58l14-14','#90a4ae',6)+path('M64 44Q28 50 10 110q58-16 66-52z','#cfd8dc'),
    rolo_tinta: tubo('M60 72v34','#5d4037',11)+tubo('M60 72V54h44V28h-8','#90a4ae',5)+rect(14,12,82,32,'#42a5f5',9)+p0('M20 44h12v14q-6 8-12 0zM44 44h10v8q-5 6-10 0z','#42a5f5'),
    alicate: tubo('M52 56Q26 76 34 112M68 56q26 20 18 56','#ef5350',11)+path('M52 60L36 26q8-18 20-20l2 34zM68 60l16-34Q76 8 64 6l-2 34z','#90a4ae')+c0(60,56,7,'#546e7a'),
    chave_inglesa: `<g transform="rotate(40 60 60)">${path('M50 34h20v74q0 6-10 6t-10-6z','#90a4ae')+path('M34 26q0-16 14-22v18h24V4q14 6 14 22-2 18-26 18T34 26z','#90a4ae')+c0(60,104,4,'#fff')}</g>`,
    estetoscopio: lin('M36 10v26q0 22 22 22t22-22V10','#37474f',7)+lin('M58 58v18q0 24 22 24t20-20','#37474f',7)+circle(100,68,14,'#90a4ae')+c0(100,68,7,'#eceff1')+c0(36,9,5,'#ef5350')+c0(80,9,5,'#ef5350'),
    mangueira: lin('M12 84a22 22 0 1 0 44 0 22 22 0 1 0-44 0','#c62828',9)+tubo('M34 62h38l14-14','#ef5350',8)+path('M80 54l-12-12 26-22 12 12z','#ffca28')+lin('M104 20l10-10M108 28l8-4M98 14l2-10','#4fc3f7',4),
    enxada: tubo('M94 10L44 88','#c08a5a',8)+path('M20 78l40 24-12 14Q22 112 12 92z','#78909c'),
    rede_pesca: tubo('M100 112L70 60','#c08a5a',7)+`<ellipse cx="48" cy="36" rx="38" ry="26" fill="none" stroke="#a1663a" stroke-width="7"/>`+path('M14 44q4 60 40 64 24-16 30-60-34 22-70-4z','#e3f6ff')+lin('M26 56q8 34 28 50M44 62q2 24 10 42M64 60q0 26-10 44M18 66q32 14 64 0M26 86q24 10 48 0','#90a4ae',2),
    maquina_costura: rect(8,90,104,14,'#a1663a',4)+path('M18 90V40q0-18 18-18h62q8 0 8 8v14H48v46z','#ef5350')+rect(20,28,16,12,'#ffca28',3)+tubo('M92 44v24','#90a4ae',5)+lin('M92 68v16','#546e7a',3)+circle(28,62,9,'#fff')+p0('M56 84h50v6H56z','#64b5f6')+rect(66,10,12,12,'#66bb6a',3),
    volante: `<circle cx="60" cy="60" r="44" fill="none" stroke="#263238" stroke-width="14"/><circle cx="60" cy="60" r="44" fill="none" stroke="#455a64" stroke-width="9"/>`+tubo('M18 60h84M60 60v42','#455a64',8)+circle(60,60,14,'#90a4ae'),
    apito_guarda: F.apito, capacete_obra: path('M14 76q0-52 46-52t46 52z','#ffca28')+r0(6,74,108,12,'#f2b01e',5)+r0(52,20,16,56,'#ffe082',5),
    mangueira_fogo: null, rolo_massa: `<g transform="rotate(-35 60 60)">${rect(24,44,72,32,'#e0b07a',10)+rect(4,54,20,12,'#a1663a',6)+rect(96,54,20,12,'#a1663a',6)+brilho(60,52,24,3,0)}</g>`,
    dente_espelho: tubo('M30 104L74 44','#90a4ae',6)+circle(84,30,20,'#90a4ae')+c0(84,30,14,'#e3f6ff')+brilho(80,24,3,7,30)+em(8,14,.42,F.dente),
    giz_livro: em(4,24,.8,F.livro)+rect(72,20,12,34,'#fff',4)+rect(90,28,12,30,'#ffe082',4),
    bolsa_carta: tubo('M22 46Q60 -14 98 46','#8a5630',6)+rect(12,42,96,64,'#e0a030',8)+rect(34,28,52,34,'#fff',3)+lin('M35 30l25 20 25-20','#90a4ae',3)+path('M12 48h96v18q-48 22-96 0z','#c98a1c')+c0(60,78,6,'#fff'),
    camera: rect(10,34,100,68,'#455a64',9)+rect(40,22,38,16,'#455a64',5)+circle(60,68,26,'#90a4ae')+c0(60,68,18,'#263238')+c0(53,61,5,'#fff')+c0(96,46,5,'#ffca28'),
    leme: null
  });
  for (const k of ['mangueira_fogo','leme','museu']) delete F[k];

  /* ================= Profissões ================= */
  const hat = {
    obra:c=>path('M-17 -4Q-17 -22 0 -22T17 -4z',c)+r0(-21,-7,42,5,c,2.5)+r0(-3,-22,6,14,mix(c,'#ffffff',.4),2),
    bone:c=>path('M-16 -5Q-15 -20 0 -20T16 -5z',c)+path('M4 -8q16-2 20 5H4z',c),
    chefe:()=>path('M-12 -8v-9q-10-3-6-11 5-6 10-3 8-8 16 0 8-3 10 4 2 8-6 10v9z','#ffffff'),
    palha:()=>path('M-13 -9q0-15 13-15t13 15z','#f2cf7a')+ellipse(0,-9,27,6,'#f2cf7a')+lin('M-12 -13h24','#c0563f',3.4),
    quepe:c=>path('M-18 -13q18-13 36 0l-4 8h-28z',c)+r0(-15,-8,30,5,'#263238',2)+c0(0,-14,3.4,'#ffca28'),
    lenco:c=>path('M-16 -3Q-17 -19 0 -19T16 -3Q0 -13 -16 -3z',c), nada:()=>''
  };
  const avental = (c='#ffffff') => p0('M-7 22h14l2 12h4l3 22h-32l3-22h4z',c)+lin('M-7 22l-3-4M7 22l3-4',c,2.4);
  const colete = c => p0('M-12 19l7-1 2 30h-10q0-16 1-29zM12 19l-7-1-2 30h10q0-16-1-29z',c);
  const P = (chave,p,h,item,extra='') => { TURMA['_'+chave]={calca:'#455a64',adulto:1,...p}; const alto=p.tipo==='crespo'||p.tipo==='coque'; F[chave]=gente('_'+chave,{x:46,y:alto?32:28,s:alto?1.03:1.08,b2:[[19,31],[28,21]],depois:extra+h+(item?em(12,-16,.36,F[item]):'')}); };
  const pele=['#f2c29b','#c68c5e','#8d5a3a','#6f4630','#e8b48c'];
  P('professora',{pele:pele[2],cab:'#2b1f1a',tipo:'crespo',roupa:'#ab47bc'},'','giz_livro');
  P('medica',{pele:pele[4],cab:'#6d4433',tipo:'coque',roupa:'#ffffff'},'','estetoscopio');
  P('dentista',{pele:pele[1],cab:'#2b2422',tipo:'curto',roupa:'#b2ebf2'},'','dente_espelho');
  P('padeiro',{pele:pele[0],cab:'#5d4037',tipo:'curto',roupa:'#ffcc80'},hat.chefe(),'pão',avental());
  P('cozinheira',{pele:pele[3],cab:'#1f1715',tipo:'coque',roupa:'#ef9a9a'},hat.lenco('#ffffff'),'panela',avental());
  P('bombeiro',{pele:pele[2],cab:'#1f1715',tipo:'raspado',roupa:'#ef5350'},hat.obra('#d84343'),'mangueira',r0(-13,34,26,4,'#ffe082'));
  P('carteiro',{pele:pele[1],cab:'#2b2422',tipo:'curto',roupa:'#ffd54f',calca:'#1e66c0'},hat.bone('#1e66c0'),'carta');
  P('motorista',{pele:pele[0],cab:'#c9803a',tipo:'curto',roupa:'#64b5f6'},hat.quepe('#3f6fb5'),'volante');
  P('agricultor',{pele:pele[2],cab:'#2b1f1a',tipo:'curto',roupa:'#66bb6a',calca:'#5c6bc0'},hat.palha(),'enxada');
  P('pescador',{pele:pele[3],cab:'#1f1715',tipo:'raspado',roupa:'#fff3cd',calca:'#26a69a'},hat.palha(),'peixe');
  P('pedreiro',{pele:pele[1],cab:'#2b2422',tipo:'curto',roupa:'#90caf9'},hat.obra('#ffca28'),'pa_pedreiro',colete('#ff9f43'));
  P('pintor',{pele:pele[4],cab:'#8d5524',tipo:'curto',roupa:'#ffffff',calca:'#eceff1'},hat.bone('#ffffff'),'rolo_tinta',c0(-6,36,3,'#42a5f5')+c0(5,42,3,'#ef5350'));
  P('eletricista',{pele:pele[3],cab:'#1f1715',tipo:'crespo',roupa:'#5c9ded'},hat.obra('#ffffff'),'alicate');
  P('mecanico',{pele:pele[0],cab:'#241d1b',tipo:'liso',roupa:'#5c6bc0',calca:'#5c6bc0'},'','chave_inglesa',c0(-5,40,3,'#33434f'));
  P('encanador',{pele:pele[2],cab:'#2b1f1a',tipo:'curto',roupa:'#ff8a65'},hat.bone('#e65100'),'chave_inglesa');
  P('marceneiro',{pele:pele[1],cab:'#5d4037',tipo:'curto',roupa:'#a5d6a7'},'','serrote',avental('#c08a5a'));
  P('costureira',{pele:pele[4],cab:'#9e9e9e',tipo:'coque',roupa:'#f48fb1',oculos:1},'','tesoura',lin('M-6 18q6 14 12 0','#ffca28',4));
  P('cabeleireira',{pele:pele[3],cab:'#7b1f3a',tipo:'crespo',roupa:'#26c6da'},'','pente',avental('#37474f'));
  P('gari',{pele:pele[2],cab:'#1f1715',tipo:'raspado',roupa:'#ff9f43',calca:'#ff9f43'},hat.bone('#e65100'),'vassoura',r0(-13,34,26,4,'#fff59d'));
  P('guarda',{pele:pele[1],cab:'#2b2422',tipo:'curto',roupa:'#ffe082',calca:'#5d4037'},hat.quepe('#8d6e63'),'apito_guarda');
  P('policial',{pele:pele[3],cab:'#1f1715',tipo:'coque',roupa:'#5c7fb8',calca:'#33507f'},hat.quepe('#33507f'),null,c0(-6,30,3.4,'#ffca28'));
  P('porteiro',{pele:pele[0],cab:'#e3e6e8',tipo:'careca',roupa:'#7e8fa8'},'','chave');
  P('bibliotecaria',{pele:pele[2],cab:'#2b1f1a',tipo:'coque',roupa:'#4db6ac',oculos:1},'','livro');
  P('vendedora',{pele:pele[1],cab:'#3b2a24',tipo:'liso',roupa:'#ffca28'},'','dinheiro',avental('#66bb6a'));
  P('veterinaria',{pele:pele[3],cab:'#1f1715',tipo:'crespo',roupa:'#a5d6a7'},'','cachorro');
  P('jornalista',{pele:pele[4],cab:'#241d1b',tipo:'liso',roupa:'#5c6bc0'},'','microfone');
  P('artesa',{pele:'#b87a50',cab:'#1c1614',tipo:'liso',roupa:'#ef6c57'},'','vaso_barro');
  P('piloto',{pele:pele[1],cab:'#2b2422',tipo:'curto',roupa:'#ffffff',calca:'#263a5e'},hat.quepe('#263a5e'),'avião',p0('M-3 19h6l-1 14-2 3-2-3z','#263a5e'));
  P('minerador',{pele:pele[2],cab:'#1f1715',tipo:'raspado',roupa:'#8d6e63'},hat.obra('#ffca28')+c0(0,-14,4,'#fff'),'minerio');
  P('operaria',{pele:pele[0],cab:'#5d4037',tipo:'coque',roupa:'#64b5f6'},hat.obra('#42a5f5'),'chave_inglesa');
  P('juiz',{pele:pele[3],cab:'#dfe3e6',tipo:'coque',roupa:'#33343c',calca:'#33343c'},'','lei',p0('M-4 18h8l-2 12h-4z','#fff'));
  P('programadora',{pele:pele[4],cab:'#8d5524',tipo:'liso',roupa:'#26a69a',oculos:1},'','computador');

  /* ================= Escola, casa e tarefas ================= */
  A({
    sala_aula: sala()+em(18,4,.7,F.lousa)+gente('_professora',{x:98,y:30,s:.85})+[22,60].map((x,i)=>rect(x-12,88,36,7,'#c99a6a',2)+gente(['Bia','Léo'][i],{x:x+6,y:66,s:.62,semPernas:1})).join('')+rect(8,96,40,7,'#c99a6a',2)+rect(48,96,40,7,'#c99a6a',2),
    escola_antiga: sala('#f0dfc0','#c9a470')+em(20,2,.66,F.lousa)+gente('_dentista',{x:102,y:34,s:.8})+[24,64].map((x,i)=>gente(['Davi','Caio'][i],{x,y:60,s:.62,semPernas:1})+path(`M${x-20} 86h40l4 8h-48z`,'#8a5630')+r0(x-16,94,5,20,'#6b3f20')+r0(x+11,94,5,20,'#6b3f20')+c0(x+12,84,4,'#1a237e')).join(''),
    recreio: fundo()+gente('Léo',{x:30,y:34,s:.85,boca:'rindo',b2:[[18,24],[26,12]]})+gente('Nina',{x:92,y:34,s:.85,boca:'rindo',b1:[[-18,24],[-26,12]]})+em(46,14,.24,F.bola),
    merenda: sala()+gente('_cozinheira',{x:32,y:26,s:.95,b2:[[18,34],[28,38]],depois:hat.lenco('#fff')+avental()})+gente('Ana',{x:92,y:48,s:.78,b1:[[-14,28],[-22,20]]})+em(48,60,.24,F.prato_misto),
    arrumar_cama: sala('#e8eaf6')+em(28,30,.75,F.cama)+gente('Léo',{x:26,y:40,s:.85,b2:[[18,32],[30,36]]}),
    lavar_louca: sala('#dff3f7')+gente('Papai',{x:44,y:22,s:1,b1:[[-8,36],[14,48]],b2:[[16,34],[28,46]]})+rect(50,72,64,38,'#cfd8dc',4)+p0('M56 74h52v8H56z','#90caf9')+tubo('M92 72V56h-14v6','#90a4ae',5)+circle(74,68,9,'#fff'),
    cozinhar_papai: null,
    guardar_brinquedos: sala()+gente('Nina',{x:36,y:28,b2:[[18,36],[30,40]]})+rect(66,74,48,36,'#ffb74d',4)+em(72,54,.24,F.bola)+em(90,52,.24,F.boneca),
    por_mesa: sala()+gente('Caio',{x:32,y:30,b2:[[18,34],[30,38]]})+rect(54,78,62,8,'#c99a6a',3)+r0(60,86,6,26,'#a1663a')+r0(104,86,6,26,'#a1663a')+em(58,62,.2,F.prato)+em(86,62,.2,F.copo),
    dar_comida_cao: sala()+gente('Davi',{x:34,y:30,b2:[[18,36],[30,46]]})+em(66,62,.42,F.cachorro)+path('M62 96h24l-4 12H66z','#ef5350'),
    cuidar_bebe: sala('#fce4ec')+gente('Mamãe',{x:48,y:24,s:1.08,b1:[[-8,40],[8,44]],b2:[[16,38],[24,30]]})+nenem(76,54,.7),
    amarrar_sapato: sala()+gente('Vovó',{x:34,y:34,s:.95,b2:[[18,34],[30,44]]})+em(56,62,.5,F.sapato),
    andar_bici: fundo()+em(28,46,.62,F.bicicleta)+gente('Bia',{x:62,y:22,s:.72,b2:[[16,30],[24,34]],p1:[[-2,58],[2,74]],p2:[[8,56],[4,70]]})+gente('Papai',{x:20,y:24,s:.95,b2:[[18,32],[28,36]]}),
    ensinar_ler: sala()+gente('_professora',{x:34,y:26,s:1,b2:[[18,36],[30,40]]})+gente('Léo',{x:92,y:48,s:.8})+em(52,66,.34,F.livro),
    ensinar_cozinhar: sala()+gente('Vovô',{x:32,y:26,b2:[[18,36],[30,42]]})+gente('Ana',{x:94,y:44,s:.85,b1:[[-14,32],[-22,34]]})+em(46,64,.34,F.tigela),
    na_fila: fundo()+[['Bia',24],['Caio',60],['Davi',96]].map(([q,x])=>gente(q,{x,y:36,s:.88})).join(''),
    furar_fila: fundo()+gente('Bia',{x:20,y:40,s:.8,boca:'triste'})+gente('Caio',{x:98,y:40,s:.8,boca:'triste'})+gente('Davi',{x:60,y:32,s:.95,boca:'rindo',b1:[[-24,28],[-30,24]],b2:[[24,28],[30,24]]}),
    levantar_mao: sala()+em(66,6,.42,F.lousa)+gente('Ana',{x:42,y:44,s:1,b2:[[16,10],[16,-10]],semPernas:1})+rect(12,90,72,8,'#c99a6a',3),
    gritar_sala: sala()+em(66,6,.42,F.lousa)+gente('Léo',{x:40,y:44,s:1,boca:'o',b1:[[-22,18],[-14,6]],b2:[[22,18],[14,6]],semPernas:1})+rect(8,90,72,8,'#c99a6a',3)+lin('M66 50l10-6M68 60h12M66 70l10 6','#ef5350',4),
    riscar_parede: sala()+gente('Davi',{x:38,y:30,b2:[[18,24],[34,20]]})+lin('M76 24q8-14 14 0t14 0M80 46l24 10-20 8 24 10','#ef5350',4),
    subir_mesa: sala()+gente('Caio',{x:58,y:23,s:.67,boca:'rindo'})+rect(18,76,84,8,'#c99a6a',3)+r0(26,84,7,26,'#a1663a')+r0(86,84,7,26,'#a1663a'),
    trabalho_fora: null, lixo_no_lixo: fundo()+gente('Nina',{x:36,y:30,b2:[[20,30],[32,34]]})+em(62,34,.16,F.papel)+em(62,58,.5,F.lixeira_verde),
    crianca_estuda: sala()+gente('Nina',{x:60,y:32,s:1.05,b1:[[-16,36],[-6,48]],b2:[[16,36],[8,48]],semPernas:1})+rect(10,84,100,9,'#c99a6a',3)+em(40,66,.3,F.caderno)+r0(18,93,7,22,'#a1663a')+r0(95,93,7,22,'#a1663a'),
    votar: sala('#e8eaf6','#c5cae9')+gente('Mamãe',{x:34,y:26,s:1.02,b2:[[18,32],[34,28]]})+rect(66,60,44,48,'#cfd8dc',5)+r0(74,68,28,18,'#90caf9',2)+[0,1,2].map(i=>c0(78+i*10,96,3,'#546e7a')).join('')+r0(62,40,18,14,'#fff',1),
    reuniao: sala('#e8f5e9')+gente('_vendedora',{x:24,y:36,s:.8,depois:''})+gente('Papai',{x:60,y:30,s:.85,boca:'o',b2:[[18,18],[22,4]]})+gente('Tia',{x:96,y:36,s:.8})+rect(8,88,104,9,'#c99a6a',4)
  });
  for (const k of ['cozinhar_papai','trabalho_fora']) delete F[k];

  /* ================= Festas ================= */
  A({
    bandeirinhas: lin('M4 18q56 34 112 0','#8d6e63',4)+[[14,25],[33,33],[52,36],[71,35],[90,29]].map(([x,y],i)=>path(`M${x} ${y}h16v26l-8-8-8 8z`,['#ef5350','#ffca28','#42a5f5','#66bb6a','#ab47bc'][i])).join('')+em(30,62,.48,F.milho),
    fogueira: tubo('M22 108l70-20M28 88l70 20','#8a5630',11)+chama(18,2,2.1)+chama(36,40,1.2),
    sanfona: rect(6,24,28,76,'#ef5350',6)+rect(86,24,28,76,'#ef5350',6)+[36,46,56,66,76].map((x,i)=>path(`M${x-2} 28l5-4 5 4v68l-5 4-5-4z`,i%2?'#ffe082':'#ffca28')).join('')+[34,48,62,76,90].map(y=>c0(16,y,3.4,'#fff')+c0(26,y,3.4,'#fff')+r0(94,y-3,14,7,'#fff',1)).join(''),
    chapeu_palha: path('M32 70q0-48 28-48t28 48z','#f2cf7a')+ellipse(60,74,54,15,'#f2cf7a')+p0('M32 62h56v10q-28 8-56 0z','#ef5350'),
    quadrilha: fundo('#34457a','#8a6a48')+em(0,-8,1,lin('M4 18q56 24 112 0','#ffe082',3)+[[14,22],[33,28],[52,30],[71,29],[90,24]].map(([x,y],i)=>p0(`M${x} ${y}h14v18l-7-6-7 6z`,['#ef5350','#ffca28','#42a5f5','#66bb6a','#ab47bc'][i])).join(''))+gente('Bia',{x:36,y:44,s:.86,boca:'rindo',b2:[[18,24],[24,14]],depois:hat.palha()})+gente('Caio',{x:84,y:44,s:.86,boca:'rindo',b1:[[-18,24],[-24,14]],depois:hat.palha()}),
    mascara_carnaval: path('M8 46q26-18 52-2 26-16 52 2-2 40-28 40-16 0-24-16-8 16-24 16Q10 86 8 46z','#ab47bc')+e0(36,60,13,9,'#fff',-8)+e0(84,60,13,9,'#fff',8)+path('M24 42Q14 14 28 4q10 14 10 34z','#ffca28')+path('M96 42q10-28-4-38-10 14-10 34z','#66bb6a')+path('M52 42q-4-26 8-38 12 12 8 38z','#ef5350')+lin('M12 66q24-24 48 0 24-24 48 0','#ffe082',3),
    carnaval: fundo('#ffe3f0','#f8bbd0')+gente('Ana',{y:34,s:1,boca:'rindo',b1:[[-20,14],[-24,0]],b2:[[20,14],[24,0]]})+[[14,20,'#ef5350'],[30,46,'#42a5f5'],[98,20,'#ffca28'],[104,56,'#66bb6a'],[16,72,'#ab47bc'],[86,86,'#ef5350'],[24,96,'#ffca28'],[70,10,'#66bb6a']].map(([x,y,c])=>c0(x,y,4,c)).join('')+lin('M100 74q-10 8 0 14t0 14','#ef5350',4)+lin('M20 104q8-8 16 0','#42a5f5',4),
    ovo_pascoa: path('M60 6q34 24 34 62 0 44-34 44T26 68Q26 30 60 6z','#8a4b2a')+p0('M27 62q8-8 16 0t16 0 18 0 16 0l1 14q-8 8-17 0t-17 0-17 0-16 0z','#ffca28')+c0(48,36,5,'#f06292')+c0(70,36,5,'#64b5f6')+c0(46,94,5,'#64b5f6')+c0(72,96,5,'#f06292')+brilho(42,40,4,12,18),
    arvore_natal: rect(52,96,16,16,'#8a5630',2)+path('M60 14L16 98h88z','#43a047')+p0('M60 14l22 42q-22 12-44 0z','#66bb6a')+[[48,56,'#ef5350'],[70,64,'#ffca28'],[40,82,'#42a5f5'],[62,86,'#ef5350'],[84,86,'#ab47bc']].map(([x,y,c])=>circle(x,y,6.5,c)).join('')+em(41,-8,.32,F.estrela),
    gorro_natal: path('M18 82Q26 20 74 18q30 6 32 40-14-14-26-8 8 14 12 32z','#ef5350')+circle(104,64,11,'#fff')+rect(10,80,92,20,'#ffffff',10),
    fogos: r0(1,1,118,118,'#2c3a6b',18)+[[36,40,'#ffca28',20],[84,34,'#ef5350',22],[64,80,'#4fc3f7',20]].map(([x,y,c,r])=>[0,1,2,3,4,5,6,7,8,9].map(i=>{const a=i*.628;return lin(`M${x+6*Math.cos(a)} ${y+6*Math.sin(a)}L${x+r*Math.cos(a)} ${y+r*Math.sin(a)}`,c,3.4)+c0(x+(r+4)*Math.cos(a),y+(r+4)*Math.sin(a),2,'#fff');}).join('')).join(''),
    aniversario: sala('#fff3d9')+em(0,-4,1,lin('M4 10q56 20 112 0','#90a4ae',2)+[[16,14],[40,18],[64,18],[88,14]].map(([x,y],i)=>p0(`M${x} ${y}h14l-7 14z`,['#ef5350','#ffca28','#42a5f5','#66bb6a'][i])).join(''))+gente('Léo',{x:60,y:42,s:.95,boca:'rindo',semPernas:1})+em(34,62,.44,F.bolo),
    folia_mae: gente('Mamãe',{x:40,y:24,s:1.05,boca:'rindo',b2:[[18,34],[28,32]]})+gente('Bia',{x:90,y:48,s:.82,boca:'rindo',b1:[[-14,24],[-22,14]]})+em(52,26,.3,F.flor),
    folia_pai: gente('Papai',{x:40,y:24,s:1.05,boca:'rindo',b2:[[18,34],[28,32]]})+gente('Caio',{x:90,y:48,s:.82,boca:'rindo',b1:[[-14,24],[-22,14]]})+em(52,28,.3,F.presente),
    festa_escola: fundo()+em(4,20,.72,F.escada?rect(10,40,100,74,'#ffe0b2',3)+path('M4 44l56-32 56 32z','#ef6c57')+janelas([22,86],[56],16,18)+rect(48,70,24,44,'#a1663a',2):'')+lin('M4 14q56 20 112 0','#90a4ae',2)+[[16,17],[40,22],[64,22],[88,17]].map(([x,y],i)=>p0(`M${x} ${y}h14l-7 14z`,['#ef5350','#ffca28','#42a5f5','#66bb6a'][i])).join('')+gente('_professora',{x:92,y:56,s:.66,b2:[[18,24],[22,10]]}),
    /* folclore: seres das histórias */
    saci: gente('Caio',{x:60,y:34,s:1.02,boca:'rindo',b1:[[-20,30],[-10,36]],p1:[[-2,60],[0,72]],p2:[[-2,60],[0,72]],depois:path('M-16 -6Q-14 -24 6 -26q16-2 20 8-12-4-10 12-16-6-32 0z','#ef5350')})+lin('M22 112q38-14 76 0M34 102q26-8 52 0','#b0bec5',4),
    curupira: gente('Nina',{x:60,y:36,s:1.02,boca:'rindo',depois:path('M-17 0Q-24 -14 -14 -24q2 6 6 6-2-12 8-20 2 10 8 16 4-4 4-10 14 14 6 32-16-16-35 0z','#ff7043')+p0('M-18 78l12-6v8zM18 78L6 72v8z','#c98a5c')})+em(6,82,.24,F.folha)+em(88,80,.24,F.folha),
    iara: r0(1,1,118,118,'#d3f0ff',18)+p0('M1 74q15-8 30 0t30 0 30 0 28 0v27q0 18-18 18H19Q1 119 1 101z','#4fc3f7')+path('M62 60q30 12 26 40 14 4 18 14-18 4-24-6-10 6-22 2 14-10 6-22-14-2-20-22z','#26a69a')+gente('Nina',{x:52,y:32,s:1,semPernas:1,b2:[[18,30],[26,18]]})+lin('M8 92q10-6 20 0t20 0','#e1f5fe',4),
    boitata: noite('#2e4a3a')+tubo('M12 98Q30 62 52 84T88 62t-8-34','#ff9f43',15)+lin('M16 94Q32 66 52 86T86 62t-8-30','#ffe082',5)+ellipse(82,28,15,12,'#ff7043')+olho(77,25,4)+olho(89,25,4)+chama(76,-4,.4)+chama(34,56,.5)+chama(90,44,.4),
    mula: noite('#2e4a3a')+path('M22 58q30-14 60 0l14-12 6 26-16 8v32H74V86H42v26H30V84Q14 76 22 58z','#8a5630')+chama(74,8,1.05)+lin('M22 62q-14 6-10 26','#5d3a1c',6),
    bumba: path('M14 50q46-34 92 0l4 48q-50 20-100 0z','#33343c')+[[34,60,'#ef5350'],[60,52,'#ffca28'],[86,60,'#42a5f5'],[46,82,'#66bb6a'],[74,82,'#f06292']].map(([x,y,c])=>em(x-12,y-12,.2,F.flor)+c0(x,y,4,c)).join('')+lin('M12 98q8 8 16 0t16 4 16 0 16 0 16-2 16-2','#ffca28',5)+path('M36 34Q18 30 16 12q12 10 24 8h40q12 2 24-8-2 18-20 22-8 16-24 16T36 34z','#33343c')+olho(50,32,4)+olho(70,32,4)+path('M60 14l4 7h-8z','#ffca28')+c0(60,44,4,'#f8bbd0'),
    parlenda: gente('Bia',{x:28,y:44,s:.85,boca:'o'})+gente('Léo',{x:92,y:44,s:.85,boca:'o'})+path('M36 6h48q8 0 8 8v14q0 8-8 8H36q-8 0-8-8V14q0-8 8-8z','#fff')+lin('M46 26V13l12-2v13M66 26V13l10-2','#ab47bc',3.4)+c0(43,26,4,'#ab47bc')+c0(55,24,4,'#ab47bc')+c0(63,26,4,'#ab47bc'),
    adivinha: gente('Nina',{x:34,y:36,s:1,b2:[[16,26],[8,12]]})+path('M66 8h36q10 0 10 10v28q0 10-10 10H82L68 68V56h-2q-10 0-10-10V18q0-10 10-10z','#fff')+txt(84,44,34,'?','#ab47bc'),
    capoeira: fundo('#fff3d9','#e9cf9f')+gente('Caio',{x:40,y:32,s:.9,b1:[[-20,30],[-26,40]],b2:[[16,32],[22,24]],p1:[[-8,58],[-12,74]],p2:[[18,42],[40,30]]})+gente('Ana',{x:92,y:50,s:.8,b1:[[-16,20],[-8,8]],p1:[[-14,54],[-20,66]],p2:[[10,56],[16,68]]}),
    berimbau: `<path d="M86 6Q22 40 30 114" fill="none" stroke="#a1663a" stroke-width="8"/>`+lin('M86 6L30 114','#90a4ae',2.6)+circle(46,82,18,'#c97b3a')+c0(52,86,9,'#7a4a28')+tubo('M74 58l24 22','#c08a5a',4)+rect(92,78,16,20,'#ffca28',5),
    samba: em(6,30,.75,F.tambor)+tubo('M88 60l14 40','#c08a5a',6)+circle(82,38,24,'#ffe082')+c0(82,38,16,'#fff')+[0,1,2,3,4].map(i=>c0(82+22*Math.cos(i*1.256),38+22*Math.sin(i*1.256),4,'#b0bec5')).join('')
  });

  /* ================= Povos indígenas: casas, saberes e objetos ================= */
  A({
    oca: path('M8 106q0-82 52-90 52 8 52 90z','#d9a94e')+lin('M24 104q4-56 36-86M42 104q2-50 18-86M78 104q-2-50-18-86M96 104q-4-56-36-86','#a97a2c',3)+path('M48 106V78q12-14 24 0v28z','#5d3a1c'),
    aldeia: fundo('#dff3ff','#c9b27a',70)+em(2,18,.52,F.floresta)+em(60,14,.46,F.floresta),
    cesto: path('M14 46h92l-12 58q-2 6-8 6H34q-6 0-8-6z','#d9a066')+lin('M22 62l76 0M25 78h70M28 94h64','#a1663a',4)+[30,46,62,78,94].map((x,i)=>lin(`M${x} 48L${x-(x-60)*.18} 108`,'#c0563f',4)).join('')+ellipse(60,46,48,10,'#e8bd85')+e0(60,46,38,6,'#8a5630'),
    mandioca: path('M60 34q22 8 20 44-4 24-18 34Q46 98 42 76q0-34 18-42z','#a1663a')+path('M34 44q-16 14-22 46 18-6 30-28z','#a1663a')+path('M86 44q18 14 22 46-18-6-30-26z','#8a5630')+tubo('M60 36V10','#7a4a28',7)+em(38,-14,.34,F.folha)+em(56,-10,.3,F.folha),
    canoa: path('M4 70q56 24 112 0-6 32-26 32H30Q10 102 4 70z','#a1663a')+p0('M12 74q48 18 96 0l-4 8q-44 14-88 0z','#7a4a28')+tubo('M84 20L62 78','#c08a5a',5)+path('M86 4l12 6-10 22-10-5z','#c08a5a')+lin('M4 110q14-8 28 0t28 0 28 0 28 0','#4fc3f7',5),
    rede_dormir: tubo('M12 8v104M108 8v104','#8a5630',9)+path('M14 32q46 62 92 0l-4 22q-42 56-84 0z','#ef6c57')+lin('M20 46q40 52 80 0','#ffe082',5)+lin('M18 62l4 14M36 82l2 14M60 90v14M84 82l-2 14M102 62l-4 14','#ffe082',3),
    familia_indigena: null,
    pintura_corporal: r0(10,10,100,100,'#f3d7b0',12)+lin('M20 34l16-14 16 14 16-14 16 14 16-14M20 54l16-14 16 14 16-14 16 14 16-14','#33343c',5)+lin('M20 72h80M20 98h80','#c0392b',5)+[28,46,64,82].map(x=>path(`M${x} 78h10v14h-10z`,'#33343c')).join(''),
    pintura_rupestre: path('M6 24q30-20 62-12 36-4 46 22 4 40-8 66-50 18-96 2Q-2 60 6 24z','#d9b48a')+p0('M22 56q16-10 34 0l10-12 4 4-6 14v22h-6V70H36v14h-6V68z','#a8452c')+lin('M82 40v24M82 48l-10 8M82 48l12-8M82 64l-8 16M82 64l8 16','#a8452c',4)+c0(82,35,5,'#a8452c')+lin('M96 28v52','#a8452c',3)+c0(32,32,4,'#a8452c')
  });
  delete F.familia_indigena;
  F.aldeia = fundo('#dff3ff','#dcc58c',62)+em(-6,8,.5,F.floresta)+em(72,8,.5,F.floresta)+em(6,46,.46,F.oca)+em(60,46,.46,F.oca)+em(34,66,.4,F.oca);

  /* ================= Símbolos da História do Brasil ================= */
  const vela = (d,c='#ffffff') => path(d,c);
  const mar = (y=92) => p0(`M1 ${y}q10-7 20 0t20 0 20 0 20 0 20 0 18-2v11q0 18-18 18H19Q1 119 1 101z`,'#4fa8dc')+lin(`M12 ${y+13}q8-5 16 0t16 0M70 ${y+15}q8-5 16 0t16 0`,'#bfe6ff',3);
  const estrelas = () => { const s=[[78,82,.9],[45,73,1],[48,60,.8],[60,53,.7],[43,66,.6],[74,62,.8],[70,72,.7],[66,80,.8],[56,78,.9],[60,68,.8],[52,70,.6],[80,72,.6],[64,87,.7],[54,86,.6]]; return s.map(([x,y,r])=>c0(x,y,r*1.5,'#fff')).join(''); };
  A({
    bandeira_brasil: rect(4,24,112,78.4,'#2e9e4f',3)+p0('M60 33.5L106.5 63.2 60 93 13.5 63.2z','#ffd21f')+c0(60,63.2,19.6,'#2f5fc4')+p0('M41.3 57.4q20-3.4 37 12.4l-1.6 3.6q-15-15-36.2-12z','#ffffff')+[[52,52],[64,51],[72,59],[47,69],[53,74],[60,78],[67,76],[58,68],[63,71],[70,72],[49,64]].map(([x,y])=>c0(x,y,1.25,'#fff')).join(''),
    bandeira_mastro: tubo('M20 6v108','#b0bec5',5)+em(20,2,.8,rect(4,8,112,78.4,'#2e9e4f',3)+p0('M60 17.5L106.5 47.2 60 77 13.5 47.2z','#ffd21f')+c0(60,47.2,19.6,'#2f5fc4')+p0('M41.3 41.4q20-3.4 37 12.4l-1.6 3.6q-15-15-36.2-12z','#ffffff')),
    hino: rect(16,8,88,104,'#ffffff',4)+[28,58,88].map(y=>[0,1,2,3].map(i=>lin(`M24 ${y+i*5}h72`,'#b0bec5',1.6)).join('')).join('')+[[36,38],[56,33],[78,36],[42,68],[66,63],[84,66],[38,98],[62,93],[80,98]].map(([x,y])=>e0(x,y,5,3.8,'#33434f',-20)+lin(`M${x+4.4} ${y}v-16`,'#33434f',2.6)).join(''),
    brasao: path('M60 6l10 20 22-6-6 22 20 10-20 10 6 22-22-6-10 20-10-20-22 6 6-22-20-10 20-10-6-22 22 6z','#66bb6a')+em(24,16,.6,F.estrela)+circle(60,54,14,'#3f6fd0')+[[60,48],[54,55],[66,55],[60,62]].map(([x,y])=>c0(x,y,2,'#fff')).join('')+path('M28 96q32 14 64 0v14q-32 12-64 0z','#5c9ded'),
    selo_nacional: circle(60,60,50,'#e9edf0')+`<circle cx="60" cy="60" r="38" fill="none" stroke="#90a4ae" stroke-width="3"/>`+c0(60,60,34,'#5c9ded')+p0('M28 52q34-6 63 18l-3 8Q60 54 26 60z','#fff')+estrelas(),
    caravela: r0(1,1,118,118,'#e3f4ff',18)+mar(94)+tubo('M44 80V14M80 80V26','#8a5630',5)+vela('M48 18q30 18 26 48H48z')+vela('M84 28q24 14 22 40H84z')+vela('M40 24Q18 40 16 66h24z')+p0('M55 38h6v-6h5v6h6v5h-6v8h-5v-8h-6z','#ef5350')+path('M8 66h16l6 10h62l4-12h16l-12 34H26z','#a1663a')+lin('M24 84h72','#e0b64c',3),
    caravelas: r0(1,1,118,118,'#e3f4ff',18)+em(-2,2,.52,''),
    astrolabio: `<circle cx="60" cy="16" r="9" fill="none" stroke="#c98a1c" stroke-width="5"/>`+circle(60,68,45,'#e0b64c')+c0(60,68,34,'#fff3c4')+[0,30,60,90,120,150].map(a=>{const k=a*Math.PI/180;return lin(`M${60-44*Math.cos(k)} ${68-44*Math.sin(k)}L${60-36*Math.cos(k)} ${68-36*Math.sin(k)}M${60+36*Math.cos(k)} ${68+36*Math.sin(k)}L${60+44*Math.cos(k)} ${68+44*Math.sin(k)}`,'#8a5a10',3);}).join('')+tubo('M34 94l52-52','#c98a1c',6)+c0(60,68,6,'#8a5a10')+lin('M60 36v64M28 68h64','#e0b64c',2),
    especiarias: path('M10 60h30l4 46H6z','#d9a066')+e0(25,60,16,6,'#c0392b')+path('M46 52h32l4 54H42z','#e8bd85')+e0(62,52,17,6,'#33343c')+path('M86 60h28l4 46H82z','#d9a066')+e0(100,60,15,6,'#e8a31c')+tubo('M30 20l24 12M34 34l22-14','#8a4b2a',6)+em(74,6,.32,F.folha),
    pau_brasil: tubo('M60 112V56','#a8452c',15)+tubo('M60 64L36 42M60 58l24-20','#a8452c',8)+circle(34,36,22,'#66bb6a')+circle(86,34,22,'#66bb6a')+circle(60,22,22,'#7ccf80')+[[30,30],[84,28],[60,16],[46,42],[76,44]].map(([x,y])=>c0(x,y,4,'#ffca28')).join('')+p0('M58 82h8v18h-8z','#ef6c57'),
    toras: [[34,88],[86,88],[60,56]].map(([x,y])=>circle(x,y,25,'#a8452c')+c0(x,y,17,'#ef8f6b')+c0(x,y,9,'#d84a2b')).join(''),
    engenho: fundo('#e8f6ff','#c5e8b7',84)+rect(10,52,62,44,'#fff3d9',2)+path('M4 56l37-26 37 26z','#d8694a')+janelas([20,50],[64],12,14,'#a1663a')+rect(56,16,12,28,'#c97b5a',2)+fumaca(52,-16,.7)+`<circle cx="92" cy="78" r="20" fill="none" stroke="#8a5630" stroke-width="6"/>`+[0,45,90,135].map(a=>{const k=a*Math.PI/180;return lin(`M${92-20*Math.cos(k)} ${78-20*Math.sin(k)}L${92+20*Math.cos(k)} ${78+20*Math.sin(k)}`,'#8a5630',4);}).join('')+p0('M70 98h48v6H70z','#4fc3f7'),
    canavial: fundo()+[10,28,46,64,82].map((x,i)=>em(x-6,18+(i%2)*8,.62,F.cana)).join(''),
    cafezal: fundo('#e8f6ff','#b98a5a',56)+[[22,64],[60,62],[98,64],[40,90],[80,90]].map(([x,y])=>circle(x,y,17,'#4caf50')+[[-7,-4],[5,-7],[0,5],[9,4],[-6,8]].map(([a,b])=>c0(x+a,y+b,2.8,'#e53935')).join('')).join(''),
    ouro: em(-2,34,.62,path('M14 80l16-34h60l16 34z','#ffca28')+p0('M30 46h60l-6 10H36z','#ffe082'))+em(48,34,.62,path('M14 80l16-34h60l16 34z','#ffca28')+p0('M30 46h60l-6 10H36z','#ffe082'))+em(24,0,.62,path('M14 80l16-34h60l16 34z','#ffd54f')+p0('M30 46h60l-6 10H36z','#fff3c4'))+em(82,2,.24,F.estrela),
    bateia: ellipse(60,62,54,30,'#a1663a')+e0(60,58,44,22,'#c08a5a')+e0(60,64,34,14,'#7fc7e8')+[[48,62],[60,68],[70,60],[58,58],[78,66]].map(([x,y])=>c0(x,y,3.6,'#ffca28')).join('')+lin('M20 104q10-6 20 0t20 0 20 0 20 0','#4fc3f7',5),
    tropa: fundo('#fff3d9','#c5e8b7')+path('M20 60q28-10 52 0l14-14 14 6-2 12-12 2-6 14v24h-8V82H36v22h-8V80q-12-6-8-20z','#8a5630')+rect(30,46,16,24,'#e0b64c',4)+rect(48,46,16,24,'#d9a066',4)+olho(92,52,2.6)+lin('M20 64q-8 6-6 18','#5d3a1c',5),
    maria_fumaca: rect(8,36,36,44,'#c0392b',4)+r0(16,44,20,16,'#b3e5fc',2)+rect(4,28,44,10,'#33434f',3)+rect(42,48,58,32,'#455a64',12)+rect(80,24,14,26,'#33434f',3)+fumaca(66,-20,.95)+p0('M98 80l16 14H92z','#c0392b')+[20,46,70].map(x=>circle(x,90,12,'#90a4ae')+c0(x,90,4,'#33434f')).join('')+tubo('M20 90h50','#c0392b',4)+lin('M2 106h116','#78909c',5)+circle(98,62,7,'#ffe082'),
    navio_vapor: r0(1,1,118,118,'#e3f4ff',18)+mar(92)+rect(40,18,14,34,'#ef5350',2)+rect(64,18,14,34,'#ef5350',2)+r0(40,18,14,8,'#33434f')+r0(64,18,14,8,'#33434f')+fumaca(34,-20,.7)+rect(26,50,70,18,'#ffffff',2)+janelas([32,46,60,74],[55],8,8,'#90caf9')+path('M6 66h108l-14 32H20z','#455a64')+r0(12,74,96,5,'#ef5350'),
    fabrica: rect(6,56,108,54,'#e08a5a',2)+path('M6 58V38l24 18V38l24 18V38l24 18v2z','#b85c38')+rect(84,12,14,46,'#c97b5a',2)+rect(100,24,12,34,'#c97b5a',2)+fumaca(78,-26,.8)+janelas([16,36,56],[68],12,12)+rect(80,76,22,34,'#6d4425',2),
    nau: r0(1,1,118,118,'#e3f4ff',18)+mar(94)+tubo('M34 80V26M62 80V14M90 80V26','#8a5630',5)+vela('M20 30h28q6 13 0 26H20q6-13 0-26z')+vela('M46 18h32q7 17 0 34H46q7-17 0-34z')+vela('M76 30h28q6 13 0 26H76q6-13 0-26z')+path('M8 62h14l5 12h66l4-14h15l-11 38H26z','#a1663a')+lin('M23 84h80','#e0b64c',3)+[[44,68],[62,68],[80,68]].map(([x,y])=>r0(x-6,y-8,12,12,'#c98d4b',3)).join(''),
    porto_antigo: r0(1,1,118,118,'#e3f4ff',18)+mar(92)+em(22,14,.78,`<g>${tubo('M34 80V26M62 80V14M90 80V26','#8a5630',5)}${vela('M20 30h28q6 13 0 26H20q6-13 0-26z')}${vela('M46 18h32q7 17 0 34H46q7-17 0-34z')}${vela('M76 30h28q6 13 0 26H76q6-13 0-26z')}${path('M8 62h14l5 12h66l4-14h15l-11 38H26z','#a1663a')}</g>`)+p0('M1 84h34v35H19Q1 119 1 101z','#c9a26b')+lin('M8 96h27M8 108h27','#a07a45',3)+rect(5,68,15,16,'#c98d4b',3)+rect(20,72,12,12,'#b5794a',3),
    moenda: rect(12,96,96,14,'#8a5630',4)+rect(14,16,92,12,'#a1663a',4)+r0(16,26,8,72,'#8a5630')+r0(96,26,8,72,'#8a5630')+[36,60,84].map((x,i)=>rect(x-11,30,22,64,i===1?'#d9a066':'#c98d4b',5)+lin(`M${x-5} 38v48M${x+3} 38v48`,'#8a5630',2)).join('')+tubo('M4 66L46 60M4 74L46 66','#7cb342',5)+tubo('M74 62L116 56','#c5d86d',4)+p0('M58 98q-4 8 2 8t2-8z','#dce775'),
    computador_mesa: rect(26,10,68,48,'#455a64',6)+r0(32,16,56,36,'#81d4fa',2)+lin('M38 24h28M38 32h38M38 40h20','#ffffff',3)+r0(54,58,12,10,'#78909c')+r0(42,67,36,6,'#90a4ae',3)+rect(12,80,78,26,'#cfd8dc',5)+[86,93].map(y=>[18,27,36,45,54,63,72,80].map(x=>r0(x,y,6,5,'#607d8b',1)).join('')).join('')+r0(34,100,34,4,'#607d8b',1)+ellipse(104,94,8,12,'#cfd8dc')+lin('M104 84v7','#607d8b',2),
    corrente: [[24,72],[96,72]].map(([x,y])=>['#546e7a:12','#90a4ae:7'].map(t=>{ const [c,w]=t.split(':'); return `<ellipse cx="${x}" cy="${y}" rx="17" ry="21" fill="none" stroke="${c}" stroke-width="${w}"/>`; }).join('')).join('')+[[48,46],[60,42],[72,46]].map(([x,y],i)=>['#546e7a:9','#b0bec5:4.5'].map(t=>{ const [c,w]=t.split(':'); return `<ellipse cx="${x}" cy="${y}" rx="9" ry="5.5" fill="none" stroke="${c}" stroke-width="${w}" transform="rotate(${[-28,0,28][i]} ${x} ${y})"/>`; }).join('')).join(''),
    corrente_quebrada: [[24,84],[96,84]].map(([x,y],i)=>`<g transform="rotate(${i?-38:38} ${x} ${y})"><ellipse cx="${x}" cy="${y}" rx="19" ry="12" fill="none" stroke="#546e7a" stroke-width="10"/><ellipse cx="${x}" cy="${y}" rx="19" ry="12" fill="none" stroke="#90a4ae" stroke-width="6"/></g>`).join('')+lin('M42 66q4-14 12-14M78 66q-4-14-12-14','#546e7a',9)+lin('M42 66q4-14 12-14M78 66q-4-14-12-14','#90a4ae',5.5)+lin('M60 60v-8M50 40l-6-8M70 40l6-8','#ffca28',4)+em(16,2,.34,F['pássaro'])+em(64,-2,.4,F['pombo']),
    quilombo: fundo('#e3f4ff','#c5e8b7',66)+p0('M1 66L30 34l24 26 22-30 43 40z','#8fbf7f')+[[18,62],[78,60],[48,74]].map(([x,y])=>em(x-14,y-10,.32,rect(20,54,80,54,'#d9a066',2)+path('M8 58l52-44 52 44z','#e0b64c')+rect(48,74,24,34,'#6d4425',2))).join('')+em(8,86,.24,F.milho)+em(92,88,.24,F.mandioca),
    urna: rect(20,30,80,76,'#cfd8dc',7)+r0(28,40,40,40,'#64b5f6',3)+`<g transform="translate(48 62) scale(.7)">${c0(0,-6,8,'#fff')+p0('M-14 18q0-16 14-16t14 16z','#fff')}</g>`+[0,1,2,3].map(j=>[0,1,2].map(i=>r0(74+i*8,42+j*9,6,6,'#546e7a',1)).join('')).join('')+r0(74,84,22,8,'#43a047',2)+r0(28,88,40,8,'#90a4ae',2),
    urna_voto: rect(18,48,84,60,'#5c9ded',5)+r0(40,56,40,6,'#1a3f7a',3)+path('M44 16h32v42H44z','#fff')+lin('M52 32l6 7 12-14','#43a047',5)+r0(38,57,44,6,'#1a3f7a',3),
    panfleto: `<g transform="rotate(-8 60 60)">${rect(18,10,70,92,'#fff6da',2)+r0(28,20,50,10,'#c0392b',1)+linhas(28,42,50,5,'#a1887f',10)}</g><g transform="rotate(10 70 70)">${rect(44,34,62,76,'#fffdf5',2)+r0(52,42,46,9,'#c0392b',1)+linhas(52,62,46,4,'#a1887f',10)}</g>`,
    bandeira_minas: rect(6,24,108,76,'#ffffff',3)+`<path d="M60 38L84 80H36z" fill="#e53935" stroke="#b71c1c" stroke-width="2"/>`,
    carteira_trabalho: rect(24,8,72,104,'#1f4e9c',5)+circle(60,40,15,'#ffca28')+c0(60,40,8,'#1f4e9c')+lin('M38 70h44M44 82h32M50 94h20','#ffe082',4.5),
    palacio: r0(1,1,118,118,'#e3f4ff',18)+p0('M1 92h118v9q0 18-18 18H19Q1 119 1 101z','#c5e8b7')+rect(8,46,104,52,'#fff3d9',2)+path('M36 46l24-20 24 20z','#e0b64c')+janelas([16,30,82,96],[54,74],8,12)+[46,55,64,73].map(x=>r0(x-3,48,5,48,'#e8d3ad')).join('')+tubo('M60 26V8','#90a4ae',3)+p0('M61 8h18v11H61z','#2e9e4f'),
    congresso: r0(1,1,118,118,'#e3f4ff',18)+p0('M1 88h118v13q0 18-18 18H19Q1 119 1 101z','#c5e8b7')+rect(6,74,108,16,'#ffffff',2)+path('M12 74q16-20 32 0z','#ffffff')+path('M78 60h34q-4 14-17 14T78 60z','#ffffff')+rect(50,16,10,58,'#eceff1',1)+rect(64,16,10,58,'#eceff1',1)+r0(58,40,8,5,'#cfd8dc')+p0('M20 100h80v7H20z','#90caf9'),
    forte: fundo('#e3f4ff','#e9cf9f')+path('M10 96V48h12v8h12v-8h12v8h12v-8h12v8h12v-8h12v8h12v-8h0v48z','#d9b48a')+path('M48 96V74q12-14 24 0v22z','#6d4425')+janelas([22,86],[66],10,12,'#8a6a48')+tubo('M60 48V14','#8a5630',4)+path('M62 14h28l-8 9 8 9H62z','#ef6c57'),
    moinho: fundo('#e3f4ff','#c5e8b7')+path('M44 98l6-52h20l6 52z','#fff3d9')+path('M46 48q14-24 28 0z','#c0563f')+[45,135,225,315].map(a=>`<g transform="rotate(${a} 60 44)">${lin('M60 44V8','#8a5630',4)+rect(61,8,12,26,'#fff',1)}</g>`).join('')+c0(60,44,5,'#8a5630')+rect(54,80,12,18,'#6d4425',2),
    missao: F.igreja, coroa_real: F.coroa, espada: `<g transform="rotate(38 60 60)">${path('M54 82V16l6-12 6 12v66z','#dfe7ec')+lin('M60 14v64','#90a4ae',2)+rect(40,80,40,8,'#ffca28',3)+rect(55,88,10,20,'#8a4b2a',3)+circle(60,111,6,'#ffca28')}</g>`,
    boiada: null, gado: null,
    comercio_rua: null, moeda_antiga: circle(60,60,48,'#e0b64c')+`<circle cx="60" cy="60" r="38" fill="none" stroke="#a97a1c" stroke-width="3"/>`+em(26,22,.56,F.coroa),
    microfone_radio: F.microfone, fogueira_antiga: noite('#5d4a3a')+chama(38,42,1.2)+tubo('M36 98l48-10M40 88l46 12','#8a5630',7),
    povo: fundo('#fff3d6','#e2c58f')+gente('_operaria',{x:24,y:34,s:.8})+gente('Vovô',{x:98,y:34,s:.8})+gente('Caio',{x:44,y:42,s:.8})+gente('_professora',{x:78,y:42,s:.8}),
    trabalhadores: fundo('#e8eaf6','#cfd8dc')+gente('_operaria',{x:26,y:36,s:.84,depois:hat.obra('#42a5f5')})+gente('_pedreiro',{x:60,y:30,s:.9,depois:colete('#ff9f43')+hat.obra('#ffca28')})+gente('_professora',{x:96,y:36,s:.84}),
    greve: fundo('#e8eaf6','#cfd8dc')+[['Tia',24],['Papai',60],['Mamãe',96]].map(([q,x],i)=>gente(q,{x,y:46-(i%2)*4,s:.78,boca:'o',b2:[[16,8],[14,-14]]})+rect(x-2,8+(i%2?-4:0),30,20,['#ffca28','#66bb6a','#64b5f6'][i],3)+tubo(`M${x+12} ${28+(i%2?-4:0)}v12`,'#8a5630',3)).join('')
  });
  F.escambo = em(0,30,.5,F.toras)+em(62,34,.44,F.espelho)+lin('M42 20q18-14 36 0m-8-6l9 6-8 7M78 104q-18 12-36 0m8 6l-9-6 8-7','#43a047',4.5);
  F.imigrantes = fundo('#e3f4ff','#e9cf9f')+em(56,0,.56,F.navio_vapor.replace(/^<rect[^>]*>/,''))+gente('Tio',{x:24,y:38,s:.82})+gente('Davi',{x:52,y:58,s:.62})+gente('_costureira',{x:80,y:42,s:.78,depois:''})+rect(92,88,22,18,'#a1663a',3)+lin('M99 88v-5h8v5','#6d4425',3);
  F.caravelas = r0(1,1,118,118,'#e3f4ff',18)+mar(96)+[[-4,30,.62],[50,6,.44],[70,44,.5]].map(([x,y,s])=>em(x,y,s,F.caravela.replace(/^<rect[^>]*>/,'').replace(mar(94),''))).join('');
  for (const k of ['boiada','gado','comercio_rua']) delete F[k];

  /* ================= Longe no tempo ================= */
  A({
    nomades: fundo('#fff3d9','#d9c58a')+path('M66 96L88 40l24 56z','#c9945a')+lin('M84 38l6-10M92 38l-6-10','#6d4425',4)+path('M82 96l6-26 8 26z','#6d4425')+em(10,14,1,'')+gente('Papai',{x:28,y:40,s:.84,b2:[[18,30],[22,20]]})+tubo('M50 34v66','#8a5630',4),
    caca_coleta: fundo('#e3f4ff','#c5e8b7')+em(56,16,.62,F['árvore'])+gente('Tia',{x:32,y:32,s:.95,b2:[[18,24],[30,16]]})+em(36,80,.32,F.cesto),
    agricultura: fundo('#e3f4ff','#a9784c',70)+[[14,60],[40,60],[66,60],[92,60]].map(([x,y])=>em(x-8,y,.26,F.milho)).join('')+[[26,86],[54,86],[82,86]].map(([x,y])=>em(x-8,y,.26,F.broto)).join('')+solzinho(98,22,10),
    pastoreio: fundo()+gente('Papai',{x:26,y:32,s:.9,b2:[[18,30],[22,20]]})+tubo('M48 26v70','#8a5630',4)+em(56,44,.34,F.ovelha)+em(80,58,.34,F.ovelha)+em(56,76,.3,F.ovelha),
    machado_pedra: tubo('M40 110L74 30','#a1663a',10)+path('M52 26q10-20 34-16 22 6 20 24-20 12-42 8z','#90a4ae')+lin('M58 40l20-14M62 48l18-18','#e0b64c',5),
    cidade_antiga: fundo('#fff3d9','#d9c58a')+rect(12,50,30,46,'#e0b07a',2)+rect(46,34,34,62,'#d9a066',2)+rect(84,54,26,42,'#e0b07a',2)+janelas([18,30,52,66,90],[60],7,9,'#8a5630')+rect(56,78,14,18,'#6d4425',2),
    papiro: path('M14 18q-6-8 4-10h72q10 2 6 12v76q8 2 6 10-4 6-14 4H28q-12-2-8-14z','#ecd59b')+lin('M32 28q6-6 10 0t10 0M62 26h16M32 44h10l4-6 4 6h10M66 40v8M76 40v8M32 62q8 8 16 0M58 58l8 8 8-8M32 80h46','#8a5a2c',3.6),
    placa_argila: path('M16 20q44-12 88 0 6 40 0 80-44 12-88 0-6-40 0-80z','#d18a5a')+[30,48,66,84].map((y,j)=>[28,44,60,76].map((x,i)=>p0(`M${x} ${y}l9-${3+(i+j)%3} -2 9z`,'#8a4b2a')+lin(`M${x+7} ${y+2}h6`,'#8a4b2a',2.4)).join('')).join(''),
    prensa: rect(14,96,92,12,'#8a5630',3)+rect(20,14,12,84,'#a1663a',2)+rect(88,14,12,84,'#a1663a',2)+rect(14,8,92,12,'#a1663a',3)+tubo('M60 20v24','#90a4ae',8)+tubo('M60 36l40 14','#8a5630',5)+rect(38,44,44,12,'#78909c',2)+rect(34,78,52,18,'#c08a5a',2)+r0(40,70,40,8,'#fff',1),
    telegrafo: rect(10,78,100,24,'#a1663a',5)+rect(24,62,20,18,'#ffca28',3)+tubo('M26 56l70-6','#e0b64c',6)+circle(94,48,10,'#33434f')+rect(76,64,14,16,'#ffca28',3)+lin('M22 30h4M34 30h16M58 30h4M70 30h16M94 30h4','#546e7a',6),
    antena: lin('M38 112L60 30 82 112M46 84h28M50 66h20M42 98l32-14M78 98L46 84','#78909c',4.5)+c0(60,28,6,'#ef5350')+lin('M42 40a22 22 0 0 1 0-26M78 40a22 22 0 0 0 0-26M30 48a36 36 0 0 1 0-42M90 48a36 36 0 0 0 0-42','#42a5f5',4),
    internet: circle(60,62,36,'#64b5f6')+lin('M24 62h72M60 26v72M60 26q-26 36 0 72M60 26q26 36 0 72M30 44h60M30 80h60','#e3f2fd',3)+[[14,24],[104,24],[14,100],[104,100]].map(([x,y],i)=>lin(`M${x} ${y}L${60+(x-60)*.55} ${62+(y-62)*.6}`,'#90a4ae',3)+circle(x,y,9,['#ef5350','#ffca28','#66bb6a','#ab47bc'][i])).join(''),
    fumaca_sinal: fundo('#e3f4ff','#d9c58a')+fumaca(44,12,1)+fumaca(50,-14,1)+chama(42,58,.9)+tubo('M44 98l32-8M46 90l32 10','#8a5630',6),
    calendario_lua: r0(1,1,118,118,'#34457a',18)+em(4,8,.42,F.lua_nova)+em(64,8,.42,F.lua_crescente)+em(64,62,.42,F.lua_cheia)+em(4,62,.42,F.lua_minguante),
    calendario_plantas: em(0,0,.5,F.broto)+em(60,0,.5,F.flor)+em(60,58,.5,F.laranja)+em(0,58,.5,F.folha_seca)+lin('M52 22h14m-5-5l6 5-6 5M92 52v14m-5-5l5 6 5-6M68 96H54m5-5l-6 5 6 5','#90a4ae',3.4),
    relogio_sol: ellipse(60,84,52,24,'#cfd8dc')+[0,1,2,3,4,5,6].map(i=>{const a=Math.PI+i*Math.PI/6;return lin(`M${60+38*Math.cos(a)} ${86+16*Math.sin(a)}L${60+46*Math.cos(a)} ${86+20*Math.sin(a)}`,'#546e7a',4);}).join('')+p0('M60 84l34 10-30 0z','#90a4ae')+path('M56 86V30l10 56z','#e0b64c')+solzinho(22,24,11),
    piramide: r0(1,1,118,118,'#fff3d9',18)+p0('M1 88h118v13q0 18-18 18H19Q1 119 1 101z','#e9cf9f')+path('M8 92L52 28l44 64z','#e0b64c')+p0('M52 28l44 64H66z','#c99a3a')+path('M70 92l22-32 22 32z','#e0b64c')+solzinho(98,24,9),
    templo: r0(1,1,118,118,'#e3f4ff',18)+p0('M1 94h118v7q0 18-18 18H19Q1 119 1 101z','#c5e8b7')+path('M12 42l48-26 48 26z','#fff3d9')+rect(14,42,92,8,'#f0dfc0',1)+[22,40,58,76,92].map(x=>rect(x,50,9,40,'#ffffff',2)).join('')+rect(10,90,100,9,'#e8d3ad',2),
    acaraje: ellipse(60,74,50,28,'#d18a3a')+p0('M14 66q46-26 92 0-46 20-92 0z','#ffe0a0')+[[34,62],[52,56],[70,58],[86,64],[60,66]].map(([x,y],i)=>c0(x,y,6,['#ef5350','#66bb6a','#ff8a65','#66bb6a','#ff8a65'][i])).join('')+lin('M40 34q6-8 0-16M60 32q6-8 0-16M80 34q6-8 0-16','#cfd8dc',4),
    pao_queijo: [[34,70,24],[84,70,24],[60,44,25]].map(([x,y,r])=>circle(x,y,r,'#f7cf72')+c0(x-7,y-7,3,'#e0a94a')+c0(x+6,y-3,2.6,'#e0a94a')).join('')+ellipse(60,98,52,10,'#e3f2fd'),
    pizza: path('M60 112L12 26q48-24 96 0z','#ffd36b')+path('M12 26q48-24 96 0l-5 11q-43-20-86 0z','#d9964a')+[[46,48],[72,46],[58,72]].map(([x,y])=>circle(x,y,9,'#e5533d')).join('')+c0(60,54,3,'#43a047')+c0(48,64,3,'#43a047'),
    sushi: [[34,50],[86,50],[60,84]].map(([x,y],i)=>circle(x,y,24,'#2f4a3c')+c0(x,y,18,'#fff')+c0(x,y,9,['#ff8a65','#66bb6a','#ff8a65'][i])).join('')+tubo('M14 12l90 8M16 24l88-8','#c08a5a',4),
    quibe: [[40,72,-20],[80,72,20]].map(([x,y,g])=>ellipse(x,y,17,34,'#a1663a',g)).join('')+em(38,4,.36,F.limão||F['limão'])+brilho(34,60,3,10,-20)
  });
  // nomes que aparecem na tela
  for (const par of `a avó:avo_f|o avô:avo_m|a mãe:mamae|o pai:papai|a tia:tia|o tio:tio|a irmã:irma|o irmão:irmao|o bebê:nenem|os primos:primos|aprender a andar:andar|a família grande:familia_grande|mãe e filha:familia_mae|pai e filho:familia_pai|avós e neta:familia_avos|pai, mãe e filho:familia_dois|tia e sobrinho:familia_tia|a foto antiga:foto_antiga|a foto:foto
o telefone de disco:telefone_disco|o lampião:lampiao|a carroça:carroca|o ferro a brasa:ferro_brasa|o ferro elétrico:ferro_eletrico|a máquina de escrever:maquina_escrever|o computador:computador|o tablet:tablet|a lousa:lousa|a vitrola:vitrola|a televisão antiga:tv_antiga|a televisão:tv_nova|o tinteiro:tinteiro|o caderno:caderno|a mochila:mochila|a chupeta:chupeta|a mamadeira:mamadeira|o chocalho:chocalho|a câmera antiga:camera_antiga
o fogão a lenha:fogao_lenha|o fogão a gás:fogao_novo|o pilão:pilao|a tábua de lavar:lavadeira|a máquina de lavar:maquina_lavar|a carta:carta|o bilhete:cartinha|o jornal:jornal|a mensagem no celular:mensagem|o videogame:videogame|o pião:piao|a amarelinha:amarelinha|a peteca:peteca|pular corda:pular_corda|a bolinha de gude:bola_gude|o cavalo de pau:cavalo_pau|o bambolê:bambole|o robô:robo|a boneca de pano:boneca_pano|a ciranda:ciranda|o álbum de fotos:album
a certidão de nascimento:certidao|a carteira de identidade:identidade|o boletim:boletim|o documento:documento|a lei:lei|a Constituição:constituicao|o relato:relato|o gravador:gravador|o livro antigo:livro_antigo|a ampulheta:ampulheta|o baú:bau|a agenda:agenda|a placa de rua:placa_rua|o número da casa:numero_casa|o monumento:monumento|a estátua:estatua
o martelo:martelo|o serrote:serrote|a colher de pedreiro:pa_pedreiro|o rolo de tinta:rolo_tinta|o alicate:alicate|a chave inglesa:chave_inglesa|o estetoscópio:estetoscopio|a mangueira:mangueira|a enxada:enxada|a rede de pesca:rede_pesca|a máquina de costura:maquina_costura|o volante:volante|o apito:apito_guarda|o capacete:capacete_obra|o rolo de massa:rolo_massa|o espelho do dentista:dente_espelho|o livro e o giz:giz_livro|a bolsa do carteiro:bolsa_carta|a câmera:camera
a professora:professora|a médica:medica|o dentista:dentista|o padeiro:padeiro|a cozinheira:cozinheira|o bombeiro:bombeiro|o carteiro:carteiro|o motorista:motorista|o agricultor:agricultor|o pescador:pescador|o pedreiro:pedreiro|o pintor:pintor|a eletricista:eletricista|a mecânica:mecanico|o encanador:encanador|o marceneiro:marceneiro|a costureira:costureira|a cabeleireira:cabeleireira|o gari:gari|o guarda de trânsito:guarda|a policial:policial|o porteiro:porteiro
a bibliotecária:bibliotecaria|a vendedora:vendedora|a veterinária:veterinaria|a jornalista:jornalista|a artesã:artesa|o piloto:piloto|o minerador:minerador|a operária:operaria|a juíza:juiz|a programadora:programadora|a sala de aula:sala_aula|a escola antiga:escola_antiga|o recreio:recreio|a merenda:merenda
arrumar a cama:arrumar_cama|lavar a louça:lavar_louca|guardar os brinquedos:guardar_brinquedos|pôr a mesa:por_mesa|dar comida ao cão:dar_comida_cao|cuidar do bebê:cuidar_bebe|amarrar o sapato:amarrar_sapato|andar de bicicleta:andar_bici|aprender a ler:ensinar_ler|aprender a cozinhar:ensinar_cozinhar|esperar na fila:na_fila|furar a fila:furar_fila|levantar a mão:levantar_mao|gritar na sala:gritar_sala|riscar a parede:riscar_parede|subir na mesa:subir_mesa|jogar lixo no lixo:lixo_no_lixo|estudar:crianca_estuda|votar:votar|a reunião:reuniao
as bandeirinhas:bandeirinhas|a fogueira:fogueira|a sanfona:sanfona|o chapéu de palha:chapeu_palha|a quadrilha:quadrilha|a máscara:mascara_carnaval|o Carnaval:carnaval|o ovo de Páscoa:ovo_pascoa|a árvore de Natal:arvore_natal|o gorro de Natal:gorro_natal|os fogos:fogos|o aniversário:aniversario|o Dia das Mães:folia_mae|o Dia dos Pais:folia_pai|a festa da escola:festa_escola|o Saci:saci|o Curupira:curupira|a Iara:iara|o Boitatá:boitata|a Mula sem cabeça:mula|o bumba meu boi:bumba|a parlenda:parlenda|a adivinha:adivinha|a capoeira:capoeira|o berimbau:berimbau|o samba:samba
a oca:oca|a aldeia:aldeia|o cesto:cesto|a mandioca:mandioca|a canoa:canoa|a rede de dormir:rede_dormir|o grafismo indígena:pintura_corporal|a pintura rupestre:pintura_rupestre|a Bandeira Nacional:bandeira_brasil|a bandeira no mastro:bandeira_mastro|o Hino Nacional:hino|as Armas Nacionais:brasao|o Selo Nacional:selo_nacional|a caravela:caravela|a frota de caravelas:caravelas|o astrolábio:astrolabio|as especiarias:especiarias|o pau-brasil:pau_brasil|as toras:toras|o escambo:escambo|o engenho:engenho|o canavial:canavial|o cafezal:cafezal|o ouro:ouro|a bateia:bateia|a tropa de mulas:tropa|o trem a vapor:maria_fumaca|o navio a vapor:navio_vapor|os imigrantes:imigrantes|a fábrica:fabrica|a corrente quebrada:corrente_quebrada|as correntes:corrente|a nau:nau|a moenda:moenda|o computador:computador_mesa|o porto antigo:porto_antigo|o povo:povo|o quilombo:quilombo
a urna eletrônica:urna|a urna de papel:urna_voto|o panfleto:panfleto|a bandeira de Minas:bandeira_minas|a carteira de trabalho:carteira_trabalho|o palácio:palacio|o Congresso Nacional:congresso|o forte:forte|o moinho:moinho|a igreja da missão:missao|a coroa real:coroa_real|a espada:espada|a moeda antiga:moeda_antiga|o microfone:microfone_radio|a fogueira na noite:fogueira_antiga|os trabalhadores:trabalhadores|a manifestação:greve
os nômades:nomades|a coleta:caca_coleta|a agricultura:agricultura|o pastoreio:pastoreio|o machado de pedra:machado_pedra|a cidade antiga:cidade_antiga|o papiro:papiro|a placa de argila:placa_argila|a prensa:prensa|o telégrafo:telegrafo|a antena:antena|a internet:internet|o sinal de fumaça:fumaca_sinal|o calendário da Lua:calendario_lua|o calendário das plantas:calendario_plantas|o relógio de sol:relogio_sol|as pirâmides:piramide|o templo:templo|o acarajé:acaraje|o pão de queijo:pao_queijo|a pizza:pizza|o sushi:sushi|o quibe:quibe`.split(/[|\n]/)) { const k=par.lastIndexOf(':'); D.nomear(par.slice(k+1),par.slice(0,k)); }
});

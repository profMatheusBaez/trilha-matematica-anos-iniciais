/* Personagens, cenas do dia a dia, bichos e materiais de Ciências (também servem ao Português).
   Tudo é desenhado com api.T (tracos.js) e guardado em api.F, o mesmo banco de D.fig(nome).
   gente(quem,{...}) monta uma pessoa inteira em qualquer pose. */
window.TRILHA_CONTEUDO.push(api => {
  const D = api.D, F = api.F, T = api.T;
  const {path,circle,ellipse,rect,p0,c0,e0,r0,lin,tubo,brilho,olho,olhao,sorriso,bochecha,em,mix,borda} = T;

  /* ================= Pessoas ================= */
  const TURMA = {
    Bia:  {pele:'#f2c29b', cab:'#5d4037', roupa:'#f06292', calca:'#5c6bc0', tipo:'chiquinha'},
    Léo:  {pele:'#c68c5e', cab:'#2b2422', roupa:'#42a5f5', calca:'#6d7b84', tipo:'curto'},
    Ana:  {pele:'#8d5a3a', cab:'#2b1f1a', roupa:'#ffca28', calca:'#26a69a', tipo:'crespo'},
    Davi: {pele:'#f6cfae', cab:'#c9803a', roupa:'#66bb6a', calca:'#795548', tipo:'curto', oculos:1},
    Nina: {pele:'#c98a5c', cab:'#241d1b', roupa:'#ff8a65', calca:'#8e6cd8', tipo:'liso'},
    Caio: {pele:'#7a4b31', cab:'#1f1715', roupa:'#26c6da', calca:'#455a64', tipo:'raspado'},
    Profa:{pele:'#b87a50', cab:'#3b2a24', roupa:'#ab47bc', calca:'#37474f', tipo:'coque', adulto:1},
    Médica:{pele:'#e8b48c', cab:'#6d4433', roupa:'#ffffff', calca:'#4dd0e1', tipo:'coque', adulto:1},
    Vovô: {pele:'#f2c29b', cab:'#e3e6e8', roupa:'#8d9f5a', calca:'#6d5a4c', tipo:'careca', oculos:1, adulto:1}
  };
  // cabeça centrada em (0,0), raio 16
  const cabeca = (q,boca='feliz') => {
    const t=TURMA[q], c=t.cab; let tras='', frente='';
    if (t.tipo==='chiquinha'){ tras=circle(-17,-7,7.5,c)+circle(17,-7,7.5,c); frente=path('M-16 0Q-16 -18 0 -18T16 0Q10 -9 0 -9T-16 0z',c); }
    if (t.tipo==='curto') frente=path('M-16 -1Q-18 -19 0 -19T16 -1Q12 -5 9 -9 0 -5 -8 -10 -12 -6 -16 -1z',c);
    if (t.tipo==='crespo') tras=circle(0,-7,20.5,c)+circle(-15,2,8,c)+circle(15,2,8,c);
    if (t.tipo==='crespo') frente=path('M-15 -4Q-12 -16 0 -16T15 -4Q8 -11 0 -11T-15 -4z',c);
    if (t.tipo==='liso'){ tras=path('M-18 16Q-22 -20 0 -20T18 16z',c); frente=path('M-16 -2Q-16 -18 0 -18T16 -2l-4 -5H-12z',c); }
    if (t.tipo==='raspado') frente=path('M-15 -5Q-13 -17 0 -17T15 -5Q8 -11 0 -11T-15 -5z',c);
    if (t.tipo==='coque'){ tras=circle(0,-20,8,c); frente=path('M-16 1Q-17 -18 0 -18T16 1Q12 -8 2 -9 -8 -8 -16 1z',c); }
    if (t.tipo==='careca'){ tras=circle(-15,-1,6,c)+circle(15,-1,6,c); }
    const s={feliz:sorriso(0,5,5,3),triste:lin('M-5 9q5-6 10 0','#5b3a3a',2.6),o:e0(0,8,3.4,4,'#8e3a3a'),neutro:lin('M-4 8h8','#5b3a3a',2.6),
      rindo:p0('M-7 4h14q-1 9-7 9t-7-9z','#8e3a3a')+r0(-5,4,10,2.6,'#fff'),dor:lin('M-6 9l3-3 3 3 3-3 3 3','#5b3a3a',2.4),bico:e0(0,8,2.4,2.4,'#8e3a3a')}[boca==='sono'?'feliz':boca]||sorriso(0,5,5,3);
    const olhos= boca==='sono'||boca==='rindo' ? lin(boca==='sono'?'M-9 0q3 3 6 0M3 0q3 3 6 0':'M-9 0q3-4 6 0M3 0q3-4 6 0','#33434f',2.4) : boca==='dor' ? lin('M-9 -3l5 3-5 2M9 -3l-5 3 5 2','#33434f',2.2) : olho(-6,-1,2.8)+olho(6,-1,2.8);
    const oc = t.oculos ? `<g fill="none" stroke="#455a64" stroke-width="1.8"><circle cx="-6" cy="-1" r="5.2"/><circle cx="6" cy="-1" r="5.2"/><path d="M-1 -1h2"/></g>` : '';
    const barba = q==='Vovô' ? p0('M-9 4q9-6 18 0-4 4-9 1-5 3-9-1z','#e3e6e8') : '';
    return tras+circle(0,0,16,t.pele)+frente+olhos+oc+bochecha(-10,5,3)+bochecha(10,5,3)+barba+s;
  };
  // corpo: ombros em (∓11,24), quadril (∓5,46). Braços e pernas passam pelos pontos dados.
  const gente = (q,o={}) => {
    const t=TURMA[q], {x=60,y=30,s=1,boca,b1=[[-20,36],[-22,48]],b2=[[20,36],[22,48]],p1=[[-6,58],[-7,74]],p2=[[6,58],[7,74]],antes='',depois='',saia=q==='Bia'||q==='Profa',mira=0,cad=0,semPernas=0}=o;
    const L=(a,pts)=>'M'+a.join(' ')+'L'+pts.map(p=>p.join(' ')).join(' ');
    const braco=(a,pts)=>{const f=pts[pts.length-1], m=pts[0], k=.45, meio=[a[0]+(m[0]-a[0])*k*1.4,a[1]+(m[1]-a[1])*k*1.4];
      return tubo(L(a,pts),t.pele,5.6)+tubo(L(a,[meio]),t.roupa,7)+c0(f[0],f[1],4.4,t.pele);};
    const perna=(a,pts)=>{const f=pts[pts.length-1];return tubo(L(a,pts),saia?t.pele:t.calca,saia?6:7.5)+path(`M${f[0]-5} ${f[1]+5}q0-7 6-7 8 1 9 7z`,'#ef6c57');};
    const cadeira = cad ? circle(-4,62,17,'#cfd8dc')+c0(-4,62,11,'#fff')+c0(-4,62,3.4,'#607d8b')+circle(20,72,6.5,'#607d8b')+lin('M-14 24v26h26l6 20','#607d8b',4.5) : '';
    return `<g transform="translate(${x} ${y}) scale(${mira?-s:s} ${s})">${antes}${semPernas?'':perna([-5,46],p1)+perna([5,46],p2)}${o.atras?braco([-10,24],b1):''}${path('M-10 18q10-4 20 0 4 14 4 30h-28q0-16 4-30z',t.roupa)}${saia&&!semPernas?path('M-13 42h26l6 14h-38z',t.calca):''}${q==='Médica'?lin('M0 20v28','#b0bec5',2)+lin('M-6 18q0 10 6 10t6-10','#546e7a',2.2):''}${cadeira}${cabeca(q,boca)}${o.atras?'':braco([-10,24],b1)}${braco([10,24],b2)}${depois}</g>`;
  };
  const rosto = (q,boca) => em(0,0,1,`<g transform="translate(60 62) scale(2.7)">${cabeca(q,boca)}</g>`);
  api.gente = gente; api.TURMA = TURMA; api.cabeca = cabeca;
  for (const q of Object.keys(TURMA)) F[q] = gente(q,{y:26,s:1.08,b2:[[21,30],[26,14]]});

  /* ================= Cenas: quadro com fundo ================= */
  const fundo = (ceu='#e3f4ff',chao='#c5e8b7',y=88) => r0(1,1,118,118,ceu,18)+(chao?p0(`M1 ${y}q60-10 118 0V101q0 18-18 18H19Q1 119 1 101z`,chao):'');
  const sala = (c='#fff3d9',p='#e9cf9f') => r0(1,1,118,118,c,18)+p0('M1 92h118v9q0 18-18 18H19Q1 119 1 101z',p);
  const banheiro = () => r0(1,1,118,118,'#dff3f7',18)+lin('M1 30h118M1 60h118M30 1v88M60 1v88M90 1v88','#c6e6ec',2)+p0('M1 92h118v9q0 18-18 18H19Q1 119 1 101z','#b7dce4');
  const noite = (chao='#3c4f7d') => r0(1,1,118,118,'#34457a',18)+c0(20,20,1.6,'#fff')+c0(44,12,1.4,'#fff')+c0(70,24,1.6,'#fff')+c0(12,46,1.4,'#fff')+(chao?p0('M1 90q60-10 118 0v11q0 18-18 18H19Q1 119 1 101z',chao):'');
  const em0 = (x,y,s,n,g) => em(x,y,s,F[n],g);
  const solzinho = (x=98,y=22,r=12) => [0,45,90,135,180,225,270,315].map(a=>{const k=a*Math.PI/180;return lin(`M${(x+Math.cos(k)*(r+4)).toFixed(1)} ${(y+Math.sin(k)*(r+4)).toFixed(1)}L${(x+Math.cos(k)*(r+9)).toFixed(1)} ${(y+Math.sin(k)*(r+9)).toFixed(1)}`,'#ffb300',3.4);}).join('')+circle(x,y,r,'#ffd54f');
  const luazinha = (x=96,y=22) => path(`M${x+4} ${y-12}a13 13 0 1 0 8 19 11 11 0 0 1-8-19z`,'#ffe082');
  const pingos = (l,c='#4fc3f7') => l.map(([x,y,r=1])=>p0(`M${x} ${y-6*r}q${5*r} ${7*r} 0 ${10*r}q${-5*r} ${-3*r} 0 ${-10*r}z`,c)).join('');
  const nao = (x=98,y=98,r=14) => c0(x,y,r+2,'#fff')+`<circle cx="${x}" cy="${y}" r="${r-1}" fill="none" stroke="#e53935" stroke-width="5"/>`+lin(`M${x-r*.62} ${y-r*.62}L${x+r*.62} ${y+r*.62}`,'#e53935',5);
  const nuv = (x,y,s=1,c='#ffffff') => em(x,y,s,path('M20 78q-18-2-16-18 4-14 18-12 4-22 24-22 18 0 24 16 24-4 26 18 0 16-16 18z',c));
  api.FUNDO = {fundo,sala,banheiro,noite,solzinho,luazinha,nao,nuv};
  const mesinha = (y=78,c='#c99a6a') => rect(6,y,108,9,c,4)+r0(14,y+9,7,30,mix(c,'#3b1f3d',.25),2)+r0(99,y+9,7,30,mix(c,'#3b1f3d',.25),2);
  const torneira = (x,y) => tubo(`M${x} ${y+26}V${y+4}q0-8 12-8 10 0 10 10`,'#b0bec5',6)+tubo(`M${x-6} ${y-2}h12`,'#b0bec5',4);
  const maozinha = (x,y,c='#f2c29b',s=1,g=0) => `<g transform="translate(${x} ${y}) rotate(${g}) scale(${s})">${path('M-14 26V4q0-6 5-6t5 6V-12q0-5 5-5t5 5V0q1-13 5-13t5 5V4q5 0 5 8 0 10-7 14z',c)}</g>`;

  Object.assign(F, {
    /* pessoas em ação */
    lavar_maos: banheiro()+gente('Bia',{x:38,y:32,b1:[[-6,40],[24,44]],b2:[[18,38],[30,44]]})+torneira(82,34)+pingos([[104,50],[98,58]])+path('M58 82h56l-10 20H68z','#ffffff')+c0(68,74,5,'#fff')+c0(76,70,4,'#e1f5fe')+c0(62,67,3.4,'#fff'),
    banho: banheiro()+tubo('M108 88V16H78v8','#b0bec5',5)+path('M66 26h24l4 8H62z','#cfd8dc')+gente('Léo',{x:58,y:50,s:.95,boca:'rindo',b1:[[-20,30],[-16,12]],b2:[[20,30],[16,12]]})+pingos([[66,44],[78,46],[88,44],[70,58],[90,60],[80,68]])+rect(12,82,84,30,'#ffffff',12)+[22,34,46,58,70,82].map((x,i)=>c0(x,80+(i%2)*3,7,i%2?'#e1f5fe':'#fff')).join(''),
    escovar_dentes: banheiro()+`<g transform="translate(56 60) scale(2.1)">${cabeca('Ana','rindo')}</g>`+tubo('M70 76l34 14','#42a5f5',6)+r0(58,69,14,7,'#fff',2)+c0(56,80,4,'#fff')+c0(64,84,5,'#fff')+c0(50,86,3,'#fff'),
    dormir: noite(null)+luazinha(98,24)+rect(8,76,104,20,'#8d6e63',5)+rect(8,52,9,54,'#6d4c41',4)+rect(103,68,9,38,'#6d4c41',4)+rect(18,62,34,18,'#ffffff',8)+`<g transform="translate(36 60) scale(1.05)">${cabeca('Davi','sono')}</g>`+path('M40 78q20-18 62-6v18H40z','#5c9ded')+lin('M58 30h10l-10 12h10M76 16h8l-8 10h8','#cfe0ff',3),
    correr: fundo()+gente('Léo',{x:58,y:26,boca:'feliz',b1:[[-20,34],[-28,24]],b2:[[18,36],[30,30]],p1:[[-16,58],[-30,62]],p2:[[14,56],[14,74]]})+lin('M12 40h12M8 54h14M14 68h8','#90caf9',3.4),
    brincar_tarde: fundo('#ffe9c7')+solzinho(22,24,10)+gente('Nina',{x:48,y:30,b2:[[22,32],[32,22]],p2:[[14,56],[24,64]]})+em0(80,74,.32,'bola'),
    ler: sala()+rect(18,64,84,46,'#ef8f3f',14)+gente('Ana',{x:60,y:42,b1:[[-18,34],[-10,40]],b2:[[18,34],[10,40]],semPernas:1,depois:em(-26,26,.44,F.livro)})+rect(8,74,18,36,'#ef8f3f',8)+rect(94,74,18,36,'#ef8f3f',8),
    ouvir_musica: sala('#efe5ff','#cdb8ee')+gente('Caio',{x:54,y:36,boca:'sono',b1:[[-22,30],[-18,6]],b2:[[22,30],[18,6]]})+`<path d="M36 32q0-22 18-22t18 22" fill="none" stroke="#ef5350" stroke-width="5"/>`+rect(31,30,8,14,'#ef5350',4)+rect(69,30,8,14,'#ef5350',4)+lin('M92 48V26l14-4v20','#8e6cd8',3.4)+c0(89,49,4.4,'#8e6cd8')+c0(103,43,4.4,'#8e6cd8'),
    beber_agua: sala('#e3f4ff','#b9dcf2')+gente('Nina',{x:52,y:36,s:1.1,b2:[[24,30],[16,12]],boca:'bico',depois:em(6,-6,.2,F.copo)}),
    regar: fundo()+gente('Davi',{x:34,y:32,b2:[[18,32],[28,34]]})+path('M58 60h24v20H58z','#42a5f5')+tubo('M82 70l14-12','#42a5f5',4)+lin('M58 66q-9 0-8 6t8 5','#1e78c2',3.4)+pingos([[100,66],[106,72],[98,76]])+em(80,72,.34,F.planta),
    plantar_arvore: fundo()+solzinho(100,20,9)+gente('Ana',{x:36,y:34,b2:[[20,36],[34,42]]})+tubo('M84 96V56','#a1887f',6)+circle(84,46,19,'#66bb6a')+circle(72,56,11,'#81c784')+circle(97,56,11,'#81c784')+path('M64 100q20-14 42 0z','#8d6e63'),
    amigos: fundo()+gente('Bia',{x:36,y:34,s:.92,b2:[[22,30],[30,22]],boca:'rindo'})+gente('Caio',{x:86,y:36,s:.92,cad:1,mira:1,b2:[[20,30],[28,20]],boca:'rindo',semPernas:1}),
    ajudar: fundo()+gente('Léo',{x:38,y:26,b2:[[22,34],[34,40]]})+gente('Nina',{x:88,y:44,s:.94,mira:1,b2:[[16,24],[20,20]],p1:[[-14,56],[-22,68]],p2:[[8,56],[0,66]],boca:'feliz'}),
    compartilhar: sala()+gente('Bia',{x:32,y:32,b2:[[18,34],[24,32]]})+gente('Davi',{x:90,y:32,mira:1,b2:[[18,34],[24,32]]})+em(47,46,.24,F['maçã'])+em(56,46,.24,F['maçã']),
    abracar: fundo('#ffe3ec','#f8bcd0')+gente('Ana',{x:46,y:30,b2:[[20,30],[34,32]],boca:'sono'})+gente('Léo',{x:74,y:30,mira:1,b2:[[20,34],[34,36]],boca:'sono'})+em(48,0,.2,F['coração']),
    briga: r0(1,1,118,118,'#ffe3df',18)+gente('Léo',{x:32,y:36,boca:'triste',b2:[[20,30],[24,18]]})+gente('Davi',{x:90,y:36,mira:1,boca:'triste',b2:[[20,30],[24,18]]})+p0('M66 14l-14 20h10l-6 18 18-24H64z','#ef5350'),
    excluir: r0(1,1,118,118,'#e6eaf0',18)+gente('Nina',{x:20,y:44,s:.72,boca:'triste',b1:[[-12,36],[-4,42]],b2:[[12,36],[4,42]]})+gente('Bia',{x:70,y:36,s:.82,mira:1,boca:'rindo',b2:[[18,34],[4,30]]})+gente('Léo',{x:98,y:36,s:.82,boca:'rindo'}),
    empurrar: r0(1,1,118,118,'#ffe3df',18)+gente('Caio',{x:34,y:34,boca:'neutro',b1:[[2,34],[34,32]],b2:[[22,30],[36,26]]})+gente('Ana',{x:92,y:42,boca:'dor',b1:[[-18,18],[-26,6]],b2:[[18,18],[24,6]],p1:[[4,58],[16,64]],p2:[[14,56],[24,60]]})+lin('M62 30l8 4-6 6','#ef5350',4),
    cafe_manha: r0(1,1,118,118,'#fff0c9',18)+solzinho(98,20,10)+gente('Caio',{x:40,y:34,b2:[[18,34],[30,36]],semPernas:1})+mesinha(82)+em(62,46,.36,F['xícara'])+em(12,66,.24,F['pão'])+em(88,58,.24,F.banana),
    almoco: r0(1,1,118,118,'#d8f0ff',18)+gente('Bia',{x:58,y:32,b1:[[-20,36],[-26,46]],b2:[[20,36],[26,46]],semPernas:1})+mesinha(80)+ellipse(58,78,26,7,'#ffffff')+c0(48,75,5,'#8d5a3a')+c0(58,73,6,'#fff8e1')+c0(68,75,5,'#66bb6a'),
    antes_comer: sala()+gente('Léo',{x:60,y:30,semPernas:1,b1:[[-24,34],[-15,46]],b2:[[24,34],[15,46]]})+mesinha(84)+ellipse(60,84,26,6,'#ffffff')+c0(52,82,4,'#66bb6a')+c0(62,81,5,'#ffb74d')+c0(70,83,4,'#ef5350')+[[40,72,5],[33,66,4],[80,72,5],[88,66,4],[44,62,3],[78,62,3]].map(([x,y,r])=>c0(x,y,r,'#d8f3fb')+c0(x-1,y-1,r*.4,'#fff')).join('')+em(84,2,.28,F.sabonete),
    mao_suja: r0(1,1,118,118,'#efe3d6',18)+maozinha(60,68,'#f2c29b',2.3)+[[46,84,7],[72,92,8],[62,60,4],[80,72,4],[56,104,6],[50,66,3]].map(([x,y,r])=>e0(x,y,r,r*.8,'#7b5237')).join(''),
    comer_sujo: r0(1,1,118,118,'#efe3d6',18)+gente('Léo',{x:52,y:34,boca:'o',b2:[[22,34],[12,14]],semPernas:1,depois:em(6,2,.2,F['pão'])+c0(18,18,2.6,'#6d4433')+c0(12,20,2,'#6d4433')+c0(-8,10,2,'#8d5a3a')})+mesinha(82)+nao(98,96),
    ficar_sem_dormir: noite(null)+luazinha(100,20)+gente('Davi',{x:44,y:40,boca:'triste',semPernas:1,b2:[[18,38],[24,30]]})+mesinha(84,'#6d5a7c')+rect(62,58,38,26,'#37474f',4)+r0(66,62,30,18,'#81d4fa',2),
    nao_escovar: r0(1,1,118,118,'#ffe9e5',18)+em(18,14,.7,F.dente||F.osso)+c0(48,50,7,'#8d6e63')+c0(70,64,5,'#8d6e63')+nao(98,96),
    cuspir: banheiro()+`<g transform="translate(46 42) scale(1.7)">${cabeca('Bia','bico')}</g>`+pingos([[56,74,1.3],[62,84,1.1],[52,88,1]],'#b3e5fc')+path('M26 88h70l-12 24H38z','#ffffff')+torneira(98,66),
    fio_dental: banheiro()+`<g transform="translate(60 56) scale(2.1)">${cabeca('Nina','rindo')}</g>`+lin('M20 78L52 70M68 70l32 8','#fff',3)+c0(20,80,7,'#c98a5c')+c0(100,80,7,'#c98a5c'),
    varrer: sala()+gente('Léo',{x:44,y:28,b1:[[-4,38],[24,38]],b2:[[20,30],[32,26]]})+tubo('M80 40L98 88','#b98a5a',5)+path('M90 86l14-4 12 24q-14 6-22 4z','#ffd54f')+c0(80,104,2.6,'#a1887f')+c0(72,108,2,'#a1887f'),
    tirar_lixo: fundo()+gente('Ana',{x:34,y:30,b2:[[18,38],[28,46]]})+path('M52 84q-6 26 10 26t12-24l-7-6 3-8H56l3 8z','#546e7a')+em(70,48,.46,F.lixeira),
    lixo_chao: fundo('#ece6dc','#b9a88c')+em(10,60,.36,F.lata,-70)+em(52,74,.3,F.banana)+em(74,52,.4,F.caixa)+c0(28,46,2,'#4b4350')+c0(84,38,2,'#4b4350')+lin('M24 42l4 4 4-4M80 34l4 4 4-4','#78909c',2.4),
    comida_aberta: r0(1,1,118,118,'#fff0c9',18)+mesinha(84)+ellipse(60,80,40,11,'#ffffff')+em(38,44,.42,F.sopa)+[[30,34],[88,30],[70,20]].map(([x,y])=>c0(x,y,3,'#4b4350')+e0(x-4,y-3,3.4,2,'#cfd8dc',30)+e0(x+4,y-3,3.4,2,'#cfd8dc',-30)).join(''),
    fechar_torneira: banheiro()+torneira(38,40)+maozinha(40,24,'#c68c5e',.9,160)+path('M46 82h58l-10 22H56z','#ffffff')+`<circle cx="94" cy="28" r="15" fill="#66bb6a"/>`+lin('M87 28l5 6 9-12','#fff',4.6),
    torneira_aberta: banheiro()+torneira(38,32)+path('M55 44h10v44H55z','#4fc3f7')+path('M36 82h58l-10 24H46z','#ffffff')+p0('M32 84q30-10 66 0l4 14q-8 4-10-6-30 8-52 0-2 14-12 12z','#4fc3f7')+pingos([[24,106],[104,106],[94,112]]),
    banho_curto: banheiro()+tubo('M20 84V18h26v6','#b0bec5',5)+path('M34 26h24l4 8H30z','#cfd8dc')+pingos([[38,46],[48,50],[40,62],[50,70]])+circle(86,56,24,'#fff')+path('M86 56V34a22 22 0 0 1 19 11z','#66bb6a')+lin('M86 56V40M86 56l9-6','#455a64',3.4),
    banho_longo: banheiro()+tubo('M20 84V18h26v6','#b0bec5',5)+path('M34 26h24l4 8H30z','#cfd8dc')+pingos([[34,44],[42,46],[50,44],[58,46],[36,58],[44,62],[52,58],[60,62],[38,76],[48,78],[58,76]])+p0('M1 88q60-10 118 0v13q0 18-18 18H19Q1 119 1 101z','#4fc3f7')+circle(88,56,24,'#fff')+`<path d="M88 34a22 22 0 1 1-19 11L88 56z" fill="#ef5350"/>`+lin('M88 56V40M88 56l-9-6','#455a64',3.4),
    lavar_fruta: banheiro()+torneira(34,16)+pingos([[56,36],[52,44],[60,46]])+em(32,44,.44,F['maçã'])+path('M20 82h80l-14 26H34z','#ffffff')+em(60,52,.34,F.pera),
    lavar_verdura: banheiro()+torneira(34,14)+pingos([[56,34],[52,42],[60,44]])+em(30,40,.5,F.alface)+path('M20 84h80l-14 26H34z','#ffffff'),
    lavar_calcada: fundo('#e3f4ff','#cfd8dc',70)+gente('Vovô',{x:34,y:22,b2:[[18,34],[28,38]]})+tubo('M62 60l10 4','#66bb6a',5)+p0('M72 62q24 2 40 34-20 8-52 6 14-20 12-40z','#4fc3f7')+pingos([[96,60],[104,72],[84,54]])+p0('M44 104q40-10 74-2v2q0 15-17 15H40z','#81d4fa'),
    reusar_agua: fundo()+path('M12 62h32l-4 40H16z','#42a5f5')+e0(28,63,15,4,'#b3e5fc')+tubo('M12 62q16-26 32 0','#90a4ae',3)+lin('M50 74q12-14 24-4m-2-8l3 9-9 1','#2e9e4f',4)+em(72,48,.46,F.planta),
    queimar_lixo: fundo('#e7ddd2','#a08f78')+nuv(8,-4,.5,'#90a4ae')+nuv(50,-14,.56,'#78909c')+em(24,72,.36,F.caixa)+em(64,72,.34,F.lata)+em(32,34,.56,F.fogo),
    proteger_floresta: fundo()+em(-4,16,.62,F['árvore'])+em(50,10,.66,F['árvore'])+em(28,48,.5,path('M60 6l44 14q2 60-44 92Q14 80 16 20z','#42a5f5')+lin('M40 58l14 16 28-32','#fff',10)),
    nao_cacar: fundo()+em(20,18,.72,F.onca||F['leão'])+em(66,58,.44,path('M60 6l44 14q2 60-44 92Q14 80 16 20z','#42a5f5')+lin('M40 58l14 16 28-32','#fff',10)),
    cacar: fundo('#ece6dc','#b9a88c')+em(24,20,.62,F['leão'])+`<circle cx="61" cy="56" r="34" fill="none" stroke="#e53935" stroke-width="5"/>`+lin('M61 12v18M61 82v18M17 56h18M87 56h18','#e53935',5),
    cortar_arvore: fundo('#ece6dc','#b9a88c')+em(-2,-4,.72,F['árvore'])+path('M22 80h24v26H22z','#a1887f')+e0(34,80,12,4,'#ecd0b8')+tubo('M58 104l38-38','#b98a5a',6)+path('M84 58q8-14 24-10l-2 18-12 6z','#b0bec5'),
    queimar_floresta: r0(1,1,118,118,'#f3d7c4',18)+p0('M1 96h118v5q0 18-18 18H19Q1 119 1 101z','#6d5a4c')+em(0,12,.6,F['árvore'])+em(52,8,.62,F['árvore'])+em(8,54,.46,F.fogo)+em(62,56,.44,F.fogo)+em(38,64,.36,F.fogo),
    reusar_pote: sala()+rect(28,40,64,62,'#b3e5fc',10)+rect(34,60,52,38,'#e1f5fe',4)+tubo('M46 58L40 22','#ffca28',6)+tubo('M60 58V16','#ef5350',6)+tubo('M74 58l8-34','#66bb6a',6)+p0('M37 24l3-10 4 9zM57 18l3-10 3 10zM79 26l5-9 2 11z','#5d4037')+r0(34,74,52,12,'#ffca28'),
    jogar_fora_pote: sala('#ece6dc','#d3c3a5')+em(26,2,.42,F.pote,18)+lin('M84 26q12 12 4 26m-7-8l6 9 9-6','#e53935',4)+em(28,50,.56,F.lixeira||F.lata),
    desperdicar_papel: sala('#ece6dc','#d3c3a5')+rect(20,14,40,50,'#ffffff',3,)+rect(34,22,40,50,'#ffffff',3)+circle(86,40,13,'#f5f5f5')+circle(98,60,11,'#f5f5f5')+lin('M79 38l8-4 6 8M92 60l6-5 6 6','#b0bec5',2.4)+em(38,58,.5,F.lixeira||F.lata),
    doar_roupa: sala('#ffe9f0','#f3c6d5')+em(30,2,.5,F.blusa)+path('M18 60h84v46H18z','#d7a56a')+path('M18 60L6 48M102 60l12-12','none','stroke="#a87440" stroke-width="6"')+em(42,66,.3,F['coração']),
    sacola_retornavel: path('M22 44h76l-6 68H28z','#4db6ac')+tubo('M42 46V30q0-16 18-16t18 16v16','#4db6ac',6)+em(40,58,.34,F.folha),
    guardar_escova: banheiro()+r0(18,86,84,6,'#b0bec5',3)+em(24,28,.5,F.copo)+tubo('M56 74L66 26','#ef5350',5)+r0(62,14,12,12,'#fff',2)+tubo('M46 74L38 34','#42a5f5',5)+r0(31,22,12,12,'#fff',2)+r0(34,60,34,22,'rgba(79,195,247,.55)',2),
    escova_pasta: banheiro()+tubo('M14 92l60-30','#42a5f5',8)+r0(64,46,34,14,'#fff',4)+path('M62 46q4-12 12-6 4-10 12-4 8-4 12 8z','#4dd0e1'),
    dormir_sem_escovar: noite(null)+luazinha(24,24)+rect(10,80,100,18,'#8d6e63',5)+rect(18,64,32,18,'#ffffff',8)+`<g transform="translate(36 62) scale(.98)">${cabeca('Léo','sono')}</g>`+path('M40 80q20-16 62-6v16H40z','#ef8f3f')+em(70,16,.36,F.dente||F.osso)+c0(88,36,4,'#8d6e63'),
    muito_doce_sem_escovar: r0(1,1,118,118,'#ffe9f0',18)+gente('Bia',{x:46,y:34,boca:'rindo',b2:[[22,32],[24,16]],semPernas:1})+em(58,18,.36,F.bombom)+em(70,62,.4,F.pudim)+em(8,74,.32,F.bombom)+em(40,80,.28,F.bombom),
    tomar_vacina: r0(1,1,118,118,'#e0f7fa',18)+gente('Davi',{x:38,y:34,boca:'feliz',semPernas:1})+gente('Médica',{x:92,y:28,mira:1,b2:[[18,34],[26,34]],s:1.04})+tubo('M54 64h10','#fff',5)+tubo('M46 64h6','#90a4ae',2),
    chapeu_sol: fundo('#d8f0ff','#ffe6a8')+solzinho(98,20,11)+gente('Caio',{x:50,y:42,depois:path('M-24 -8q24-8 48 0-6 6-24 6T-24 -8z','#ffca28')+path('M-13 -10q2-14 13-14t13 14q-13-4-26 0z','#ffca28')}),
    sol_sem_chapeu: fundo('#ffe3c2','#ffd48a')+solzinho(94,22,14)+gente('Davi',{x:46,y:38,boca:'triste',b2:[[20,24],[14,-6]]})+pingos([[70,30],[24,34]]),
    protetor_solar: rect(34,36,52,74,'#ffca28',12)+rect(42,14,36,24,'#ff8f3f',5)+solzinho(60,72,10)+brilho(42,70,3,20,0),
    sem_protetor: fundo('#ffe3c2','#ffd48a')+solzinho(24,22,12)+gente('Nina',{x:66,y:34,boca:'triste'})+c0(56,40,5,'rgba(229,57,53,.5)')+c0(76,40,5,'rgba(229,57,53,.5)')+nao(100,98,13),
    sem_agua: fundo('#ffe3c2','#ffd48a')+solzinho(96,22,12)+gente('Léo',{x:40,y:36,boca:'triste'})+em(68,58,.42,path('M28 17h64l-9 91H37z','#e8f4f8')+ellipse(60,18,32,8,'#f5fbfd')),
    roupa_leve: F.blusa
  });
  F.apos_banheiro = banheiro()+rect(16,22,34,30,'#ffffff',4)+path('M14 60h50q0 24-20 26l4 20H24l2-20Q14 82 14 60z','#ffffff')+rect(11,53,56,9,'#e3eef2',4)+c0(33,34,3,'#90a4ae')+lin('M74 62h26m-8-8l9 8-9 8','#2e9e4f',4.4)+em(74,72,.34,F.gota);

  /* ================= Bichos ================= */
  Object.assign(F, {
    borboleta: path('M58 58Q42 8 16 16 0 28 14 52q14 14 44 10zM62 58Q78 8 104 16q16 12 2 36-14 14-44 10z','#ffa726')+path('M58 62Q22 64 20 88q4 20 22 16 14-10 17-38zM62 62q36 2 38 26-4 20-22 16-14-10-17-38z','#ff7043')+c0(28,34,7,'#fff3e0')+c0(92,34,7,'#fff3e0')+c0(38,86,5,'#ffe0b2')+c0(82,86,5,'#ffe0b2')+lin('M57 34Q54 16 44 10M63 34q3-18 13-24','#5d4037',3)+ellipse(60,64,6,30,'#6d4c41')+circle(60,34,7.5,'#6d4c41'),
    lagarta: lin('M96 40l-4-16m14 18l6-14','#558b2f',3.4)+[[20,84,14],[38,78,15],[58,74,16],[78,68,17]].map(([x,y,r])=>circle(x,y,r,'#9ccc65')+lin(`M${x-4} ${y+r-1}v7M${x+5} ${y+r-1}v7`,'#558b2f',4)+c0(x,y-3,3.4,'#ffee58')).join('')+circle(98,54,18,'#8bc34a')+olhao(93,50,6)+olhao(106,50,6)+sorriso(100,60,5,2.6),
    casulo: tubo('M10 16q50-8 100 4','#8d6e63',8)+path('M82 22q20-14 28 2-14 10-28-2z','#81c784')+lin('M58 18v10','#8d6e63',4)+path('M58 26q-26 14-22 46 6 28 22 38 18-10 22-38 4-32-22-46z','#9ccc65')+lin('M40 50q18 10 36 0M37 68q20 10 42 0M42 88q16 8 32 0','#5f8f2d',3)+c0(50,40,2.4,'#ffd54f')+c0(66,40,2.4,'#ffd54f'),
    ovo_borboleta: path('M8 88Q4 24 112 22q-2 78-104 66z','#81c784')+lin('M10 88Q50 70 104 28M40 78l-2-26m30 6l0-24M52 72l28 8','#4c9a52',3.4)+circle(56,46,7.5,'#fff8e1')+circle(70,42,7.5,'#fff8e1')+circle(64,55,7.5,'#fff8e1')+circle(78,53,7.5,'#fff8e1'),
    cobra: tubo('M16 100h70q18-2 16-16-4-12-20-12H44q-16-2-16-16 2-14 18-14h30','#7cb342',13)+lin('M24 100h8M44 100h8M64 100h8M92 82l4 8M70 72h8M50 72h8M33 62l-4-8M48 42h8','#33691e',4)+ellipse(86,38,19,13,'#7cb342')+olhao(88,33,5.5)+lin('M104 40l10 2m0 0l5-4m-5 4l4 5','#e53935',2.8),
    minhoca: tubo('M12 84q10-26 26-12 14 14 26-4 12-24 32-14 12 6 10 16','#e88f86',14)+lin('M20 72l8 8M38 72l-4 10M52 76l6 8M66 62l10 6M80 50l6 10M96 54l-4 10','#c2645b',3)+ellipse(60,72,10,9,'#f3aea7')+olho(106,62,3.2),
    escorpiao: tubo('M44 80Q14 78 14 52 16 26 40 26q14 2 14 12','#b0703a',9)+path('M50 34q12 0 10 16-10-2-14-8z','#7b4526')+lin('M54 90l-8 16M66 92l-4 16M78 92l4 16M88 88l10 14','#8a5428',4.4)+ellipse(68,80,28,15,'#c98748')+lin('M54 70q4 10 0 20M66 66q4 14 0 28M78 68q4 12 0 24','#8a5428',3)+tubo('M90 76l12-14M86 86l22 0','#b0703a',5)+path('M98 58q-2-16 12-18-2 8 2 10 6-2 6-8 4 14-10 20z','#c98748')+path('M106 92q12-10 13 4-6 10-15 4z','#c98748')+olho(90,76,2.8),
    aranha: lin('M46 62L20 38 8 54M44 70L14 64 4 82M46 80L20 88l-8 18M52 86L38 106l2 10M74 62l26-24 12 16M76 70l30-6 10 18M74 80l26 8 8 18M68 86l14 20-2 10','#6d4c41',4.6)+ellipse(60,76,24,22,'#8d5a3a')+circle(60,48,16,'#a1694a')+olhao(53,45,5.4)+olhao(67,45,5.4)+c0(48,37,1.8,'#33434f')+c0(72,37,1.8,'#33434f')+sorriso(60,54,4,2)+p0('M60 66l8 8-8 8-8-8z','#c98748'),
    mosquito_aedes: lin('M52 70L30 60 16 78M52 76L26 84l-8 24M60 82L48 100l-6 14M72 72l20-14 14 14M74 78l26 4 8 22M68 84l10 16 8 12','#37424c',3.6)+lin('M24 69l-6 8M22 96l-3 9M100 65l5 6M104 92l3 9M45 105l-3 8M83 107l3 5','#fff',2.4)+ellipse(36,48,30,11,'#d7ecf5',28)+ellipse(86,46,30,11,'#d7ecf5',-28)+ellipse(62,86,10,22,'#37424c')+r0(53,80,18,4,'#fff')+r0(53,90,18,4,'#fff')+circle(61,60,13,'#4b5964')+circle(60,38,10,'#37424c')+olhao(56,36,4.4)+olhao(65,36,4.4)+lin('M60 30V10','#37424c',3),
    formiga: lin('M50 66L36 48 26 52M54 74l-10 24-8 8M62 74v26l-6 10M66 66l14-20 10 2M70 74l12 22 8 8M44 74l-22 20-6 12','#7b3b2a',4)+ellipse(26,64,22,17,'#b5533c')+ellipse(58,66,14,11,'#b5533c')+circle(88,58,19,'#c4604a')+lin('M94 42l8-18 10 2M84 40l-2-20 8-6','#7b3b2a',3.4)+olhao(94,54,6.4)+sorriso(94,66,6,3),
    ovelha: rect(38,84,10,24,'#5d4a4a',4)+rect(72,84,10,24,'#5d4a4a',4)+[[36,62,16],[36,78,15],[52,52,17],[54,84,17],[72,54,17],[76,82,16],[86,66,14],[60,68,22]].map(([x,y,r])=>circle(x,y,r,'#fbf7f0')).join('')+c0(60,68,24,'#fbf7f0')+c0(44,68,14,'#fbf7f0')+c0(76,68,14,'#fbf7f0')+ellipse(94,50,15,18,'#6d5656')+path('M80 40Q68 38 66 48q8 6 16 2z','#6d5656')+circle(92,34,10,'#fbf7f0')+olhao(98,48,5)+c0(102,60,2,'#3b2d2d'),
    baleia: path('M100 58q2-22-8-32 14 0 18 10 2-10 10-8-2 24-10 40z','#5c8fc9')+path('M6 66q0-34 44-34 34 0 48 28 6 8 14 6-6 34-56 38Q8 104 6 66z','#5c8fc9')+p0('M8 74q20 12 52 8 26-2 40-14-12 30-46 32Q14 100 8 74z','#e3eefb')+lin('M20 82q2 10 8 16M34 86q2 8 6 14M48 87q1 8 4 13','#9dbbe0',3)+olho(28,62,4.6)+lin('M10 70q10 6 18 4','#33557f',3)+lin('M44 30V18m0 0Q36 4 26 10m18 8Q52 4 62 10','#4fc3f7',4)+path('M54 80q4 20 20 22 4-14-6-26z','#4a78ae'),
    golfinho: path('M8 74q0-8 14-8Q34 34 70 36q28 6 34 38 10 4 14 18-12-4-18 0-6 8-14 10 2-14 0-22Q70 60 48 74 28 82 8 74z','#64a7d9')+p0('M22 74q28 8 48-10-18 2-28 6-10 4-20 4z','#e3f2fd')+path('M62 38q4-18 20-20-2 14 4 24z','#4c8dbd')+path('M52 70q0 18 14 24 4-14-2-26z','#4c8dbd')+olho(36,60,4.2)+lin('M8 74q12 0 18-4','#33617f',2.8),
    tubarao: path('M92 60q10-26 22-30-4 20 0 32 2 14 4 26-16-8-26-16z','#78909c')+path('M4 66q16-32 52-32 28 2 44 32-14 26-50 28Q18 92 4 66z','#78909c')+p0('M8 70q20 12 46 10 24-2 42-12-14 22-46 24Q20 90 8 70z','#eceff1')+path('M48 36q4-24 22-28-4 18 6 32z','#607d8b')+path('M50 80q2 20 20 26 2-14-4-28z','#607d8b')+olho(28,58,4.6)+p0('M12 74l5 7 4-5 4 7 5-5 4 7 5-6 3 5 3-5q-16 2-33-5z','#fff')+lin('M54 54q4 8 0 16M62 54q4 8 0 16','#546e7a',3),
    'água-viva': path('M14 58q0-48 46-48t46 48q-8 8-15 0-8 8-16 0-8 8-15 0-8 8-15 0-8 8-16 0-7 8-15 0z','#ce93d8')+tubo('M30 64q-8 14 0 26t-2 22M50 64q-6 16 2 28t-2 22M70 64q8 16-2 28t4 22M90 64q8 14 0 26t4 20','#e1bee7',4)+olho(46,42,4.4)+olho(74,42,4.4)+sorriso(60,48,6,3)+brilho(34,30,4,9,40),
    polvo: ['M34 70Q8 76 10 96q6 10 14 2','M44 78q-16 12-8 32','M56 80q-2 18-4 32','M68 80q4 18 8 30','M78 76q14 12 12 32','M86 70q24 4 26 24-6 10-14 4'].map(d=>tubo(d,'#e57373',9)).join('')+path('M22 52q0-46 38-46t38 46q0 30-38 32-38-2-38-32z','#ef7f7f')+olhao(46,50,8)+olhao(74,50,8)+sorriso(60,66,6,3)+c0(40,24,5,'#f7a8a4')+c0(56,16,3.6,'#f7a8a4'),
    caracol: path('M10 104q-4-14 10-16l30-2q34-4 38-36 4-14 16-10 10 8 4 26-8 38-46 38z','#ffcc80')+lin('M96 40l-4-20M106 40l8-18','#c9924a',3.6)+c0(92,18,4,'#7b4a2a')+c0(114,20,4,'#7b4a2a')+circle(48,62,34,'#b9744a')+lin('M48 62q8-8 12 2 0 14-16 14-18-4-16-22 6-20 28-16 22 8 16 32','#f3cfa6',5)+olho(102,52,3.4)+sorriso(104,60,4,2),
    tartaruga: path('M88 74q4-22 20-22 12 4 10 18-4 14-24 14z','#9ccc65')+rect(24,84,16,18,'#9ccc65',7)+rect(74,84,16,18,'#9ccc65',7)+path('M14 84L4 92l14 2z','#9ccc65')+path('M12 86q0-50 46-50t44 50z','#7a9a3f')+p0('M46 46h22l8 16-19 12-19-12zM22 74q2-10 8-16l10 8-2 14H22zM92 78q-2-12-8-18l-8 6 0 14z','#a6c465')+rect(10,80,94,10,'#c5b25a',5)+olho(108,62,3.8)+sorriso(110,70,4,2),
    morcego: path('M58 46Q40 24 22 34 8 44 2 70q12-8 20 0 6-8 16 0 6-6 18 2zM62 46q18-22 36-12 14 10 20 36-12-8-20 0-6-8-16 0-6-6-18 2z','#6b5876')+path('M46 34l-2-24 14 14h4l14-14-2 24z','#836d90')+ellipse(60,62,20,28,'#836d90')+circle(60,42,18,'#836d90')+olhao(53,40,5.6)+olhao(67,40,5.6)+p0('M56 52h8l-2 5h-4z','#fff')+e0(60,70,10,13,'#b8a4c4'),
    pinguim: path('M24 60Q8 78 14 92q10-2 16-14zM96 60q16 18 10 32-10-2-16-14z','#2f3b45')+ellipse(60,64,36,46,'#37424c')+p0('M60 34Q36 26 34 48q-6 14-2 34 8 22 28 22t28-22q4-20-2-34-2-22-26-14z','#fff')+olho(48,46,4.6)+olho(72,46,4.6)+path('M50 54h20l-10 12z','#ffa726')+bochecha(40,56)+bochecha(80,56)+ellipse(44,110,14,6,'#ffa726')+ellipse(76,110,14,6,'#ffa726'),
    onca: circle(28,28,14,'#f0a13a')+circle(92,28,14,'#f0a13a')+c0(28,28,6,'#5d4037')+c0(92,28,6,'#5d4037')+ellipse(60,62,46,42,'#ffb74d')+[[32,48],[88,48],[24,66],[96,66],[48,28],[72,28],[60,36],[34,84],[86,84],[60,22]].map(([x,y])=>`<ellipse cx="${x}" cy="${y}" rx="5" ry="4" fill="#c9762a" stroke="#4a332a" stroke-width="3" stroke-dasharray="6 3"/>`).join('')+olho(44,56,5.4)+olho(76,56,5.4)+ellipse(60,82,22,16,'#fff3e0')+p0('M51 72h18l-9 9z','#4a332a')+lin('M60 80q-2 8-10 6m10-6q2 8 10 6','#4a332a',2.8),
    macaco: circle(20,56,14,'#8d5a3a')+circle(100,56,14,'#8d5a3a')+c0(20,56,7,'#f2c29b')+c0(100,56,7,'#f2c29b')+ellipse(60,56,40,40,'#8d5a3a')+p0('M60 38Q34 22 32 52q2 16 14 20-6 24 14 26 20-2 14-26 12-4 14-20-2-30-28-14z','#f2c29b')+olho(46,52,5)+olho(74,52,5)+c0(56,68,2,'#7b4a35')+c0(64,68,2,'#7b4a35')+lin('M46 80q14 12 28 0','#7b4a35',3.4),
    'mico-leão-dourado': path('M60 6q14-4 22 6 16 0 20 16 14 12 6 28 4 20-12 28-8 20-26 20-12 6-22 0-18 0-24-20-16-8-12-28-8-16 6-28 4-16 20-16 8-10 22-6z','#f5821f')+p0('M60 38Q40 28 38 54q4 34 22 34t22-34q-2-26-22-16z','#d9a07a')+olho(49,54,5)+olho(71,54,5)+c0(56,68,2,'#6d3b1f')+c0(64,68,2,'#6d3b1f')+sorriso(60,74,7,3),
    lobo: path('M26 48L20 6l28 20zM94 48l6-42-28 20z','#78909c')+p0('M30 34l-4-18 13 11zM90 34l4-18-13 11z','#cfd8dc')+path('M60 18q36 2 40 44l-14 16q-6 28-26 32-20-4-26-32L20 62q4-42 40-44z','#90a4ae')+p0('M60 54q-10 14-30 12 4 14 12 16 6 18 18 24 12-6 18-24 8-2 12-16-20 2-30-12z','#eceff1')+olho(44,54,5)+olho(76,54,5)+e0(60,80,8,6,'#33434f')+lin('M60 86v5m-8 2q8 5 16 0','#546e7a',3),
    capivara: rect(38,84,11,24,'#8a5e38',4)+rect(72,84,11,24,'#8a5e38',4)+ellipse(50,68,42,27,'#b07b4a')+rect(20,82,12,26,'#b07b4a',4)+rect(58,84,12,24,'#b07b4a',4)+path('M66 54q0-24 24-24 22 0 26 20 0 18-14 20-22 4-36-16z','#b07b4a')+ellipse(76,32,6,7,'#8a5e38')+olho(90,44,3.8)+c0(113,48,2.4,'#5d3a22')+lin('M104 60q6 2 10-2','#5d3a22',2.8),
    girino: path('M54 62Q84 30 112 50 100 58 114 72 88 90 56 74z','#8a9a5b')+circle(38,66,27,'#6d7f45')+olhao(30,60,6.4)+olhao(48,58,6.4)+sorriso(38,74,6,3),
    girino_pernas: path('M66 62q24-18 46-8-10 8-4 16-20 12-42 4z','#8bc34a')+tubo('M58 84l14 18 12-4','#7cb342',6)+circle(42,64,28,'#7cb342')+olhao(33,56,7)+olhao(53,55,7)+sorriso(43,72,8,4),
    ovos_sapo: r0(6,24,108,80,'#b3e5fc',26)+[[34,52],[56,46],[78,54],[44,72],[66,70],[88,76],[58,88]].map(([x,y])=>circle(x,y,12.5,'#e8f5e9')+c0(x,y,4.6,'#4b5964')).join(''),
    pintinho: lin('M50 100v10m-8 0h16m12-10v10m-8 0h16','#e08a2e',4)+ellipse(60,72,36,32,'#ffe066')+circle(60,40,24,'#ffe066')+path('M24 70q-14 4-14 16 14 2 20-8zM96 70q14 4 14 16-14 2-20-8z','#ffd23f')+olho(50,38,4.6)+olho(70,38,4.6)+path('M53 46h14l-7 9z','#ff8f3f')+lin('M56 16q-4-8 2-10m4 10q0-8 6-8','#e0b020',3)+bochecha(42,46)+bochecha(78,46),
    'bicho-pau': tubo('M8 92L112 26','#a1887f',9)+path('M96 38q4-18 20-20 0 16-20 20z','#81c784')+tubo('M30 60L84 44','#8a9a4b',6)+lin('M40 56L26 38M52 53l-4-22M66 49l16-20M44 56l6 16M58 52l10 16M72 48l16 10','#6d7f3a',3.6)+c0(88,43,5,'#8a9a4b')+olho(90,42,2.4),
    cogumelo: path('M46 58h28q-2 24 8 50H38q10-26 8-50z','#fff3e0')+path('M10 60Q14 14 60 14t50 46q-50 14-100 0z','#ef5350')+c0(40,38,8,'#fff')+c0(70,28,7,'#fff')+c0(88,48,6,'#fff')+c0(58,50,5,'#fff'),
    fungo_tronco: rect(4,74,112,34,'#8d6e63',14)+e0(18,91,9,14,'#d7b9a5')+lin('M36 84h40M50 98h44','#6d4c41',3)+[[42,46,1],[68,34,1.3],[94,50,.9]].map(([x,y,s])=>`<g transform="translate(${x} ${y}) scale(${s})">${path('M-5 8h10v24h-10z','#fff3e0')+path('M-17 10Q-14 -10 0 -10T17 10z','#f0a35a')}</g>`).join(''),
    bacteria: `<g transform="rotate(-24 60 60)">`+lin('M100 60q14-8 20 2M22 40l-6-10M40 34V22M60 32V20M80 34l4-12M22 80l-6 10M40 86v12M60 88v12M80 86l4 12','#5aa469',4)+rect(12,34,92,52,'#81c784',26)+`</g>`+olhao(46,60,8)+olhao(70,50,8)+sorriso(62,70,7,3),
    virus: [0,45,90,135,180,225,270,315].map(a=>`<g transform="rotate(${a} 60 60)">${lin('M60 26V12','#8e5bb5',5)+c0(60,10,6,'#8e5bb5')}</g>`).join('')+circle(60,60,35,'#b388d9')+olhao(48,56,7)+olhao(72,56,7)+lin('M48 76q12-8 24 0','#5e3a7d',3.4),
    verme: tubo('M22 28q36-14 42 8t-20 26q-24 8-10 26 18 16 62 6','#f3b7a4',12)+lin('M36 26l2 10M56 32l-8 6M58 50l-8-6M38 68l8 6M40 92l6-8M66 102l0-11','#d68872',3)+olho(96,92,3.2)+olho(104,90,2.6),
    alga: r0(4,14,112,100,'#b3e5fc',20)+[[30,'#66bb6a'],[54,'#43a047'],[80,'#66bb6a'],[100,'#43a047']].map(([x,c],i)=>tubo(`M${x} 112q-12-18 0-34t0-${30-i%2*12}`,c,8)).join('')+c0(22,34,4,'#fff')+c0(66,28,3,'#fff'),
    capim: p0('M6 104q54-12 108 0v10H6z','#8d6e63')+[['M30 106Q28 60 12 40q24 10 30 66z','#7cb342'],['M48 106Q44 40 38 18q22 30 22 88z','#8bc34a'],['M62 106Q66 46 84 14q0 40-10 92z','#7cb342'],['M78 106Q86 66 108 44q-6 30-16 62z','#8bc34a']].map(([d,c])=>path(d,c)).join('')
  });
  F.nao_cacar = fundo()+em(16,14,.74,F.onca)+em(68,60,.42,path('M60 6l44 14q2 60-44 92Q14 80 16 20z','#42a5f5')+lin('M40 58l14 16 28-32','#fff',10));
  F.gafanhoto = F.grilo; F.lebre = F.coelho;
  api.CENA = {fundo,sala,banheiro,noite,solzinho,luazinha,pingos,nao,nuv,mesinha,torneira,maozinha,rosto};

  /* ================= Objetos e personagens usados em Português ================= */
  Object.assign(F, {
    'lápis': path('M22 98l8-26 58-58 18 18-58 58z','#ffca28')+path('M22 98l8-26 18 18z','#f7e0bd')+path('M22 98l3-9 6 6z','#455a64')+path('M88 14l6-6q6-4 12 2l6 6q4 6-2 12l-4 4z','#ef9a9a')+lin('M39 81l58-58','#e0a800',4),
    'ônibus': rect(8,24,104,68,'#ef5350',10)+[16,40,64].map(x=>rect(x,34,20,20,'#b3e5fc',3)).join('')+rect(90,34,16,44,'#e1f5fe',3)+r0(8,62,80,7,'#fff')+circle(34,94,12,'#37474f')+c0(34,94,5,'#cfd8dc')+circle(86,94,12,'#37474f')+c0(86,94,5,'#cfd8dc')+c0(108,82,3.5,'#ffe082'),
    bicicleta: `<circle cx="28" cy="80" r="21" fill="none" stroke="#455a64" stroke-width="6"/><circle cx="92" cy="80" r="21" fill="none" stroke="#455a64" stroke-width="6"/>`+lin('M28 80L46 46H82M46 46L58 80H28M58 80L82 46M80 36l12 44M80 36h14','#ef5350',6)+lin('M36 36h20M46 46l-4-10','#5d4037',7)+c0(58,80,6,'#607d8b'),
    coroa: path('M16 92L10 34l28 22 22-36 22 36 28-22-6 58z','#ffca28')+rect(16,86,88,16,'#ffb300',4)+c0(10,32,6,'#ef5350')+c0(60,18,6,'#42a5f5')+c0(110,32,6,'#ef5350')+c0(38,94,4,'#fff')+c0(60,94,4,'#fff')+c0(82,94,4,'#fff'),
    sapato: path('M12 46q18 10 32-6l16 20q12 12 40 14 12 2 10 18H12z','#a1663a')+rect(10,90,102,11,'#5d4037',4)+lin('M50 50l12-6M58 58l12-6','#fff3cd',4),
    cadeira: tubo('M34 66v44M86 66v44','#a1663a',8)+rect(32,8,56,44,'#c08a5a',6)+r0(42,18,36,8,'#a1663a',3)+r0(42,32,36,8,'#a1663a',3)+tubo('M36 50v16M84 50v16','#a1663a',7)+rect(26,62,68,14,'#c08a5a',5),
    cama: rect(8,26,12,76,'#a1663a',4)+rect(100,50,12,52,'#a1663a',4)+rect(18,66,84,20,'#c08a5a',3)+rect(20,46,32,20,'#ffffff',8)+path('M48 56q26-12 54-2v26H48z','#42a5f5')+lin('M52 62q24-10 48-2','#90caf9',4),
    escada: tubo('M40 8L24 112M80 8l16 104','#c08a5a',8)+[24,44,64,84].map((y,i)=>lin(`M${37-i*3} ${y}h${46+i*6}`,'#a1663a',7)).join(''),
    barco: path('M8 78h104l-18 26H28z','#a1663a')+tubo('M56 78V10','#8d6e63',5)+path('M62 14l38 54H62z','#ffffff')+path('M50 24L22 68h28z','#ef9a9a')+lin('M4 110q14-8 28 0t28 0 28 0 28 0','#4fc3f7',5),
    presente: rect(16,48,88,62,'#ef5350',4)+rect(10,34,100,18,'#e57373',4)+r0(52,34,16,76,'#ffe082')+path('M60 34Q30 34 34 16q10-14 26 18zM60 34q30 0 26-18-10-14-26 18z','#ffca28'),
    'relógio': circle(60,60,48,'#42a5f5')+circle(60,60,37,'#ffffff')+[0,1,2,3].map(i=>c0(60+30*Math.sin(i*Math.PI/2),60-30*Math.cos(i*Math.PI/2),3.4,'#455a64')).join('')+lin('M60 60V38M60 60l16 10','#37474f',6)+c0(60,60,4.5,'#ef5350'),
    girassol: tubo('M60 60v52','#66bb6a',6)+path('M60 98q-24-2-28-20 22-2 28 20z','#81c784')+[0,1,2,3,4,5,6,7,8,9].map(i=>`<g transform="rotate(${i*36} 60 42)">${ellipse(60,16,9,15,'#ffca28')}</g>`).join('')+circle(60,42,18,'#8d6e63'),
    camisa: path('M42 12L10 30l12 28 14-6v58h48V52l14 6 12-28-32-18-18 14z','#64b5f6')+path('M42 12l18 14 18-14-6 24-12-10-12 10z','#ffffff')+lin('M60 34v74','#1e6fb8',3)+[50,68,86].map(y=>c0(66,y,2.6,'#fff')).join(''),
    princesa: gente('Nina',{y:36,b2:[[20,36],[22,48]],depois:em(-17,-37,.28,path('M16 92L10 34l28 22 22-36 22 36 28-22-6 58z','#ffca28'))})+path('M50 72h22l16 38H36z','#f06292')+lin('M40 101h43','#ffffff',3),
    tesoura: tubo('M44 74L82 12M76 74L38 12','#b0bec5',9)+`<circle cx="36" cy="92" r="15" fill="#fff" stroke="#ef5350" stroke-width="9"/><circle cx="84" cy="92" r="15" fill="#fff" stroke="#ef5350" stroke-width="9"/>`+c0(60,48,4,'#607d8b'),
    coruja: path('M26 40L22 10l20 12q18-8 36 0l20-12-4 30q12 66-34 68T26 40z','#a1887f')+ellipse(60,80,22,24,'#d7ccc8')+circle(44,42,16,'#fff')+circle(76,42,16,'#fff')+olho(44,42,6)+olho(76,42,6)+path('M54 52h12l-6 12z','#ffb74d')+lin('M50 76l5 5 5-5 5 5 5-5M50 90l5 5 5-5 5 5 5-5','#a1887f',3),
    igreja: rect(30,58,60,52,'#fff8e1',2)+path('M24 60l36-26 36 26z','#ef9a9a')+rect(48,20,24,24,'#fff8e1',2)+path('M44 22L60 6l16 16z','#ef9a9a')+circle(60,34,6,'#ffca28')+path('M50 110V88q10-14 20 0v22z','#a1663a')+r0(36,72,9,14,'#90caf9',4)+r0(75,72,9,14,'#90caf9',4),
    jarra: path('M34 26h44l8 14-6 10q14 20 8 44-2 16-14 16H44q-12 0-14-16-6-24 8-44z','#b3e5fc')+p0('M32 66q26 8 54 0 4 14 0 28-2 12-12 12H46q-10 0-12-12-4-14-2-28z','#ffb74d')+tubo('M80 46q26 4 18 28-4 12-12 14','#90caf9',6),
    tigela: path('M10 52h100q-2 50-50 50T10 52z','#ef8f3f')+ellipse(60,52,50,12,'#ffcc80')+rect(42,98,36,10,'#d97a2b',4)+lin('M22 70q36 12 76 0','#fff3cd',4),
    garagem: rect(10,40,100,70,'#ffe0b2',3)+path('M4 44l56-32 56 32z','#8d6e63')+r0(24,56,72,54,'#607d8b')+em(28,56,.54,F.carro),
    rei: gente('Vovô',{y:36,depois:path('M-11 19q11-4 22 0l9 48h-40z','#d84343')+path('M-3 18h6v49h-6z','#ffca28')+path('M-12 19q12 9 24 0l1 6q-13 9-26 0z','#fff')+em(-20,-46,.34,path('M16 92L10 34l28 22 22-36 22 36 28-22-6 58z','#ffca28'))}),
    berinjela: path('M44 30q26-10 34 16 26 42 0 58-30 14-44-16-12-30 10-58z','#7e57c2')+path('M40 34q4-16 20-16 14 2 20 14-10 0-16 8-8-8-24-6z','#66bb6a')+tubo('M60 18l-4-12','#66bb6a',6)+brilho(42,66,4,14,14),
    'régua': rect(10,42,100,36,'#ffca28',4)+[18,28,38,48,58,68,78,88,98].map((x,i)=>lin(`M${x} 44v${i%2?9:15}`,'#8d6e00',2.6)).join('')
  });
});

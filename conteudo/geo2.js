/* Geografia · 2º ano. Ordem e IDs: docs/PLANO-GEOGRAFIA.md, seção 4. */
window.TRILHA_CONTEUDO.push(api=>{
  const {MOD,CIE,D,pick,shuffle,rnd}=api, {C,K,V,W2,S,P,A,R,E,G,conto}=api.HG.ano(2), {txt,q,Ofig,Otxt,falso}=CIE, Cap=D.Cap, it=D.item;
  const conta=(p,pic,eq,ans,ok,dica,ajuda='')=>({t:'conta',pic,p,s:p,eq,ans,ok,dica,ajuda});
  const toca=(p,pic,ans,ok,dica,ajuda='')=>q({p,pic,ans:it(ans).b,ok,dica,ajuda});

  /* ---------- 1 · Onde estou ---------- */
  const RUA=['padaria','escola','mercado','farmacia','igreja','hospital','biblioteca','praca'];
  const ref2g=G(1,'ref2g','Ponto de referência','EF02GE10',[
    txt('Um lugar que ajuda a achar outro',D.grade([['padaria','praca','escola']]),'A padaria fica ao lado da praça. A praça é um ponto de referência.'),
    txt('Entre dois lugares',D.grade([['mercado','farmacia','igreja']]),'A farmácia fica entre o mercado e a igreja.')],l=>{
    const r=shuffle(RUA).slice(0,l===1?3:4), nomes=r.map(x=>it(x));
    if (l===1) { const i=rnd(0,1)*2, c=r[i], o=nomes[2-i]; return toca(`O que fica ao lado ${D.de(nomes[1].n)}, à ${i?'direita':'esquerda'}?`,D.grade([[r[0],'*'+r[1],r[2]]],true),c,`${Cap(it(c).n)} fica à ${i?'direita':'esquerda'} ${D.de(nomes[1].n)}.`,`O lado ${i?'direito':'esquerdo'} da tela.`,`${Cap(nomes[1].n)} é o ponto de referência.`); }
    if (l===2) { const k=rnd(1,2); return toca(`O que fica entre ${nomes[k-1].n} e ${nomes[k+1].n}?`,D.grade([r],true),r[k],`${Cap(nomes[k].n)} fica entre ${nomes[k-1].n} e ${nomes[k+1].n}.`,'Entre quer dizer no meio dos dois.'); }
    if (l===3) { const k=rnd(1,2), v=rnd(0,1), j=v?k+pick([-1,1]):(k===1?3:0); return q({p:`${Cap(nomes[k].n)} fica ao lado ${D.de(nomes[j].n)}. Certo ou errado?`,pic:D.grade([r]),opts:[Otxt('Certo'),Otxt('Errado')],ans:v?'Certo':'Errado',cls:'txt',ok:`Ao lado ${D.de(nomes[k].n)} ficam ${nomes[k-1].n} e ${nomes[k+1].n}.`,dica:'Ao lado é logo antes ou logo depois.'}); }
    const k=rnd(0,1)?rnd(0,1):rnd(2,3), d=k<2; return toca(`Saia ${D.de(nomes[k].n)} e ande 2 lugares para a ${d?'direita':'esquerda'}. Aonde você chega?`,D.grade([r.map((x,i)=>i===k?'*'+x:x)],true),r[d?k+2:k-2],`Você chega ${D.em(nomes[d?k+2:k-2].n).replace(/^n/,'a').replace(/^aa /,'à ').replace(/^ao /,'ao ')}.`,'Conte um lugar de cada vez.');
  });
  const COISAS=['bola','flor','gato','livro','pipa','carro','cachorro','coelho'];
  const dir2g=G(1,'dir2g','A direita de quem está de frente','EF02GE10',[
    txt('A Nina de frente para você',D.cie('nina_frente_dir',210),'A Nina levantou a mão direita dela. Para você, essa mão aparece do lado esquerdo.'),
    txt('Os lados trocam',D.grade([['gato','*nina_frente:Nina','bola']]),'O gato está à direita da Nina. A bola está à esquerda dela.')],l=>{
    const [a,b]=shuffle(COISAS), d=rnd(0,1), lado=d?'direita':'esquerda', fig=d?'nina_frente_dir':'nina_frente_esq', dica='Quando ela está de frente, os lados trocam.';
    if (l===1) { const baixa=rnd(0,1), r=baixa?(d?'esquerda':'direita'):lado; return q({p:`A Nina está de frente. Que mão dela está ${baixa?'abaixada':'levantada'}?`,pic:D.cie(fig,190),opts:shuffle(['Direita','Esquerda']).map(Otxt),ans:Cap(r),cls:'txt',ok:`É a mão ${r} dela.`,dica,ajuda:'A direita dela fica do seu lado esquerdo.'}); }
    if (l===2) return q({p:`A Nina está de frente. ${rnd(0,1)?`Em qual figura ela levantou a mão ${lado}?`:`Onde está levantada a mão ${lado} dela?`}`,opts:shuffle(['nina_frente_dir','nina_frente_esq']).map(k=>({v:k,h:D.cie(k,190),a:'figura'})),ans:fig,cls:'figs',ok:`Esta é a mão ${lado} dela.`,dica});
    if (l===3) return toca(`O que está à ${lado} da Nina, que está de frente?`,D.grade([[a,'*nina_frente:Nina',b]],true),d?a:b,`${Cap(it(d?a:b).n)} está à ${lado} da Nina.`,dica);
    const fr=rnd(0,1), al=fr?(d?a:b):(d?b:a); return toca(`A Nina está de ${fr?'frente':'costas'}. O que está à ${lado} dela?`,D.grade([[a,`*nina_${fr?'frente':'costas'}:Nina`,b]],true),al,`${Cap(it(al).n)} está à ${lado} dela.`,fr?dica:'De costas, os lados dela são iguais aos seus.');
  });
  const ALUNOS=['Bia','Léo','Ana','Davi','Caio'];
  const sala=(m,ref,t=true)=>D.grade([['*prof_mesa:a mesa da professora',null,'*porta'],...m.map(r=>r.map(k=>k===ref?'*'+k:k))],t);
  const sal2g=G(1,'sal2g','A planta da sala','EF02GE09',[
    txt('A sala vista de cima',D.grade([['prof_mesa:mesa da professora',null,'porta'],['Bia','Léo','Ana']]),'A planta mostra a sala como se a olhássemos do teto. A primeira fila fica perto da mesa da professora.'),
    txt('Cada carteira tem um lugar',D.grade([['Bia','Léo'],['Ana','Davi']]),'O Léo está à direita da Bia. A Ana está atrás da Bia.')],l=>{
    const s=shuffle([...ALUNOS,'Nina']), m=[s.slice(0,3),s.slice(3,6)];
    if (l===1) { const c=pick([0,2]), al=m[0][c]; return toca(`Quem está na primeira fila, mais perto da ${c?'porta':'mesa da professora'}?`,sala(m),al,`${Cap(it(al).n)} está mais perto da ${c?'porta':'mesa da professora'}.`,'A primeira fila é a de cima.','A primeira fila é a de cima.'); }
    if (l===2) { const k=rnd(0,2), al=m[1][k], r=m[0][k]; return toca(`Quem senta logo atrás ${D.de(it(r).n)}?`,sala(m,r),al,`${Cap(it(al).n)} senta atrás ${D.de(it(r).n)}.`,'Atrás é mais longe da mesa da professora.'); }
    const f=rnd(0,1), d=rnd(0,1), k=d?rnd(0,1):rnd(1,2), r=m[f][k];
    if (l===3) { const al=m[f][k+(d?1:-1)]; return toca(`Na planta, quem está logo à ${d?'direita':'esquerda'} ${D.de(it(r).n)}?`,sala(m,r),al,`${Cap(it(al).n)} está à ${d?'direita':'esquerda'} ${D.de(it(r).n)}.`,'Ache o quadro marcado e olhe para o lado.'); }
    const fi=rnd(1,2), po=rnd(1,3), al=m[fi-1][po-1]; return toca(`Quem está na fila ${fi}, no lugar ${po}, contando da esquerda?`,sala(m),al,`Fila ${fi}, lugar ${po}: ${it(al).n}.`,'A fila 1 é a mais perto da mesa da professora.');
  });
  const VIS=[['escola','escola_cima','escola_obliqua'],['casa','casa_cima'],['carro','carro_cima'],['árvore','arvore_cima'],['mesa','mesa_cima'],['cadeira','cadeira_cima'],['cama','cama_cima']];
  const obl2g=G(1,'obl2g','De frente, do alto e de lado','EF02GE09',[
    txt('A mesma escola',D.faixa(['escola:de frente','escola_obliqua:do alto e de lado','escola_cima:bem de cima'],true,''),'Da rua, vemos a escola de frente. De um morro, vemos do alto e de lado. Do avião, vemos só o telhado.'),
    txt('A mesma casa',D.faixa(['casa:de frente','casa_cima:de cima'],true,'→'),'De cima, aparece o telhado. As plantas e os mapas mostram os lugares de cima.')],l=>{
    const x=pick(VIS), i=it(x[0]), oa=/^a /.test(i.n)?'a':'o', fig=t=>({v:t,h:D.cie(t,150),a:'figura'});
    if (l===1) return q({p:`Qual figura mostra ${i.n} vist${oa} de cima?`,pic:D.cie(i.f,120),opts:falso(x[1],VIS.map(v=>v[1]),2).map(fig),ans:x[1],cls:'figs',ok:`De cima, ${i.n} é assim.`,dica:'Pense no que o passarinho vê.',ajuda:'Pense no que o passarinho vê.'});
    if (l===2) { const t=pick([['escola','de frente'],['escola_obliqua','do alto e de lado'],['escola_cima','bem de cima'],['casa','de frente'],['casa_cima','bem de cima'],['carro_cima','bem de cima'],['mesa_cima','bem de cima']]); return q({p:'De onde foi vista esta figura?',pic:D.cie(t[0],170),opts:['De frente','Do alto e de lado','Bem de cima'].map(Otxt),ans:Cap(t[1]),cls:'txt cie-txt',ok:`A figura foi vista ${t[1]}.`,dica:t[1]==='bem de cima'?'Só aparece a parte do alto.':t[1]==='de frente'?'Aparecem a porta ou a parede da frente.':'Aparecem o telhado e as paredes.'}); }
    if (l===3) return q({p:'O que é isto, visto de cima?',pic:D.cie(x[1],150),opts:falso(x[0],VIS.map(v=>v[0]),3).map(t=>Ofig(t)),ans:i.b,cls:'figs',ok:`É ${i.n}.`,dica:'Olhe bem a forma.'});
    const [p,c,e,o]=pick([['Estou na calçada, em frente à escola. Como eu a vejo?','escola',['escola_cima','escola_obliqua'],'Da calçada, vemos a escola de frente.'],['Estou no avião, bem em cima da escola. Como eu a vejo?','escola_cima',['escola','escola_obliqua'],'Bem de cima, só aparece o telhado.'],['Estou no alto de um morro perto da escola. Como eu a vejo?','escola_obliqua',['escola_cima','escola'],'Do morro, vemos o telhado e também as paredes.']]);
    return q({p,opts:shuffle([c,...e]).map(fig),ans:c,cls:'figs',ok:o,dica:o});
  });
  MOD(2,'Módulo 1 · Onde estou',[ref2g,dir2g,sal2g,obl2g],'geo');

  /* ---------- 2 · O Sol e o tempo ---------- */
  const nas2g=G(2,'nas2g','Onde o Sol aparece e some','EF02GE06',[
    txt('O nascente',D.cie('amanhecer',210),'De manhã, o Sol aparece no nascente. Esse lado é o leste.'),
    txt('O poente',D.cie('poente',210),'No fim da tarde, o Sol some no poente. Esse lado é o oeste.')],l=>{
    const m=rnd(0,1), nas='O Sol aparece no nascente, que é o leste.', poe='O Sol some no poente, que é o oeste.', ok=m?nas:poe;
    if (l===1) { const v=pick([[`Qual figura mostra o Sol ${m?'aparecendo de manhã':'sumindo no fim da tarde'}?`],[`Qual figura mostra o ${m?'nascente':'poente'}?`],[`Qual figura mostra o ${m?'começo':'fim'} do dia?`]])[0]; return q({p:v,opts:shuffle(['amanhecer:de manhã','poente:no fim da tarde']).map(t=>Ofig(t)),ans:m?'de manhã':'no fim da tarde',cls:'figs',ok,dica:ok,ajuda:ok}); }
    if (l===2) return q({p:pick([`Em que lado o Sol ${m?'aparece de manhã':'some no fim da tarde'}?`,`Como se chama o lado onde o Sol ${m?'nasce':'se põe'}?`]),pic:D.cie(m?'amanhecer':'poente',170),opts:shuffle(['Nascente','Poente']).map(Otxt),ans:m?'Nascente':'Poente',cls:'txt',ok,dica:ok});
    const viz=(a,b)=>D.grade([['*amanhecer:nascente',a,'*casa',b,'*poente']],l===3), [a,b]=shuffle(['escola','padaria','praca','igreja','mercado','hospital']), c=m?a:b;
    if (l===3) return toca(`O que fica do lado do ${m?'nascente':'poente'}?`,viz(a,b),c,`${Cap(it(c).n)} fica do lado do ${m?'nascente':'poente'}.`,'O Sol marcado mostra o lado.');
    const [p,r,e,o]=pick([['Bia viu o Sol nascer pela janela do quarto. Para que lado fica a janela?','Leste',['Oeste'],'O Sol nasce no leste.'],['Léo viu o Sol se pôr atrás do morro. Para que lado fica o morro?','Oeste',['Leste'],'O Sol se põe no oeste.'],['São 6 horas da manhã. De que lado está o Sol?','Leste',['Oeste'],'De manhã o Sol está do lado leste.'],['São 5 horas da tarde. De que lado está o Sol?','Oeste',['Leste'],'No fim da tarde o Sol está do lado oeste.'],['A varanda da Ana recebe o Sol da manhã. Para que lado ela fica?','Leste',['Oeste'],'O Sol da manhã vem do leste.']]);
    return q({p,pic:D.cie(r==='Leste'?'amanhecer':'poente',170),opts:shuffle([r,...e]).map(Otxt),ans:r,cls:'txt',ok:o,dica:o});
  });
  const dia2g=W2(2,'dia2g','O que se faz de dia e de noite','EF02GE06',[
    ['O que costumamos fazer de dia?','O que costumamos fazer de noite?',['escola:ir à escola','bola:jogar bola na praça','feira:ir à feira','regar:regar as plantas'],['dormir:dormir','ceu_escuro:ver as estrelas','lua:ver a Lua no céu escuro'],'De dia o Sol ilumina tudo. De noite fica escuro.','De dia e de noite'],
    ['O que costuma ficar aberto só de dia?','O que fica aberto dia e noite?',['escola','banco','biblioteca','loja'],['hospital','delegacia:a delegacia de polícia','corpo_bombeiros:o Corpo de Bombeiros'],'O hospital, a polícia e os bombeiros não podem parar.','Quem trabalha dia e noite']]);
  const PER=[['manhã',[7,8,9,10,11],'amanhecer'],['tarde',[13,14,15,16,17],'sol_alto'],['noite',[19,20,21,22],'ceu_escuro']];
  const dig=(h,f)=>`<div class="objrow">${D.cie(f,110)}${D.digital(h,0)}</div>`;
  const rel2g=G(2,'rel2g','Manhã, tarde e noite','EF02GE06',[
    txt('As partes do dia',D.faixa(['amanhecer:manhã','sol_alto:tarde','ceu_escuro:noite']),'A manhã vai até o meio-dia. A tarde vai até as 6 horas. Depois vem a noite.'),
    txt('As horas da tarde',D.digital(15,0),'Depois do meio-dia, contamos 13, 14, 15... 15 horas é o mesmo que 3 horas da tarde.')],l=>{
    const [n,hs,f]=pick(PER), h=pick(hs), por=`${h} horas é ${n==='manhã'?'antes do meio-dia':n==='tarde'?'depois do meio-dia':'depois das 6 da tarde'}: ${n}.`;
    if (l===1) return q({p:`São ${h} horas. É que parte do dia?`,pic:dig(h,'relógio'),opts:PER.map(x=>Ofig(x[2]+':'+x[0])),ans:n,cls:'figs',ok:por,dica:por,ajuda:'Manhã: até 12. Tarde: de 12 a 18. Noite: depois de 18.'});
    if (l===2) return q({p:`Qual relógio mostra um horário da ${n}?`,pic:D.cie(f,120),opts:shuffle([h,...PER.filter(x=>x[0]!==n).map(x=>pick(x[1]))]).map(x=>Otxt(`${x}:00`)),ans:`${h}:00`,cls:'txt',ok:por,dica:'Manhã: até 12. Tarde: de 12 a 18. Noite: depois de 18.'});
    if (l===3) { const t=rnd(13,21); return conta(`O relógio marca ${t} horas. São quantas horas da ${t<18?'tarde':'noite'}?`,dig(t,t<18?'sol_alto':'ceu_escuro'),`${t} − 12 = {?}`,t-12,`${t} horas é o mesmo que ${t-12} da ${t<18?'tarde':'noite'}.`,`Tire 12 de ${t}.`); }
    const [p,a,b]=pick([['A aula vai das 7 às 11 horas. Quantas horas ela dura?',7,11],['A loja abre às 9 e fecha às 18 horas. Quantas horas fica aberta?',9,18],['O jogo vai das 14 às 16 horas. Quantas horas ele dura?',14,16],['O ônibus sai às 13 e chega às 17 horas. Quantas horas ele viaja?',13,17]]); return conta(p,`<div class="objrow">${D.digital(a,0)}${D.cie('relógio',90)}${D.digital(b,0)}</div>`,`${b} − ${a} = {?}`,b-a,`São ${b-a} horas.`,`Conte de ${a} até ${b}.`);
  });
  const est2g=K(2,'est2g','As estações e a paisagem','EF02GE06',{'verão':['a estação mais quente','verao'],'outono':['as folhas de muitas árvores caem','folha_seca'],'inverno':['a estação mais fria','inverno'],'primavera':['muitas plantas dão flores','flor']},[
    ['chapeu_sol:o chapéu de Sol','verão'],['sorvete:o sorvete para refrescar','verão'],['litoral:a praia cheia','verão'],['folhas_caindo:as folhas caindo','outono'],['folha_seca:o chão com folhas secas','outono'],['casaco','inverno'],['chocolate_quente:o chocolate quente','inverno'],['bota:a bota de frio','inverno'],['jardim:o jardim florido','primavera'],['flor:a flor se abrindo','primavera']],{q:'Com qual estação combina {}?',g:'O que combina com esta estação: {}?',n:'O que não combina com esta estação: {}?'});
  MOD(2,'Módulo 2 · O Sol e o tempo',[nas2g,dia2g,rel2g,est2g],'geo');

  /* ---------- 3 · Paisagem ---------- */
  const nat2g=K(3,'nat2g','Da natureza ou das pessoas','EF02GE05',{'a natureza':['já existia antes das construções','montanha'],'as pessoas':['alguém construiu ou fabricou','ponte']},[
    ['montanha','a natureza'],['cachoeira','a natureza'],['riacho','a natureza'],['floresta','a natureza'],['litoral:a praia','a natureza'],['nuvem','a natureza'],['ponte','as pessoas'],['predio','as pessoas'],['estrada','as pessoas'],['praca','as pessoas'],['semaforo','as pessoas'],['igreja','as pessoas']],{q:'Quem fez {}?',g:'O que foi feito {por}?',n:'O que não foi feito {por}?'});
  const mud2g=G(3,'mud2g','O lugar que mudou','EF02GE05',[
    txt('O mesmo lugar em três tempos',D.faixa(['antes_lugar:primeiro','lugar_vila:depois','lugar_cidade:hoje']),'Primeiro havia só mata e rio. Depois vieram casas. Hoje há prédios e ruas.'),
    txt('O que muda',D.faixa(['floresta:a mata','estrada:a estrada']),'Para abrir a estrada, as pessoas tiraram parte da mata.')],l=>{
    const L=['antes_lugar:só a natureza','lugar_vila:as primeiras casas','lugar_cidade:a cidade grande'], N=L.map(x=>it(x).b);
    if (l===1) { const u=rnd(0,1); return q({p:u?pick(['Qual figura mostra o lugar hoje, com prédios?','Qual lugar tem mais prédios?']):pick(['Qual figura mostra o lugar antes das casas?','Qual lugar não tem nenhuma casa?']),opts:shuffle([L[0],L[2]]).map(t=>Ofig(t)),ans:u?N[2]:N[0],cls:'figs',ok:'Primeiro só a natureza. Depois a cidade.',dica:'Procure os prédios.',ajuda:'A mata veio antes dos prédios.'}); }
    if (l===2) { const i=rnd(0,2); return q({p:'Qual figura falta?',pic:D.faixa(L.map((x,k)=>k===i?'?':x)),opts:shuffle(L).map(t=>Ofig(t)),ans:N[i],cls:'figs',ok:'Natureza, primeiras casas e cidade grande.',dica:'O lugar foi ganhando casas.'}); }
    if (l===3) { const [p,c,e,o]=pick([['O que diminuiu quando a cidade cresceu?','As árvores',['Os prédios','As ruas'],'As árvores deram lugar às ruas e aos prédios.'],['O que aumentou quando a cidade cresceu?','Os prédios',['As árvores','Os bichos da mata'],'Mais gente precisa de mais moradias.'],['O que continuou no mesmo lugar?','O rio',['A mata toda','O silêncio'],'O rio ainda passa ali. Precisamos cuidar dele.']]); return q({p,pic:D.faixa([L[0],L[2]]),opts:shuffle([c,...e]).map(Otxt),ans:c,cls:'txt cie-txt',ok:o,dica:o}); }
    const [t,p,c,e,o]=pick([['estrada','Por que as pessoas abrem estradas?','Para ir de um lugar a outro',['Para a mata crescer','Para fazer chover'],'A estrada liga lugares.'],['ponte','Por que as pessoas constroem pontes?','Para atravessar o rio',['Para secar o rio','Para pescar mais'],'A ponte liga os dois lados do rio.'],['praca','Por que as pessoas fazem praças?','Para passear e descansar',['Para estacionar aviões','Para plantar trigo'],'A praça é um lugar de todos.'],['agricultura:a plantação','Por que as pessoas aram a terra?','Para plantar alimentos',['Para fazer prédios','Para juntar lixo'],'Da plantação vem a comida.']]); return q({p,pic:CIE.fig(t,170),opts:shuffle([c,...e]).map(Otxt),ans:c,cls:'txt cie-txt',ok:o,dica:o});
  });
  const sol2g=K(3,'sol2g','Para que servem o solo e a água','EF02GE11',{'solo':['a terra onde plantamos e construímos','solo'],'água':['usamos para beber, lavar e navegar','agua']},[
    ['horta:plantar a horta','solo'],['casa:apoiar as casas','solo'],['tijolo:conseguir barro para o tijolo','solo'],['gado:criar o gado no pasto','solo'],['plantar_arvore:plantar árvores','solo'],['beber_agua:matar a sede','água'],['lavar_maos:lavar as mãos','água'],['barco:navegar de barco','água'],['peixe:criar peixes','água'],['banho:tomar banho','água']],{q:'De que precisamos para {}?',g:'Para que usamos este recurso: {}?',n:'Só um não é uso deste recurso: {}. Qual?'});
  const cui2g=E(3,'cui2g','Cuidar da água e do solo','EF02GE11',[
    ['fechar_torneira','Fechar a torneira ao escovar os dentes.',true,'Assim não desperdiçamos água.'],['plantar_arvore','Plantar árvores perto do rio.',true,'As raízes seguram a terra.'],['reciclar','Separar o lixo para reciclar.',true,'Menos lixo vai para o solo.'],['reusar_agua','Reusar a água para lavar o quintal.',true,'A mesma água serve duas vezes.'],
    ['poluicao_rio','Jogar lixo no rio.',false,'O lixo suja a água e mata os peixes.'],['lavar_calcada','Lavar a calçada com a mangueira.',false,'Gasta muita água. Use a vassoura.'],['queimar_lixo','Queimar lixo no quintal.',false,'A fumaça suja o ar e o fogo estraga o solo.'],['desmatamento','Derrubar toda a mata.',false,'Sem raízes, a chuva leva a terra embora.']]);
  MOD(2,'Módulo 3 · Paisagem',[nat2g,mud2g,sol2g,cui2g],'geo');

  /* ---------- 4 · Campo e cidade ---------- */
  const cam2g=K(4,'cam2g','É do campo ou da cidade?','EF02GE04',{'no campo':['tem plantações, criações e poucas casas','rural'],'na cidade':['tem muitas casas, ruas e lojas','urbana']},[
    ['trator','no campo'],['agricultura:a plantação','no campo'],['gado','no campo'],['galinha','no campo'],['sitio','no campo'],['colheitadeira','no campo'],['predio','na cidade'],['metro','na cidade'],['semaforo','na cidade'],['cinema','na cidade'],['banco','na cidade'],['faixa_pedestre','na cidade']],{q:'Onde é mais comum ver {}?',g:'O que é mais comum {}?',n:'O que não é comum {}?'});
  const prd2g=R(4,'prd2g','De onde vem?','EF02GE07',{ab:'De onde vem {}?',ba:'O que fazemos ou tiramos {de}?',par:'{a} vem {de_b}?'},[
    ['leite','vaca','A vaca dá o leite.'],['ovo','galinha','A galinha bota o ovo.'],['pão','trigo','Do trigo se faz a farinha, e da farinha, o pão.'],['suco:o suco de laranja','laranja','A laranja espremida vira suco.'],['chocolate','cacau','O chocolate é feito da semente do cacau.'],['la:a lã','ovelha','A lã é o pelo da ovelha.']]);
  const ext2g=K(4,'ext2g','Extrair, plantar ou fabricar','EF02GE07',{'extrair':['tirar da natureza algo que já estava lá','pescador'],'plantar e criar':['cuidar da terra e dos animais','agricultor'],'fabricar':['transformar uma coisa em outra','fabrica']},[
    ['pescador:pescar no mar','extrair'],['castanha:colher castanhas na floresta','extrair'],['sal:tirar sal da água do mar','extrair'],['mineracao:tirar pedras da terra','extrair'],['agricultura:cultivar milho','plantar e criar'],['gado:criar gado','plantar e criar'],['galinha:criar galinhas','plantar e criar'],['horta:cuidar da horta','plantar e criar'],['chocolate:fazer chocolate','fabricar'],['sapato:costurar sapatos','fabricar'],['moveis:montar móveis','fabricar'],['tecido:tecer panos','fabricar']],{q:'{} é que tipo de trabalho?',g:'Qual destes trabalhos é {}?',n:'Qual destes trabalhos não é {}?'});
  const imp2g=W2(4,'imp2g','O trabalho e o ambiente','EF02GE07',[
    ['Qual figura mostra um dano à natureza?','Qual figura mostra um cuidado?',['desmatamento','poluicao_rio:o rio poluído','lixao','fabrica:a fumaça sem filtro'],['plantar_arvore:plantar árvores','reciclar','mata_ciliar:a mata na beira do rio'],'Desmatar e poluir faz mal às plantas, aos animais e a nós.','Quando o trabalho faz mal'],
    ['O que ajuda a cuidar da natureza?','O que faz mal à natureza?',['reciclar','plantar_arvore:plantar árvores','agua_tratada:tratar a água','mata_ciliar:deixar a mata na beira do rio'],['queimar_lixo:queimar o lixo','desmatamento','poluicao_rio:sujar o rio'],'Dá para trabalhar e cuidar do lugar ao mesmo tempo.','Quando o trabalho cuida']]);
  MOD(2,'Módulo 4 · Campo e cidade',[cam2g,prd2g,ext2g,imp2g],'geo');

  /* ---------- 5 · O bairro ---------- */
  const bai2g=A(5,'bai2g','O que tem no bairro','EF02GE01',[
    ['escola','É onde as crianças estudam.'],['posto_saude','É onde tomamos vacina.'],['mercado','É onde compramos comida.'],['praca','É um lugar aberto, com bancos e árvores.'],['padaria','É onde fazem e vendem pão.'],['farmacia','É onde compramos remédios.'],['parque','Tem brinquedos e muita área verde.']],{quem:'Que lugar é?'});
  const ser2g=P(5,'ser2g','Que lugar resolve?','EF02GE01',[
    ['atendimento:a criança com febre','Bia está com febre.','Ir ao posto de saúde',['Ir ao cinema','Ir ao banco'],'No posto há médicos e enfermeiros.','Aonde ela deve ir?'],
    ['carta','Léo quer mandar uma carta.','Ir ao correio',['Ir à farmácia','Ir à quadra'],'O correio leva cartas e pacotes.','Aonde ele deve ir?'],
    ['livro','Ana quer pegar um livro emprestado.','Ir à biblioteca',['Ir à padaria','Ir à delegacia'],'A biblioteca empresta livros.','Aonde ela deve ir?'],
    ['fogo','Um prédio está pegando fogo.','Os bombeiros',['O carteiro','O padeiro'],'O telefone dos bombeiros é 193.','Quem devemos chamar?'],
    ['pão','Acabou o pão em casa.','Ir à padaria',['Ir ao hospital','Ir ao correio'],'A padaria faz pão todos os dias.','Aonde ir?'],
    ['dinheiro','O pai precisa tirar dinheiro da conta.','Ir ao banco',['Ir à biblioteca','Ir ao parque'],'O banco guarda o dinheiro das pessoas.','Aonde ele deve ir?'],
    ['remedio:o remédio','A avó precisa comprar o remédio.','Ir à farmácia',['Ir à escola','Ir ao teatro'],'A farmácia vende remédios.','Aonde ela deve ir?']]);
  const viz2g=E(5,'viz2g','Viver com os vizinhos','EF02GE02',[
    ['conversar','Cumprimentar os vizinhos.',true,'A gentileza aproxima as pessoas.'],['ajudar:ajudar','Ajudar a vizinha com as sacolas.',true,'Vizinhos podem se ajudar.'],['lixeira','Jogar o lixo na lixeira do prédio.',true,'O lugar é de todos.'],['dormir','Falar baixo à noite.',true,'As pessoas estão dormindo.'],
    ['caixa_som:o som alto','Ouvir som alto de madrugada.',false,'O barulho não deixa os vizinhos dormirem.'],['lixo_chao:o lixo no chão','Jogar lixo na calçada.',false,'O lixo atrai bichos e entope bueiros.'],['bola_rua','Jogar bola no meio da rua.',false,'Há carros passando. Use a praça ou a quadra.'],['riscar_parede:riscar a parede','Riscar o muro do vizinho.',false,'O muro é de outra pessoa.']]);
  const mig2g=C(5,'mig2g','Quem veio de outro lugar','EF02GE01',[
    ['familia_grande:os migrantes','as pessoas que se mudam de um lugar para outro','Um dia, eles arrumaram as malas e mudaram de cidade.'],
    ['caminhao:a mudança','a viagem com móveis e roupas para uma casa nova','O caminhão leva tudo para o novo endereço.'],
    ['trabalhadores:o trabalho','um motivo comum para mudar de cidade','Muita gente se muda para conseguir um emprego.'],
    ['feijoada:a comida de família','a receita que a pessoa leva para o lugar novo','A avó ensina, e o cheiro lembra a terra dela.'],
    ['quadrilha:a festa','a comemoração que os moradores fazem juntos','Tem música, dança e gente de todo lugar.']]);
  MOD(2,'Módulo 5 · O bairro',[bai2g,ser2g,viz2g,mig2g],'geo');

  /* ---------- 6 · Trabalho no bairro ---------- */
  const pro2g=R(6,'pro2g','Cada profissional e seu instrumento','EF02GE07',{ab:'O que {} usa no trabalho?',ba:'Quem usa {} no trabalho?',par:'{a} usa {b} no trabalho?'},[
    ['medica','estetoscopio','O estetoscópio serve para ouvir o coração.'],['cabeleireira','tesoura','A tesoura corta o cabelo.'],['agricultor','enxada','A enxada prepara a terra.'],['professora','lousa','A professora escreve na lousa.'],['pintor','rolo_tinta','O rolo de tinta pinta as paredes.'],['carteiro','carta','O carteiro entrega cartas.'],['bombeiro','mangueira','A mangueira joga água no fogo.']]);
  const ond2g=R(6,'ond2g','Onde cada um trabalha','EF02GE07',{ab:'Onde trabalha {}?',ba:'Quem trabalha {em}?',par:'{a} trabalha {em_b}?'},[
    ['medica','hospital','A médica atende no hospital.'],['professora','sala_aula','A professora ensina na sala de aula.'],['padeiro','padaria','O padeiro faz pão na padaria.'],['agricultor','agricultura:a plantação','O agricultor cuida da plantação.'],['pescador','barco','O pescador trabalha no barco.'],['bibliotecaria:a bibliotecária','biblioteca','A bibliotecária cuida dos livros.']]);
  const sev2g=K(6,'sev2g','Produto ou serviço?','EF02GE07',{'produto':['uma coisa que alguém faz e vende','pão'],'serviço':['algo que alguém faz por nós','cabeleireira']},[
    ['pão','produto'],['sapato','produto'],['bolo','produto'],['cadeira','produto'],['suco','produto'],['cabeleireira:o corte de cabelo','serviço'],['medica:a consulta médica','serviço'],['professora:a aula','serviço'],['carteiro:a entrega de cartas','serviço'],['ônibus:a viagem de ônibus','serviço']],{q:'{} é produto ou serviço?',g:'Qual destes é um {}?',n:'Só um não é {}. Qual?'});
  const cos2g=C(6,'cos2g','Costumes de cada lugar','EF02GE04',[
    ['chimarrao:o chimarrão','uma bebida quente de erva-mate muito comum no Sul','Fica na cuia e se bebe pela bomba.'],
    ['tapioca','uma comida de goma de mandioca, de origem indígena','É branca, feita na frigideira e recheada.'],
    ['cuscuz','uma comida de milho muito comum no Nordeste','É amarelo e cozido no vapor.'],
    ['quadrilha:a festa junina','a festa de junho, com fogueira e quadrilha','Tem bandeirinhas, milho e dança.'],
    ['rede_dormir:a rede','um tecido pendurado para dormir, criado por povos indígenas','Ela balança e é fresca nos dias quentes.'],
    ['frevo:o frevo','uma dança de Pernambuco com sombrinha colorida','Os passos são rápidos, com pulos.']]);
  MOD(2,'Módulo 6 · Trabalho no bairro',[pro2g,ond2g,sev2g,cos2g],'geo');

  /* ---------- 7 · Transportes ---------- */
  const tpt2g=K(7,'tpt2g','Terra, água ou ar','EF02GE03',{'terrestre':['anda na terra: rua, estrada ou trilho','estrada'],'aquático':['anda na água: mar, rio ou lago','mar_via'],'aéreo':['voa pelo ar','ceu_via']},[
    ['carro','terrestre'],['ônibus','terrestre'],['trem','terrestre'],['bicicleta','terrestre'],['caminhao','terrestre'],['metro','terrestre'],['barco','aquático'],['navio','aquático'],['canoa','aquático'],['balsa','aquático'],['avião','aéreo'],['helicóptero','aéreo'],['balao','aéreo']],{q:'Que tipo de transporte é {}?',g:'Qual é um transporte {}?',n:'Qual não é um transporte {}?'});
  const pub2g=K(7,'pub2g','Coletivo ou particular','EF02GE03',{'coletivo':['leva muita gente que nem se conhece','ônibus'],'particular':['é de uma pessoa ou de uma família','carro']},[
    ['ônibus','coletivo'],['metro','coletivo'],['trem','coletivo'],['balsa','coletivo'],['avião:o avião de passageiros','coletivo'],['carro','particular'],['moto','particular'],['bicicleta','particular'],['patinete','particular']],{q:'{} é que tipo de transporte?',g:'Qual é um transporte {}?',n:'Qual não é um transporte {}?'});
  const prt2g=R(7,'prt2g','De onde cada um parte','EF02GE03',{ab:'De onde parte {}?',ba:'Que transporte parte {de}?',par:'{a} parte {de_b}?'},[
    ['ônibus','rodoviaria','O ônibus de viagem parte da rodoviária.'],['navio','porto','O navio parte do porto.'],['avião','aeroporto','O avião parte do aeroporto.'],['trem','estacao','O trem parte da estação.'],['carro','garagem_casa:a garagem','O carro da família sai da garagem.']]);
  const ris2g=E(7,'ris2g','Usar bem os transportes','EF02GE03',[
    ['cinto','Usar o cinto de segurança.',true,'Ele protege em uma freada.'],['cadeirinha','Levar a criança na cadeirinha.',true,'Ela segura bem o corpo da criança.'],['capacete_bici','Usar capacete na bicicleta.',true,'Ele protege a cabeça.'],['ônibus','Usar o ônibus em vez do carro.',true,'Menos carros na rua, menos fumaça no ar.'],
    ['sem_cinto','Andar de carro sem cinto.',false,'Em uma freada, a pessoa pode se machucar.'],['janela_onibus','Pôr o braço para fora da janela.',false,'Outro carro pode passar muito perto.'],['bici_sem_capacete','Pedalar sem capacete.',false,'Em uma queda, a cabeça fica sem proteção.'],['caminhao','Deixar o motor soltando muita fumaça.',false,'A fumaça suja o ar que respiramos.']]);
  MOD(2,'Módulo 7 · Transportes',[tpt2g,pub2g,prt2g,ris2g],'geo');

  /* ---------- 8 · Trânsito ---------- */
  const sem2g=R(8,'sem2g','Os dois semáforos','EF02GE10',{ab:'O que quer dizer {}?',ba:'Que sinal quer dizer: {}?',par:'{a} quer dizer: {b}?'},[
    ['sem_vermelho:a luz vermelha dos carros','placa_pare:o carro para','No vermelho, o carro para.'],['sem_amarelo:a luz amarela dos carros','olho:o motorista se prepara para parar','O amarelo avisa que o vermelho vai acender.'],['sem_verde:a luz verde dos carros','carro:o carro segue','No verde, o carro segue.'],['ped_vermelho:o bonequinho vermelho','andar_calcada:o pedestre espera','No bonequinho vermelho, espere na calçada.'],['ped_verde:o bonequinho verde','atravessar_faixa:o pedestre atravessa','No bonequinho verde, atravesse na faixa.']]);
  const sin2g=C(8,'sin2g','Os sinais do trânsito','EF02GE10',[
    ['semaforo','o sinal de luzes que organiza a passagem','Tem luz vermelha, amarela e verde.'],['faixa_pedestre:a faixa de pedestres','o conjunto de listras brancas pintadas no chão','É ali que o pedestre atravessa a rua.'],['placa_pare:a placa Pare','a placa vermelha de oito lados','O motorista precisa parar e olhar.'],['apito:o apito','o sinal de som usado pelo agente de trânsito','Um sopro curto avisa: siga.'],['placa_estacionar:a placa Proibido estacionar','a placa com a letra E riscada','Ninguém pode deixar o carro ali.'],['placa_lombada:a placa de lombada','a placa que avisa de uma elevação na rua','O motorista vai mais devagar para não pular.']]);
  const ati2g=E(8,'ati2g','Atitudes no trânsito','EF02GE10',[
    ['atravessar_faixa','Atravessar na faixa.',true,'É o lugar do pedestre.'],['andar_calcada','Andar na calçada.',true,'A calçada é do pedestre.'],['ped_verde','Esperar o bonequinho verde.',true,'Assim os carros já pararam.'],['cinto','Pôr o cinto antes de o carro sair.',true,'O cinto protege até em viagens curtas.'],
    ['celular_rua','Atravessar olhando o celular.',false,'Não dá para ver nem ouvir os carros.'],['atravessar_fora','Atravessar entre os carros parados.',false,'O motorista não consegue ver você.'],['bola_rua','Correr atrás da bola na rua.',false,'Pare na calçada e chame um adulto.'],['janela_onibus','Pôr a cabeça para fora do ônibus.',false,'É muito perigoso.']]);
  const cic2g=W2(8,'cic2g','Pedalar com segurança','EF02GE10',[
    ['O que protege quem pedala?','O que não protege quem pedala?',['capacete_bici:o capacete','bici_capacete:pedalar com capacete','ciclovia'],['celular','guarda_chuva','bola','sorvete'],'Capacete na cabeça e caminho próprio para bicicletas.','O que protege'],
    ['Onde é seguro pedalar?','Onde é perigoso pedalar?',['ciclovia','parque'],['estrada:no meio da estrada','trilho:no trilho do trem','rodoviaria'],'A ciclovia é a pista feita para as bicicletas.','O lugar da bicicleta'],
    ['Que placa fala de bicicletas?','Que placa não fala de bicicletas?',['placa_bici:a placa de bicicletas'],['placa_hospital:a placa de hospital','placa_aeroporto:a placa de aeroporto','placa_escola:a placa de escola'],'A placa com a bicicleta avisa que ciclistas passam ali.','A placa das bicicletas']]);
  MOD(2,'Módulo 8 · Trânsito',[sem2g,sin2g,ati2g,cic2g],'geo');

  /* ---------- 9 · Comunicação e caminhos ---------- */
  const cmu2g=C(9,'cmu2g','Meios de comunicação','EF02GE03',[
    ['carta','a mensagem escrita que vai pelo correio','Precisa de envelope, selo e endereço.'],['jornal','o meio que conta as notícias do dia por escrito','Pode ser de papel ou na internet.'],['rádio','o meio que leva só o som','Dá para ouvir música e notícias, sem imagem.'],['tv_nova:a televisão','o meio que leva som e imagem para muita gente','Mostra novelas, jogos e desenhos.'],['celular','o aparelho que cabe no bolso e faz chamadas','Também tira fotos e manda mensagens.'],['computador_mesa:o computador','a máquina com teclado e tela que usa a internet','Nele pesquisamos e escrevemos trabalhos.']]);
  const ind2g=K(9,'ind2g','Para um ou para muitos','EF02GE03',{'para uma pessoa':['a mensagem vai para quem você escolheu','carta'],'para muita gente':['a mesma mensagem chega a milhares de pessoas','tv_nova']},[
    ['carta','para uma pessoa'],['telefone:a ligação de telefone','para uma pessoa'],['cartinha:o bilhete','para uma pessoa'],['celular:a mensagem no celular','para uma pessoa'],['tv_nova:o programa de televisão','para muita gente'],['rádio:o programa de rádio','para muita gente'],['jornal','para muita gente'],['panfleto:o cartaz na praça','para muita gente'],['livro:o livro da biblioteca','para muita gente']],{q:'Para quem vai {}?',g:'O que leva a mensagem {}?',n:'O que não leva a mensagem {}?'});
  const ant2g=R(9,'ant2g','A comunicação antes e hoje','EF02GE03',{ab:'Antes era {}. E hoje?',ba:'Hoje é {}. E antes?',par:'Antes era {a}. Hoje é {b}?'},[
    ['telefone_disco:o telefone de fio','celular','O celular não precisa de fio.'],['maquina_escrever:a máquina de escrever','computador_mesa:o computador','O computador apaga e corrige o texto.'],['tv_antiga:a televisão de tubo','tv_nova:a televisão fina','A televisão ficou fina e colorida.'],['carta:a carta pelo correio','celular:a mensagem na hora','A carta levava dias. A mensagem chega na hora.'],['vitrola:a vitrola','ouvir_musica:a música no fone','Hoje levamos a música no bolso.']]);
  const seta={d:'→',e:'←',c:'↑',b:'↓'};
  const map2g=G(9,'map2g','O caminho de casa à escola','EF02GE08',[
    txt('Um mapa do caminho',D.grade([['*casa','→','→'],[null,null,'↓'],[null,null,'*escola']]),'As setas mostram o caminho: duas vezes para a direita e depois para baixo.'),
    txt('O que há no caminho',D.grade([['*casa','→','padaria'],[null,null,'↓'],[null,null,'*escola']]),'No caminho, passo pela padaria. Ela é um ponto de referência.')],l=>{
    const A=shuffle(['escola','padaria','praca','mercado','igreja','farmacia','hospital']);
    if (l===1) { const [a,b]=A, cima=rnd(0,1), al=cima?a:b; return toca('Siga as setas. Aonde o caminho chega?',D.grade([[null,cima?'→':null,cima?a:'?'].map(x=>x==='?'?a:x),['*casa',cima?'↑':'↓',null],[null,cima?null:'→',b]],true),al,`O caminho chega ${D.em(it(al).n).replace(/^na /,'à ').replace(/^no /,'ao ')}.`,'Comece na casa e siga as setas.','Comece na casa.'); }
    if (l===2) { const [a,b,c]=A; return toca('Que lugar fica no meio do caminho de casa à igreja?',D.grade([['*casa','→',a==='igreja'?c:a],[b==='igreja'?c:b,null,'↓'],[null,null,'*igreja']],true),a==='igreja'?c:a,`O caminho passa ${D.em(it(a==='igreja'?c:a).n).replace(/^n/,'pel')}.`,'Siga as setas desde a casa.'); }
    const cams=[[[ '*casa','→','→'],[null,null,'↓'],[null,null,'*escola']],[['*casa',null,null],['↓',null,null],['→','→','*escola']],[[null,null,'*escola'],[null,null,'↑'],['*casa','→','→']],[['*escola',null,null],['↑',null,null],['←','←','*casa']]];
    const T=['Direita, direita e para baixo','Para baixo, direita e direita','Direita, direita e para cima','Esquerda, esquerda e para cima'], i=rnd(0,3);
    if (l===3) return q({p:'Como é o caminho de casa até a escola?',pic:D.grade(cams[i]),opts:shuffle([T[i],...shuffle(T.filter((_,k)=>k!==i)).slice(0,2)]).map(Otxt),ans:T[i],cls:'txt cie-txt',ok:`${T[i]}.`,dica:'Siga uma seta de cada vez, saindo da casa.'});
    const [a,b,c,d]=A, dir=rnd(0,1), v=rnd(0,1), al=[[a,b],[c,d]][v][dir]; return toca(`Saia da casa, ande para ${v?'baixo':'cima'} e vire à ${dir?'direita':'esquerda'} da tela. Aonde você chega?`,D.grade([[a,null,b],[null,'*casa',null],[c,null,d]],true),al,`Você chega ${D.em(it(al).n).replace(/^na /,'à ').replace(/^no /,'ao ')}.`,`Primeiro para ${v?'baixo':'cima'}, depois para a ${dir?'direita':'esquerda'}.`);
  });
  MOD(2,'Módulo 9 · Comunicação e caminhos',[cmu2g,ind2g,ant2g,map2g],'geo');
});

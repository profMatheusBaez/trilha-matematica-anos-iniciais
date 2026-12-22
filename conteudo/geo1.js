/* Geografia · 1º ano. Ordem e IDs: docs/PLANO-GEOGRAFIA.md, seção 3. O 1º ano responde quase tudo com desenhos. */
window.TRILHA_CONTEUDO.push(api=>{
  const {MOD,CIE,D,pick,shuffle,rnd}=api, {V,W2,S,K,A,R,E,G}=api.HG.ano(1), {txt,q,Ofig,falso}=CIE, Cap=D.Cap, it=D.item;
  const COISAS=['bola','flor','gato','mochila','livro','pipa','carro','cachorro'];
  const ondeQ=(p,pic,ans,ok,dica,ajuda='')=>q({p,pic,ans:it(ans).b,ok,dica,ajuda});

  /* ---------- 1 · Meu corpo no espaço ---------- */
  const lad1g=G(1,'lad1g','Direita e esquerda','EF01GE09',[
    txt('A mão direita',D.cie('nina_costas_dir',210),'A Nina está de costas. Ela levantou a mão direita.'),
    txt('A mão esquerda',D.cie('nina_costas_esq',210),'Agora ela levantou a mão esquerda.'),
    txt('À direita e à esquerda',D.grade([['gato','*nina_costas:Nina','bola']]),'A bola está à direita da Nina. O gato está à esquerda.')],l=>{
    const [a,b,c,d]=shuffle(COISAS), dir=rnd(0,1), lado=dir?'direita':'esquerda', dica='A mão levantada mostra o lado.', fig=dir?'nina_costas_dir':'nina_costas_esq';
    if (l===1) return ondeQ(`O que está à ${lado} da Nina?`,D.grade([[a,`*${fig}:Nina`,b]],true),dir?b:a,`${Cap(it(dir?b:a).n)} está à ${lado} da Nina.`,dica,`A Nina levantou a mão ${lado}.`);
    if (l===2) return ondeQ(`O que está à ${lado} da Nina?`,D.grade([[a,'*nina_costas:Nina',b]],true),dir?b:a,`${Cap(it(dir?b:a).n)} está à ${lado} da Nina.`,'A Nina está de costas: a direita dela é a sua direita.');
    if (l===3&&rnd(0,1)) return q({p:'Que mão a Nina levantou?',pic:D.cie(fig,190),opts:shuffle(['Direita','Esquerda']).map(CIE.Otxt),ans:Cap(lado),cls:'txt',ok:`É a mão ${lado}.`,dica:'De costas, a direita dela é a sua direita.'});
    if (l===3) return q({p:`Em qual figura a Nina levantou a mão ${lado}?`,opts:shuffle(['nina_costas_dir','nina_costas_esq']).map(k=>({v:k,h:D.cie(k,190),a:k.endsWith('dir')?'figura 1':'figura 2'})),ans:fig,cls:'figs',ok:`Esta é a mão ${lado}.`,dica:'De costas, a direita dela é a sua direita.'});
    const pos=pick(['à direita','à esquerda','acima','abaixo']), alvo={'à direita':b,'à esquerda':a,'acima':c,'abaixo':d}[pos];
    return ondeQ(`O que está ${pos} da Nina?`,D.grade([[null,c,null],[a,'*nina_costas:Nina',b],[null,d,null]],true),alvo,`${Cap(it(alvo).n)} está ${pos} da Nina.`,'Procure o lado certo da Nina.');
  });
  const GENTE=['Bia','Léo','Ana','Nina','Davi','Caio'];
  const fila=(ks,quem,toca=true)=>D.grade([[...ks.map(k=>k===quem?'*'+k:k),'→','*escola']],toca);
  const fra1g=G(1,'fra1g','Na frente e atrás','EF01GE09',[
    txt('A fila vai para a escola',fila(['Bia','Léo'],'',false),'O Léo está mais perto da escola. Ele está na frente. A Bia está atrás.')
    ,txt('No meio da fila',fila(['Ana','Davi','Nina'],'Davi',false),'A Nina está na frente do Davi. A Ana está atrás do Davi.')],l=>{
    const ks=shuffle(GENTE).slice(0,l===1?2:l===4?4:3), n=ks.length;
    if (l===4) { const pri=rnd(0,1); return ondeQ(`Quem está ${pri?'no começo':'no fim'} da fila da escola?`,D.grade([[ks[0],ks[1],ks[2],ks[3]],['→','→','→','*escola']],true),pri?ks[3]:ks[0],`${Cap(it(pri?ks[3]:ks[0]).n)} está ${pri?'no começo':'no fim'} da fila.`,pri?'O começo da fila é perto da escola.':'O fim da fila é longe da escola.'); }
    const i=l===1?rnd(0,1):1, fr=l===1?i===0:rnd(0,1)===1, c=ks[i+(fr?1:-1)], ref=ks[i];
    if (l===1) return ondeQ(`Quem está ${fr?'na frente':'atrás'} na fila da escola?`,fila(ks,''),fr?ks[1]:ks[0],`${Cap(it(fr?ks[1]:ks[0]).n)} está ${fr?'na frente':'atrás'}.`,'Na frente é quem está mais perto da escola.','A escola está à direita.');
    return ondeQ(`Quem está ${fr?'na frente':'atrás'} ${D.de(it(ref).n)}?`,fila(ks,ref),c,`${Cap(it(c).n)} está ${fr?'na frente':'atrás'} ${D.de(it(ref).n)}.`,fr?'Na frente é mais perto da escola.':'Atrás é mais longe da escola.');
  });
  const PC={cima:'em cima da mesa',baixo:'embaixo da mesa',dentro:'dentro do cesto',fora:'fora do cesto'};
  const cim1g=G(1,'cim1g','Em cima, embaixo, dentro e fora','EF01GE09',[
    txt('Em cima e embaixo',`<div class="objrow">${D.cena(D.gato,'cima')}${D.cena(D.gato,'baixo')}</div>`,'O primeiro gato está em cima da mesa. O segundo gato está embaixo da mesa.'),
    txt('Dentro e fora',`<div class="objrow">${D.cena(D.bolaS,'dentro')}${D.cena(D.bolaS,'fora')}</div>`,'A primeira bola está dentro do cesto. A segunda bola está fora.')],l=>{
    const par=l===1?['cima','baixo']:l===2?['dentro','fora']:pick([['cima','baixo'],['dentro','fora']]), k=pick(par), cesto=par[0]==='dentro', x0=pick(cesto?['bola','boneca','flor','livro']:['gato','cachorro','coelho','mochila']), ob=api.F[x0], nome=it(x0).n, p=PC[k];
    if (l<=3) return q({p:`Em qual figura ${nome} está ${p}?`,opts:shuffle(par).map(x=>({v:x,h:D.cena(ob,x),a:PC[x]})),ans:k,cls:'figs',ok:`${Cap(nome)} está ${p}.`,dica:`Procure ${nome} ${p}.`,ajuda:l===1?(k==='cima'?'Em cima é na parte de cima da mesa.':'Embaixo é sob a mesa.'):''});
    return q({p:`${Cap(nome)} está onde?`,pic:D.cena(ob,k),opts:shuffle(par).map(x=>CIE.Otxt(x==='cima'?'Em cima':x==='baixo'?'Embaixo':x==='dentro'?'Dentro':'Fora')),ans:{cima:'Em cima',baixo:'Embaixo',dentro:'Dentro',fora:'Fora'}[k],cls:'txt',ok:`${Cap(nome)} está ${p}.`,dica:'Olhe a figura.'});
  });
  const per1g=G(1,'per1g','Perto e longe','EF01GE09',[
    txt('Perto da Nina',D.grade([['*nina_costas:Nina','bola',null,null,'flor']]),'A bola está perto da Nina. A flor está longe.'),
    txt('Perto da escola',D.grade([['*escola','casa',null,null,'árvore']]),'A casa está perto da escola. A árvore está longe.')],l=>{
    const [a,b,c]=shuffle(COISAS), ref=pick(['nina_costas:Nina','escola:escola','casa:casa']), rn={Nina:'da Nina',escola:'da escola',casa:'da casa'}[it(ref).b], pt=rnd(0,1);
    const esq=l>=3&&rnd(0,1), lin=l<=2?['*'+ref,a,null,null,b]:['*'+ref,a,b,null,c], ult=l<=2?b:c, al=pt?a:ult;
    return ondeQ(`O que está mais ${pt?'perto':'longe'} ${rn}?`,D.grade([esq?[...lin].reverse():lin],true),al,`${Cap(it(al).n)} está mais ${pt?'perto':'longe'} ${rn}.`,pt?'Perto é quase encostado.':'Longe é lá do outro lado.',l===1?(pt?'Perto é quase encostado.':'Longe é lá do outro lado.'):'');
  });
  MOD(1,'Módulo 1 · Meu corpo no espaço',[lad1g,fra1g,cim1g,per1g],'geo');

  /* ---------- 2 · Minha moradia ---------- */
  const mor1g=A(2,'mor1g','Tipos de moradia','EF01GE06',[
    ['casa','Uma família mora nela, e tem telhado e quintal.'],['predio','Tem muitos andares, com uma família em cima da outra.'],['oca','É grande, de madeira e palha, na aldeia.'],['palafita','Fica no alto de estacas, perto do rio.'],['casa_barro','As paredes são de barro.'],['casa_madeira','As paredes são de tábuas de madeira.']],{quem:'Que moradia é?'});
  const cmd1g=A(2,'cmd1g','Os cômodos da casa','EF01GE01',[
    ['quarto','É onde dormimos.'],['cozinha','É onde fazemos a comida.'],['banheiro','É onde tomamos banho.'],['sala_estar','É onde a família conversa e vê televisão.'],['quintal','É a parte de fora, com plantas.']],{quem:'Que lugar da casa é?'});
  const obj1g=K(2,'obj1g','Cada objeto no seu lugar','EF01GE06',{'na cozinha':['onde fazemos a comida','cozinha'],'no quarto':['onde dormimos','quarto'],'no banheiro':['onde tomamos banho','banheiro']},[
    ['panela','na cozinha'],['geladeira','na cozinha'],['fogao','na cozinha'],['prato','na cozinha'],['cama','no quarto'],['camisa','no quarto'],['boneca','no quarto'],['sabonete','no banheiro'],['toalha','no banheiro'],['vaso_sanitario','no banheiro'],['escova','no banheiro']],{q:'Onde fica {}?',g:'O que fica {}?',n:'O que não fica {}?'});
  const ter1g=W2(2,'ter1g','A Terra é a nossa casa','EF01GE01',[
    ['O que é água na Terra?','O que não é água?',['mar_via:o mar','riacho','lago','chuva'],['montanha','floresta','casa','estrada'],'A Terra tem muita água: mares, rios e lagos.','A água da Terra'],
    ['O que fica no ar?','O que não fica no ar?',['nuvem','pipa','avião','ceu_via:o céu azul'],['pedra','carro','árvore','peixe'],'O ar fica em volta de toda a Terra.','O ar da Terra'],
    ['Quem vive na Terra?','O que não é ser vivo?',['crianca','girafa','peixe','flor'],['pedra','carro','cadeira','bola'],'Pessoas, animais e plantas dividem a mesma casa: a Terra.','Quem mora na Terra']]);
  MOD(1,'Módulo 2 · Minha moradia',[mor1g,cmd1g,obj1g,ter1g],'geo');

  /* ---------- 3 · Minha escola ---------- */
  const esc1g=A(3,'esc1g','Os espaços da escola','EF01GE01',[
    ['sala_aula','É onde a turma estuda.'],['biblioteca','É onde ficam os livros.'],['quadra','É onde jogamos bola.'],['patio','É onde brincamos no recreio.'],['secretaria','É onde ficam os documentos dos alunos.'],['banheiro','É onde lavamos as mãos.']],{quem:'Que lugar da escola é?'});
  const sala=(m,ref)=>D.grade([[null,'*lousa',null],...m.map(r=>r.map(k=>k===ref?'*'+k:k))],true);
  const sal1g=G(3,'sal1g','Quem senta perto de mim','EF01GE09',[
    txt('A sala vista de trás',D.grade([[null,'*lousa',null],['Bia','Léo','Ana'],['Davi','Nina','Caio']]),'A Bia, o Léo e a Ana sentam na frente, perto da lousa. O Davi, a Nina e o Caio sentam atrás.'),
    txt('Ao lado',D.grade([['Bia','*Léo','Ana']]),'O Léo senta entre a Bia e a Ana.')],l=>{
    const g=shuffle(GENTE), m=[g.slice(0,3),g.slice(3,6)];
    if (l===4) { const r=rnd(0,1); return ondeQ(`Quem senta entre ${it(m[r][0]).n} e ${it(m[r][2]).n}?`,sala(m,''),m[r][1],`${Cap(it(m[r][1]).n)} senta entre os dois.`,'Entre é no meio dos dois.'); }
    const c=rnd(0,2);
    if (l===1) return ondeQ(`Quem senta atrás ${D.de(it(m[0][c]).n)}?`,sala(m,m[0][c]),m[1][c],`${Cap(it(m[1][c]).n)} senta atrás ${D.de(it(m[0][c]).n)}.`,'Atrás é mais longe da lousa.','Olhe a carteira logo abaixo.');
    if (l===2) return ondeQ(`Quem senta na frente ${D.de(it(m[1][c]).n)}?`,sala(m,m[1][c]),m[0][c],`${Cap(it(m[0][c]).n)} senta na frente ${D.de(it(m[1][c]).n)}.`,'Na frente é mais perto da lousa.');
    const r=rnd(0,1), dir=rnd(0,1); return ondeQ(`Quem senta à ${dir?'direita':'esquerda'} ${D.de(it(m[r][1]).n)}?`,sala(m,m[r][1]),m[r][dir?2:0],`${Cap(it(m[r][dir?2:0]).n)} senta à ${dir?'direita':'esquerda'} ${D.de(it(m[r][1]).n)}.`,'Todos olham para a lousa, como você.');
  });
  const con1g=E(3,'con1g','Conviver bem','EF01GE04',[
    ['na_fila','Esperar a vez na fila.',true,'Assim todos são atendidos.'],['levantar_mao','Levantar a mão para falar.',true,'Assim todos se escutam.'],['compartilhar','Dividir o lanche.',true,'Dividir é cuidar do outro.'],['lixo_no_lixo','Jogar o lixo na lixeira.',true,'A escola fica limpa.'],
    ['empurrar','Empurrar o colega.',false,'Ele pode se machucar.'],['gritar_sala','Gritar na sala.',false,'Ninguém consegue ouvir.'],['excluir','Não deixar o colega brincar.',false,'Todos podem brincar.'],['riscar_parede','Riscar a parede.',false,'A parede é de todos.']]);
  const LUGS=['escola','padaria','praca','mercado','igreja','hospital','biblioteca'], MOVE={'→':[0,1],'←':[0,-1],'↑':[-1,0],'↓':[1,0]};
  const caminho=(l)=>{ const T=l<=2?3:4; let r,c,cam,pos; for(;;){ r=rnd(0,2); c=0; pos=[[r,c]]; cam=[]; for(let i=0;i<(l===1?2:l===2?3:4);i++){ const op=Object.keys(MOVE).filter(k=>k!=='←').filter(k=>{const n=[r+MOVE[k][0],c+MOVE[k][1]];return n[0]>=0&&n[0]<3&&n[1]>=0&&n[1]<T&&!pos.some(x=>x[0]===n[0]&&x[1]===n[1]);}); if(!op.length) break; const k=pick(op); cam.push(k); r+=MOVE[k][0]; c+=MOVE[k][1]; pos.push([r,c]); } if (cam.length===(l===1?2:l===2?3:4)&&c>0) break; } return {T,cam,pos}; };
  const cam1g=G(3,'cam1g','O caminho para a escola','EF01GE08',[
    txt('Siga as setas',D.grade([['*casa','→','→','escola']]),'Saia da casa. Siga as setas. Você chega à escola.'),
    txt('As setas mostram o caminho',D.grade([['*casa','→','↓'],[null,null,'padaria']]),'Uma seta para o lado, outra para baixo. Chegamos à padaria.')],l=>{
    const {T,cam,pos}=caminho(l), g=Array.from({length:3},()=>Array(T).fill(null)), [a,b,c]=shuffle(LUGS); pos.slice(0,-1).forEach(([r,k],i)=>g[r][k]=i?cam[i]:'*casa');
    const [fr,fc]=pos[pos.length-1]; g[fr][fc]=a; const livre=shuffle(g.flatMap((x,r)=>x.map((y,k)=>[r,k])).filter(([r,k])=>!g[r][k])); [b,c].slice(0,l===1?1:2).forEach((x,i)=>{ const [r,k]=livre[i]; g[r][k]=x; });
    if (l<=2) { return ondeQ('Saia da casa e siga as setas. Aonde você chega?',(pos.length>1?`<div class="passos">${cam.join(' ')}</div>`:'')+D.grade(g,true),a,`O caminho chega ${D.em(it(a).n).replace(/^no/,'ao').replace(/^na/,'à')}.`,'Ponha o dedo na casa e siga cada seta.',l===1?'Comece pela casa.':''); }
    pos.slice(1,-1).forEach(([r,k])=>g[r][k]=null);
    return ondeQ('Saia da casa. Ande um quadro para cada seta. Aonde você chega?',`<div class="passos">${cam.join(' ')}</div>`+D.grade(g,true),a,`O caminho chega ${D.em(it(a).n).replace(/^no/,'ao').replace(/^na/,'à')}.`,'Cada seta anda um quadro.');
  });
  MOD(1,'Módulo 3 · Minha escola',[esc1g,sal1g,con1g,cam1g],'geo');

  /* ---------- 4 · Paisagens ---------- */
  const pai1g=V(4,'pai1g','Natureza ou feito por pessoas','EF01GE01','O que a natureza fez?','O que as pessoas fizeram?',['montanha','riacho','floresta','cachoeira','mar_via:o mar'],['ponte','predio','estrada','casa','igreja'],'Isso já existia na natureza.',{porque:'Isso foi construído por pessoas.',sim:'A natureza fez',nao:'As pessoas fizeram'});
  const mud1g=S(4,'mud1g','O lugar antes e depois','EF01GE01',[['antes_lugar:a mata','lugar_vila:a vila','lugar_cidade:a cidade'],['tijolo:os tijolos','construcao:a obra','predio:o prédio pronto'],['plantar_arvore:a muda plantada','árvore:a árvore grande','sombra_arvore:a sombra fresca']],'O lugar muda com o tempo e com o trabalho das pessoas.',{dep:'O que vem depois {de}?',ant:'O que vem antes {de}?',elo:(a,b)=>`Primeiro, ${a}. Depois, ${b}.`});
  const pub1g=V(4,'pub1g','Lugares de todos','EF01GE03','Qual lugar é de todos?','Qual lugar é só da família?',['praca','parque','rua','biblioteca','praia'],['quarto','cozinha','banheiro:o banheiro de casa','sala_estar'],'Todos podem usar e todos devem cuidar.',{porque:'Este lugar é da casa de uma família.',nao:'Lugares da família'});
  const bri1g=V(4,'bri1g','Brincar em cada lugar','EF01GE02','Qual brincadeira pede espaço aberto?','Qual brincadeira cabe dentro de casa?',['pipa:soltar pipa','andar_bici:pedalar','pular_corda','amarelinha','ciranda'],['videogame:jogar videogame','boneca_pano:brincar de boneca','dominó:jogar dominó','ler:ler uma história'],'No pátio ou no parque há espaço para correr.',{porque:'Dá para brincar assim num lugar pequeno.',nao:'Brincadeiras para dentro de casa'});
  MOD(1,'Módulo 4 · Paisagens',[pai1g,mud1g,pub1g,bri1g],'geo');

  /* ---------- 5 · Dia, noite e o tempo ---------- */
  const dno1g=K(5,'dno1g','Dia ou noite','EF01GE05',{'dia':['o céu está claro, com o Sol','sol_alto'],'noite':['o céu está escuro, com a Lua e as estrelas','ceu_escuro']},[
    ['sala_aula:estudar na escola','dia'],['brincar_tarde:brincar no parque','dia'],['almoco:almoçar','dia'],['cafe_manha:tomar o café da manhã','dia'],['dormir:dormir','noite'],['coruja:ver a coruja caçar','noite'],['estrela:ver as estrelas','noite'],['morcego:ver o morcego voar','noite']],{q:'Quando é mais comum {}?',g:'O que é mais comum fazer neste momento: {}?',n:'O que não é comum neste momento: {}?'});
  const cli1g=A(5,'cli1g','Como está o tempo?','EF01GE10',[
    ['sol:o Sol','Ele deixa o dia claro e quente.'],['chuva','Ela cai das nuvens e molha tudo.'],['vento','Ele balança as folhas e empina a pipa.'],['frio','Ele pede casaco e cobertor.'],['trovao:o trovão','Ele faz barulho na tempestade.'],['nuvem','Ela fica no céu e pode esconder o Sol.']],{quem:'O que é?'});
  const rou1g=R(5,'rou1g','Que roupa usar','EF01GE11',{ab:'O que usamos {}?',ba:'Quando usamos {}?',par:'{a}, usamos {b}?'},[
    ['frio:no frio','casaco','O casaco esquenta o corpo.'],['sol:no Sol forte','chapeu_sol:o chapéu','O chapéu protege a cabeça do Sol.'],['chuva:na chuva','guarda_chuva:o guarda-chuva','O guarda-chuva não deixa molhar.'],['verao:no calor','roupa_leve','A roupa leve deixa o corpo fresco.']]);
  const ali1g=K(5,'ali1g','Comida de dia quente e de dia frio','EF01GE11',{'dia quente':['pedimos coisas geladas e frescas','sol'],'dia frio':['pedimos coisas quentinhas','frio']},[
    ['sorvete','dia quente'],['suco','dia quente'],['salada_frutas:a salada de frutas','dia quente'],['agua:a água gelada','dia quente'],['sopa','dia frio'],['chocolate_quente','dia frio'],['milho:o milho cozido quentinho','dia frio']],{q:'Quando é mais gostoso: {}?',g:'O que combina com um {}?',n:'O que não combina com um {}?'});
  MOD(1,'Módulo 5 · Dia, noite e o tempo',[dno1g,cli1g,rou1g,ali1g],'geo');

  /* ---------- 6 · Trabalhos perto de mim ---------- */
  const pro1g=A(6,'pro1g','Quem trabalha perto de mim','EF01GE07',[
    ['padeiro','Ele faz o pão.'],['medica','Ela cuida da saúde.'],['gari','Ele limpa as ruas.'],['carteiro','Ele entrega cartas e pacotes.'],['bombeiro','Ele apaga o fogo.'],['vendedora','Ela atende na loja.'],['motorista','Ele dirige o ônibus.'],['dentista','Ele cuida dos dentes.']]);
  const fer1g=R(6,'fer1g','A ferramenta de cada um','EF01GE07',{ab:'O que usa {}?',ba:'Quem usa {}?',par:'{a} usa {b}?'},[
    ['gari','vassoura','O gari varre com a vassoura.'],['pedreiro','pa_pedreiro','O pedreiro espalha a massa com a colher.'],['agricultor','enxada','O agricultor prepara a terra com a enxada.'],['bombeiro','mangueira','O bombeiro joga água com a mangueira.'],['cabeleireira','tesoura','A cabeleireira corta com a tesoura.'],['pescador','rede_pesca','O pescador pega o peixe com a rede.']]);
  const ond1g=R(6,'ond1g','Onde cada um trabalha','EF01GE07',{ab:'Onde trabalha {}?',ba:'Quem trabalha {em}?',par:'{a} trabalha {em_b}?'},[
    ['professora','escola','A professora trabalha na escola.'],['medica','hospital','A médica trabalha no hospital.'],['padeiro','padaria','O padeiro trabalha na padaria.'],['bibliotecaria','biblioteca','A bibliotecária trabalha na biblioteca.'],['agricultor','fazenda','O agricultor trabalha na fazenda.'],['vendedora','loja','A vendedora trabalha na loja.']]);
  const lix1g=K(6,'lix1g','O lixo na lixeira certa','EF01GE07',{'azul':['a lixeira azul é do papel','lixeira_azul'],'vermelha':['a lixeira vermelha é do plástico','lixeira_vermelha'],'verde':['a lixeira verde é do vidro','lixeira_verde'],'amarela':['a lixeira amarela é do metal','lixeira_amarela']},[
    ['caixa:a caixa de papelão','azul'],['jornal','azul'],['balde:o balde de plástico','vermelha'],['pote_plastico','vermelha'],['copo','verde'],['jarra:a jarra de vidro','verde'],['lata','amarela'],['panela:a panela velha','amarela']],{q:'Em que lixeira vai {}?',g:'O que vai na lixeira {}?',n:'O que não vai na lixeira {}?'});
  MOD(1,'Módulo 6 · Trabalhos perto de mim',[pro1g,fer1g,ond1g,lix1g],'geo');

  /* ---------- 7 · Transportes ---------- */
  const TER=['carro','ônibus','bicicleta','trem','caminhao','moto'], AGU=['barco','navio','canoa','balsa','jangada'];
  const tpt1g=W2(7,'tpt1g','Na terra, na água e no ar','EF01GE01',[
    ['Qual anda na terra?','Qual não anda na terra?',TER,[...AGU,'avião'],'Carros, ônibus e trens andam sobre rodas.','Na terra'],
    ['Qual anda na água?','Qual não anda na água?',AGU,TER.slice(0,4).concat('avião'),'Barcos e canoas flutuam no mar e no rio.','Na água'],
    ['Qual voa no ar?','Qual não voa?',['avião','helicóptero'],['carro','ônibus','barco','trem','bicicleta'],'O avião e o helicóptero voam pelo céu.','No ar']]);
  const via1g=R(7,'via1g','Por onde passa','EF01GE01',{ab:'Por onde passa {}?',ba:'O que passa neste caminho: {}?',par:'{a} passa neste caminho: {b}?'},[
    ['carro','rua_via:a rua','O carro passa na rua.'],['trem','trilho','O trem passa no trilho.'],['canoa','rio_via','A canoa passa no rio.'],['avião','ceu_via','O avião passa no céu.'],['navio','mar_via','O navio passa no mar.'],['bicicleta','ciclovia','A bicicleta passa na ciclovia.']]);
  const CAB=[['bicicleta',1],['moto',2],['carro',5],['ônibus',40],['trem',300],['avião',180]];
  const mai1g=G(7,'mai1g','Qual leva mais pessoas?','EF01GE01',[txt('Leva pouca gente',D.faixa(['bicicleta','carro'],true,''),'A bicicleta leva 1 pessoa. O carro leva até 5.'),txt('Leva muita gente',D.faixa(['ônibus','trem'],true,''),'O ônibus leva muitas pessoas. O trem leva mais ainda.')],l=>{
    const s=shuffle(CAB).slice(0,l===1?2:3).sort((a,b)=>a[1]-b[1]), mais=l===1||rnd(0,1), c=s[mais?s.length-1:0];
    if (l===3) { const n=rnd(1,4); return {t:'conta',pic:D.cie('carro',150),p:`No carro cabem 5 pessoas. Já entraram ${n}. Quantas ainda cabem?`,s:`No carro cabem 5 pessoas. Já entraram ${n}. Quantas ainda cabem?`,eq:`5 − ${n} = {?}`,ans:5-n,ok:n<4?`Ainda cabem ${5-n}.`:'Ainda cabe 1.',dica:`Conte de ${n} até 5.`}; }
    return q({p:`Qual leva ${mais?'mais':'menos'} pessoas?`,opts:shuffle(s).map(x=>Ofig(x[0])),ans:it(c[0]).b,cls:'figs',ok:`${Cap(it(c[0]).n)} leva ${mais?'mais':'menos'} pessoas.`,dica:mais?'Procure o maior.':'Procure o menor.',ajuda:l===1?'Pense em quantas pessoas cabem.':''});
  });
  const sgr1g=E(7,'sgr1g','Andar com segurança','EF01GE01',[
    ['cinto','Usar o cinto de segurança.',true,'O cinto segura o corpo na freada.'],['cadeirinha','Ir na cadeirinha.',true,'Criança pequena precisa dela.'],['bici_capacete','Pedalar com capacete.',true,'O capacete protege a cabeça.'],['atravessar_faixa','Atravessar na faixa.',true,'O motorista para na faixa.'],
    ['sem_cinto','Andar sem cinto.',false,'É perigoso.'],['bici_sem_capacete','Pedalar sem capacete.',false,'A cabeça fica sem proteção.'],['janela_onibus','Pôr o braço para fora da janela.',false,'Outro carro pode bater.'],['bola_rua','Jogar bola na rua.',false,'Lá passam carros.']]);
  MOD(1,'Módulo 7 · Transportes',[tpt1g,via1g,mai1g,sgr1g],'geo');

  /* ---------- 8 · Trânsito ---------- */
  const sem1g=R(8,'sem1g','As cores do semáforo','EF01GE01',{ab:'O que o carro faz {em}?',ba:'Que sinal é: {}?',par:'{a} quer dizer {b}?'},[
    ['sem_vermelho','placa_pare:parar','No vermelho, o carro para.'],['sem_amarelo','olho:atenção','No amarelo, o motorista se prepara para parar.'],['sem_verde','carro:seguir','No verde, o carro segue.']]);
  const plc1g=A(8,'plc1g','As placas','EF01GE09',[
    ['placa_pare:a placa Pare','Manda o carro parar.'],['placa_escola:a placa de escola','Avisa que há crianças por perto.'],['placa_bici:a placa de bicicletas','Avisa que ali passam bicicletas.'],['placa_hospital:a placa de hospital','Mostra que há um hospital.'],['placa_pedestre:a placa de pedestres','Avisa que as pessoas atravessam ali.'],['placa_estacionar:a placa Proibido estacionar','Não deixa parar o carro ali.']],{quem:'Que placa é?'});
  const fai1g=W2(8,'fai1g','Onde atravessar','EF01GE09',[
    ['Qual é o jeito seguro de atravessar?','Qual é o jeito perigoso?',['atravessar_faixa','faixa_pedestre:usar a faixa'],['atravessar_fora','celular_rua:atravessar olhando o celular','bola_rua'],'Atravesse na faixa, de mãos dadas com um adulto.','O lugar certo é a faixa'],
    ['Onde o pedestre anda?','Onde o pedestre não anda?',['andar_calcada:na calçada','faixa_pedestre:na faixa'],['estrada:no meio da estrada','trilho:no trilho do trem','ciclovia:na ciclovia'],'O pedestre anda na calçada e atravessa na faixa.','O lugar do pedestre'],
    ['Com qual sinal o pedestre atravessa?','Com qual sinal o pedestre espera?',['ped_verde:o bonequinho verde'],['ped_vermelho:o bonequinho vermelho'],'Verde: atravesse. Vermelho: espere.','O sinal do pedestre']]);
  const pas1g=E(8,'pas1g','O bom pedestre','EF01GE09',[
    ['atravessar_faixa','Atravessar na faixa.',true,'É o lugar do pedestre.'],['andar_calcada','Andar na calçada.',true,'A calçada é do pedestre.'],['ped_verde','Atravessar no bonequinho verde.',true,'Os carros estão parados.'],
    ['atravessar_fora','Atravessar fora da faixa.',false,'O motorista não espera ninguém ali.'],['celular_rua','Atravessar olhando o celular.',false,'Não dá para ver os carros.'],['bola_rua','Correr atrás da bola na rua.',false,'Pare e chame um adulto.'],['ped_vermelho','Atravessar no bonequinho vermelho.',false,'Os carros estão passando.']]);
  MOD(1,'Módulo 8 · Trânsito',[sem1g,plc1g,fai1g,pas1g],'geo');

  /* ---------- 9 · Comunicação e mapas ---------- */
  const cmu1g=A(9,'cmu1g','Meios de comunicação','EF01GE01',[
    ['celular','Serve para ligar, escrever e mandar fotos.'],['tv_nova','Mostra imagens e sons para muita gente.'],['rádio','Dá música e notícias só com o som.'],['carta','É escrita no papel e vai no envelope.'],['jornal','Traz as notícias de cada dia.'],['computador_mesa:o computador','Tem teclado e tela, e serve para pesquisar.']],{quem:'O que é?'});
  const qua1g=R(9,'qua1g','Qual usar?','EF01GE01',{ab:'O que usar para {}?',ba:'Para que serve {}?',par:'Para {a}, usamos {b}?'},[
    ['avo_f:falar com a avó que mora longe','celular','Com o celular falamos com quem está longe.'],['tv_antiga:ver um desenho animado','tv_nova','A televisão mostra desenhos.'],['ouvir_musica:ouvir música no carro','rádio','O rádio toca música.'],['ler:ler as notícias','jornal','O jornal traz notícias.'],['cartinha:mandar um papel pelo correio','carta','A carta vai pelo correio.']]);
  const CIMA=[['mesa','mesa_cima'],['cadeira','cadeira_cima'],['cama','cama_cima'],['casa','casa_cima'],['carro','carro_cima'],['árvore','arvore_cima'],['copo:o copo','copo_cima'],['panela','panela_cima']];
  const vis1g=G(9,'vis1g','Visto de cima','EF01GE08',[txt('A mesa de lado e de cima',D.faixa(['mesa:de lado','mesa_cima:de cima'],true,'→'),'De cima, vemos só o tampo da mesa.'),txt('O carro de lado e de cima',D.faixa(['carro:de lado','carro_cima:de cima'],true,'→'),'De cima, vemos o teto do carro. Um mapa mostra as coisas assim.')],l=>{
    const [a,b]=pick(CIMA), i=it(a), fig=t=>({v:it(t).f,h:D.cie(it(t).f,150),a:'figura'});
    if (l<=2) return q({p:`Qual figura mostra ${i.n} ${/^a /.test(i.n)?'vista':'visto'} de cima?`,pic:l===1?D.cie(i.f,120):'',opts:falso(b,CIMA.map(x=>x[1]),l+1).map(fig),ans:b,cls:'figs',ok:`${Cap(i.n)} de cima é assim.`,dica:'Imagine que você é um passarinho.',ajuda:l===1?'Pense: o que o passarinho vê lá do alto?':''});
    return q({p:'O que é isto, visto de cima?',pic:D.cie(b,150),opts:falso(a,CIMA.map(x=>x[0]),l).map(t=>Ofig(t)),ans:i.b,cls:l===4?'figs q4':'figs',ok:`É ${i.n}.`,dica:`Olhe a forma: é ${i.n}.`});
  });
  const MOV=['cama_cima:a cama','mesa_cima:a mesa','cadeira_cima:a cadeira','armario_cima:o armário','bola:a bola','porta:a porta'];
  const rot1g=G(9,'rot1g','O mapinha do quarto','EF01GE09',[txt('O quarto visto de cima',D.grade([[MOV[0],null,MOV[3]],[null,MOV[4],null],[MOV[1],MOV[2],MOV[5]]]),'Este é o mapa do quarto. A cama e o armário estão na parte de cima. A bola está no meio.'),txt('Ache pelo lugar',D.grade([[MOV[0],MOV[4]],[MOV[1],MOV[2]]]),'A bola está ao lado da cama. A mesa está abaixo da cama.')],l=>{
    const m=shuffle(MOV), g=[[m[0],m[1],m[2]],[m[3],m[4],m[5]]];
    if (l<=2) { const g2=l===1?[[m[0],m[1]],[m[2],m[3]]]:g, c=pick(g2.flat()); return ondeQ(`Toque ${D.em(it(c).n)} no mapa do quarto.`,D.grade(g2,true,l===2),c,`Esta é ${it(c).n}.`.replace('Esta é o','Este é o'),'O quarto está visto de cima.',l===1?'Leia o nome embaixo da figura.':''); }
    const r=rnd(0,1), k=rnd(0,2), ops=[]; if (r) ops.push(['acima',g[0][k]]); else ops.push(['abaixo',g[1][k]]); if (l===4) { ops.length=0; if (k<2) ops.push(['à direita',g[r][k+1]]); if (k>0) ops.push(['à esquerda',g[r][k-1]]); }
    const [onde,al]=pick(ops), ref=g[r][k]; return ondeQ(`O que está logo ${onde} ${D.de(it(ref).n)}?`,D.grade(g.map(x=>x.map(y=>y===ref?'*'+y:y)),true),al,`${Cap(it(al).n)} está logo ${onde} ${D.de(it(ref).n)}.`,`Ache ${it(ref).n}, que está marcada.`.replace(/^(Ache o .*)marcada/,'$1marcado'));
  });
  MOD(1,'Módulo 9 · Comunicação e mapas',[cmu1g,qua1g,vis1g,rot1g],'geo');
});

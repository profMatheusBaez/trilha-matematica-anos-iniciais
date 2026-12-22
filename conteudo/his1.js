/* História · 1º ano. Ordem e IDs: docs/PLANO-HISTORIA.md, seção 3. O 1º ano responde quase tudo com desenhos. */
window.TRILHA_CONTEUDO.push(api=>{
  const {MOD,CIE,D,pick,shuffle,rnd}=api, {V,W2,S,K,A,R,E,G,conto}=api.HG.ano(1), {txt,q,Ofig,Otxt,falso}=CIE;

  /* ---------- 1 · Eu ---------- */
  const vid1h=S(1,'vid1h','Eu cresço: antes e depois','EF01HI01',[
    ['nenem:bebê','crianca:criança','adolescente:adolescente','mamae:adulta','avo_f:idosa'],
    ['nenem:o bebê','crianca:a criança','adolescente:o adolescente','papai:o adulto','avo_m:o idoso']],
    'Primeiro somos bebês. Depois crianças, adolescentes, adultos e idosos.',{dep:'Que fase vem depois {de}?',ant:'Que fase vem antes {de}?',elo:(a,b)=>`Primeiro ${a}, depois ${b}.`});
  const eu1h=W2(1,'eu1h','Eu sou assim','EF01HI01',[
    ['Quem usa óculos?','Quem não usa óculos?',['Davi','Vovô'],['Bia','Léo','Ana','Nina','Caio'],'Cada pessoa tem um jeito, e usar óculos é um deles.','Quem usa óculos'],
    ['Quem está de camiseta amarela?','Quem não está de camiseta amarela?',['Ana'],['Bia','Léo','Davi','Nina','Caio'],'A Ana está de amarelo. Cada um tem suas cores preferidas.','A roupa que eu escolho'],
    ['O que a criança gosta de fazer com música?','Qual brincadeira não tem música?',['ouvir_musica:ouvir música'],['pular_corda:pular corda','ler:ler','correr:correr','andar_bici:pedalar'],'Cada pessoa tem um gosto, e todos merecem respeito.','O que eu gosto de fazer']]);
  const familias=[['Bia','Souza','Léo'],['Ana','Lima','Caio'],['Nina','Rocha','Davi']];
  const cartao=(k,sob)=>`<div class="faixa n1"><div>${D.cie(k,130)}<small>${k} ${sob}</small></div></div>`;
  conto('nom1h',[['Todo mundo tem um nome',['Bia','Léo','Ana'],'O nome diz quem é cada pessoa: Bia, Léo e Ana.'],['O sobrenome é da família',['Bia:Bia Souza','mamae:Rosa Souza'],'A Bia Souza e a mãe Rosa Souza têm o mesmo sobrenome: Souza.']]);
  const nom1h=G(1,'nom1h','Meu nome e o da família','EF01HI02',[],l=>{
    const SOB=['Souza','Lima','Rocha','Dias'], gente1=['Bia','Léo','Ana','Nina','Davi','Caio'], par={mamae:'Rosa',papai:'João',avo_f:'Lia',tia:'Eva',tio:'Rui'};
    const [s,a,b]=shuffle(SOB), c=pick(gente1), ks=shuffle(Object.keys(par));
    if (l===1||l===3) { const n=l===1?2:3, S3=[s,a,b].slice(0,n);
      return q({p:`${c} ${s} é da família ${s}. Quem também é?`,pic:cartao(c,s),opts:shuffle(S3.map((x,i)=>({v:x,h:`${D.cie(ks[i],150)}<small>${par[ks[i]]} ${x}</small>`,a:`${par[ks[i]]} ${x}`}))),ans:s,cls:'figs',ok:`${par[ks[0]]} ${s} e ${c} ${s} têm o mesmo sobrenome.`,dica:`Procure o sobrenome ${s}.`,ajuda:l===1?`O sobrenome é ${s}.`:''}); }
    if (l===2) return q({p:`O nome completo é ${c} ${s}. Qual é o sobrenome?`,pic:cartao(c,s),opts:shuffle([c,s,a]).map(Otxt),ans:s,cls:'txt',ok:`O nome é ${c}. O sobrenome é ${s}.`,dica:'O sobrenome vem depois do nome.'});
    const i=rnd(0,2), nomesF=shuffle(ks).slice(0,3), sob=[s,s,s]; sob[i]=a;
    return q({p:'Quem é de outra família?',opts:nomesF.map((k,j)=>({v:par[k],h:`${D.cie(k,150)}<small>${par[k]} ${sob[j]}</small>`,a:`${par[k]} ${sob[j]}`})),ans:par[nomesF[i]],cls:'figs',ok:`${par[nomesF[i]]} é da família ${a}. Os outros são da família ${s}.`,dica:'Compare os sobrenomes.'});
  });
  const lem1h=V(1,'lem1h','Lembranças de bebê','EF01HI01','O que é de bebê?','O que não é de bebê?',['chupeta','mamadeira','chocalho','fralda'],['bicicleta','mochila','lápis','caderno','bola'],'Esses objetos lembram o tempo em que éramos bebês.',{porque:'Esses objetos usamos depois de crescer.',nao:'Coisas de criança maior'});
  MOD(1,'Módulo 1 · Eu',[vid1h,eu1h,nom1h,lem1h],'his');

  /* ---------- 2 · Família ---------- */
  const fam1h=A(2,'fam1h','Quem é quem na família','EF01HI02',[
    ['avo_f:a avó','É a mãe da minha mãe ou do meu pai.'],['avo_m:o avô','É o pai da minha mãe ou do meu pai.'],['nenem:o bebê','É o mais novo da casa.'],['tia:a tia','É a irmã da minha mãe ou do meu pai.'],['tio:o tio','É o irmão da minha mãe ou do meu pai.'],['irma:a irmã','É a menina que tem os mesmos pais que eu.']]);
  const tip1h=A(2,'tip1h','Famílias são diferentes','EF01HI07',[
    ['familia_avos:avós e neta','A menina mora com os avós.'],['familia_mae:mãe e filha','A menina mora com a mãe.'],['familia_pai:pai e filho','O menino mora com o pai.'],['familia_grande:família grande','Moram juntos muitos parentes.'],['familia_dois:pai, mãe e filho','O menino mora com o pai e a mãe.'],['familia_tia:tia e sobrinho','O menino mora com a tia.']],{p:'Que figura mostra: {}?',quem:'Que família é?'});
  const fan1h=R(2,'fan1h','A casa de antigamente e a de hoje','EF01HI07',{ab:'Hoje, o que usamos no lugar {de}?',ba:'Antigamente, o que usavam no lugar {de}?',par:'{a} e {b} servem para a mesma coisa?'},[
    ['lampiao','lâmpada','O lampião e a lâmpada iluminam a casa.'],['fogao_lenha','fogao_novo:o fogão a gás','Os dois fogões cozinham a comida.'],['ferro_brasa','ferro_eletrico','Os dois ferros passam a roupa.'],['lavadeira','maquina_lavar','A tábua e a máquina lavam a roupa.'],['tv_antiga','tv_nova','As duas mostram programas.'],['telefone_disco','celular','Os dois servem para falar com quem está longe.']]);
  const tar1h=E(2,'tar1h','Tarefas em casa','EF01HI03',[
    ['arrumar_cama','Arrumar a cama.',true,'Cada um pode cuidar do que é seu.'],['lavar_louca','O pai lava a louça.',true,'Todos os adultos podem cuidar da casa.'],['guardar_brinquedos','Guardar os brinquedos.',true,'Quem brinca também guarda.'],['por_mesa','Pôr a mesa.',true,'É uma tarefa fácil para as crianças.'],['dar_comida_cao','Dar comida ao cão.',true,'O bicho depende da gente.'],
    ['riscar_parede','Riscar a parede.',false,'Desenho se faz no papel.'],['jogar_fora_pote','Pôr no lixo um pote bom.',false,'O pote ainda pode ser usado.'],['lixo_chao','Deixar lixo no chão.',false,'A casa é de todos, e todos cuidam dela.'],['torneira_aberta','Deixar a torneira aberta.',false,'A água faz falta para todos.']],{q:'Isso ajuda em casa?',nomes:['Ajuda','Não ajuda'],qb:'Quem está ajudando em casa?',qr:'O que não ajuda em casa?'});
  MOD(1,'Módulo 2 · Família',[fam1h,tip1h,fan1h,tar1h],'his');

  /* ---------- 3 · O tempo passa ---------- */
  const dia1h=R(3,'dia1h','Manhã, tarde e noite','EF01HI04',{ab:'Quando é hora de {}?',ba:'O que é bom fazer nessa hora: {}?',par:'É bom {a} {b}?'},[
    ['cafe_manha:tomar o café da manhã','amanhecer:de manhã','De manhã tomamos o café.'],['brincar_tarde:brincar no parque','sol_alto:de tarde','De tarde ainda há Sol para brincar fora.'],['dormir:dormir','ceu_escuro:de noite','De noite o corpo descansa.']]);
  const ado1h=S(3,'ado1h','Antes, durante e depois','EF01HI04',[
    ['planta_seca:planta com sede','regar:regar','flor:planta com flor'],
    ['mao_suja:mão suja','lavar_maos:lavar as mãos','almoco:almoçar'],
    ['tigela:misturar a massa','panela_quente:cozinhar','antes_comer:servir o prato'],
    ['guardar_brinquedos:guardar os brinquedos','escovar_dentes:escovar os dentes','dormir:dormir']],
    'Cada história tem um antes, um durante e um depois.',{dep:'Primeiro: {}. O que vem depois?',ant:'No fim: {}. O que veio antes?',elo:(a,b)=>`Primeiro ${a}, depois ${b}.`});
  const DS=['domingo','segunda-feira','terça-feira','quarta-feira','quinta-feira','sexta-feira','sábado'], DK=['dom','seg','ter','qua','qui','sex','sab'];
  const sem1h=G(3,'sem1h','Ontem, hoje e amanhã','EF01HI04',[txt('Ontem, hoje e amanhã',D.faixa(['ontem','hoje','amanha']),'Ontem já passou. Hoje é agora. Amanhã ainda vai chegar.'),txt('Os dias da semana',D.faixa(['dia_seg','dia_ter','dia_qua']),'Se hoje é terça-feira, ontem foi segunda-feira e amanhã será quarta-feira.')],l=>{
    const i=rnd(0,6), am=l===1||(l>2&&rnd(0,1)===1), j=(i+(am?1:6))%7;
    if (l===4&&rnd(0,1)) { const k=pick(['ontem','hoje','amanha']), t={ontem:'já passou',hoje:'é agora',amanha:'ainda vai chegar'}[k]; return q({p:`Qual dia ${t}?`,opts:shuffle(['ontem','hoje','amanha']).map(x=>Ofig(x)),ans:D.cieNome(k),cls:'figs',ok:`${D.Cap(D.cieNome(k))} ${t}.`,dica:'Ontem passou, hoje é agora, amanhã vai chegar.'}); }
    const out=shuffle([0,1,2,3,4,5,6].filter(x=>x!==j&&x!==i)).slice(0,l===1?1:2);
    return q({p:`Hoje é ${DS[i]}. Que dia ${am?'será amanhã':'foi ontem'}?`,pic:D.faixa(am?['dia_'+DK[i],'?']:['?','dia_'+DK[i]]),opts:shuffle([j,...out]).map(x=>Ofig('dia_'+DK[x])),ans:DS[j],cls:'figs',ok:`${am?'Amanhã será':'Ontem foi'} ${DS[j]}.`,dica:am?`Depois de ${DS[i]} vem ${DS[j]}.`:`Antes de ${DS[i]} vem ${DS[j]}.`,ajuda:l===1?`Depois de ${DS[i]} vem ${DS[j]}.`:''});
  });
  const velas=n=>`<div class="objrow" style="flex-wrap:wrap;justify-content:center;max-width:min(92%,460px)">${Array.from({length:n},()=>D.cie('vela',46)).join('')}</div>`;
  const ani1h=G(3,'ani1h','Meu aniversário','EF01HI01',[txt('Faço aniversário uma vez por ano',D.faixa(['aniversario']),'No dia do aniversário, eu fico um ano mais velho.'),txt('Uma vela para cada ano',velas(6),'Quem faz 6 anos tem 6 velas no bolo.')],l=>{
    const n=rnd(l===1?3:4,l<3?7:10);
    const mk=(p,pic,eq,ans,ok,dica,ajuda='')=>({t:'conta',pic,p,s:p,eq,ans,ok,dica,ajuda});
    if (l===1) return mk('Uma vela para cada ano. Quantos anos?',velas(n),'{?} anos',n,`São ${n} velas: ${n} anos.`,'Conte as velas uma a uma.','Conte as velas.');
    if (l===2) return mk(`Hoje a Bia tem ${n} anos. E no próximo aniversário?`,D.cie('Bia',150),`${n} + 1 = {?}`,n+1,`${n} anos e mais 1: ${n+1} anos.`,'A cada aniversário, some 1 ano.');
    if (l===3) return mk(`O Léo faz ${n} anos. Já há ${n-2} velas no bolo. Quantas faltam?`,velas(n-2),`${n} − ${n-2} = {?}`,2,`Faltam 2 velas para chegar a ${n}.`,`Conte de ${n-2} até ${n}.`);
    const v=rnd(0,1); return v?mk(`A Ana tem ${n} anos. Quantos anos ela tinha no ano passado?`,D.cie('Ana',150),`${n} − 1 = {?}`,n-1,`No ano passado, ela tinha ${n-1} anos.`,'No ano passado, tinha 1 ano a menos.'):mk(`O Davi tem ${n} anos. Quantos anos terá daqui a 2 anos?`,D.cie('Davi',150),`${n} + 2 = {?}`,n+2,`Ele terá ${n+2} anos.`,'Some 2 anos.');
  });
  MOD(1,'Módulo 3 · O tempo passa',[dia1h,ado1h,sem1h,ani1h],'his');

  /* ---------- 4 · Meus lugares ---------- */
  const amb1h=K(4,'amb1h','Casa, escola e rua','EF01HI04',{'em casa':['o lugar onde moramos','casa'],'na escola':['o lugar onde estudamos','escola'],'na rua':['o lugar por onde todos passam','rua']},[
    ['dormir:dormir na cama','em casa'],['arrumar_cama:arrumar a cama','em casa'],['banho:tomar banho','em casa'],['sala_aula:ouvir a professora','na escola'],['levantar_mao:levantar a mão para falar','na escola'],['merenda:comer a merenda','na escola'],['atravessar_faixa:atravessar na faixa','na rua'],['andar_calcada:andar na calçada','na rua'],['ônibus:esperar o ônibus','na rua']],{q:'Onde isso acontece: {}?',g:'O que acontece {}?',n:'O que não acontece {}?'});
  const reg1h=E(4,'reg1h','Regras em casa e na escola','EF01HI03',[
    ['levantar_mao','Levantar a mão para falar.',true,'Assim todos são ouvidos.'],['na_fila','Esperar na fila.',true,'Cada um tem a sua vez.'],['compartilhar','Dividir o lanche.',true,'Dividir é um jeito de cuidar.'],['guardar_brinquedos','Guardar o que usou.',true,'O lugar fica pronto para todos.'],
    ['gritar_sala','Gritar na sala.',false,'O barulho atrapalha a turma.'],['furar_fila','Furar a fila.',false,'Quem chegou antes vai antes.'],['empurrar','Empurrar o colega.',false,'Empurrar machuca.'],['subir_mesa','Subir na mesa.',false,'É fácil cair e se machucar.']]);
  const pap1h=K(4,'pap1h','Meus papéis','EF01HI03',{'filho':['quem ajuda e recebe cuidado em casa','familia_dois'],'aluno':['quem aprende na escola','crianca_estuda'],'amigo':['quem brinca e faz companhia','amigos']},[
    ['por_mesa:pôr a mesa em casa','filho'],['folia_mae:dar um abraço na mãe','filho'],['arrumar_cama:arrumar o próprio quarto','filho'],['sala_aula:prestar atenção na aula','aluno'],['levantar_mao:perguntar à professora','aluno'],['ensinar_ler:aprender a ler','aluno'],['ciranda:brincar de roda','amigo'],['ajudar:ajudar quem caiu','amigo'],['recreio:jogar bola com o colega','amigo']],{q:'Quem faz isso: {}?',g:'O que faz o {}?',n:'O que não é papel de {}?'});
  const aju1h=A(4,'aju1h','Quem me ensinou','EF01HI06',[
    ['amarrar_sapato:amarrar o sapato','A avó me ensinou a dar o laço.'],['andar_bici:andar de bicicleta','O pai me ensinou a pedalar.'],['ensinar_ler:ler','A professora me ensinou as letras.'],['ensinar_cozinhar:fazer a massa','O avô me ensinou uma receita.'],['andar:dar os primeiros passos','A mãe segurou a minha mão.'],['pular_corda:pular corda','A amiga me ensinou a pular no ritmo.']],{p:'Qual figura mostra {}?',quem:'O que aprendi?'});
  MOD(1,'Módulo 4 · Meus lugares',[amb1h,reg1h,pap1h,aju1h],'his');

  /* ---------- 5 · A escola ---------- */
  const esc1h=A(5,'esc1h','Quem trabalha na escola','EF01HI06',[
    ['professora','Ela ensina a turma.'],['cozinheira:a merendeira','Ela prepara a merenda.'],['porteiro','Ele cuida da entrada.'],['bibliotecaria','Ela cuida dos livros.'],['gari:o ajudante da limpeza','Ele deixa a escola limpa.'],['motorista:o motorista do ônibus','Ele leva os alunos.']]);
  const sal1h=V(5,'sal1h','Objetos da sala de aula','EF01HI06','O que é da sala de aula?','O que não é da sala de aula?',['lousa','caderno','lápis','mochila','cadeira','livro'],['fogao_novo:o fogão','cama','vaso_sanitario:o vaso sanitário','geladeira','panela'],'Esses objetos ajudam a estudar.',{porque:'Esses objetos são de outros lugares.',nao:'Coisas de outros lugares'});
  const hes1h=V(5,'hes1h','A escola de antigamente','EF01HI06','O que é da escola antiga?','O que é da escola de hoje?',['tinteiro:a pena com tinta','escola_antiga:a carteira dupla','livro_antigo','lampiao'],['computador','tablet','caderno','mochila'],'Isso é do tempo em que nossos bisavós estudavam.',{porque:'Isso é usado nas escolas de hoje.',nao:'A escola de hoje'});
  const mat1h=A(5,'mat1h','Para que serve cada material','EF01HI06',[
    ['lápis','Serve para escrever e desenhar.'],['borracha','Serve para apagar.'],['tesoura','Serve para cortar papel.'],['régua','Serve para medir e traçar linhas.'],['mochila','Serve para levar o material.'],['caderno','Serve para guardar o que escrevemos.']],{quem:'O que é?'});
  MOD(1,'Módulo 5 · A escola',[esc1h,sal1h,hes1h,mat1h],'his');

  /* ---------- 6 · Brincadeiras ---------- */
  const bri1h=V(6,'bri1h','Brincadeiras de antes e de hoje','EF01HI05','O que seus avós já brincavam?','O que só existe há pouco tempo?',['piao','amarelinha','ciranda','bola_gude','pular_corda'],['videogame','tablet:o jogo no tablet','celular:o jogo no celular'],'É uma brincadeira antiga, e até hoje é divertida.',{porque:'Esse jogo precisa de energia e de tela.',nao:'Brincadeiras de hoje'});
  const brq1h=V(6,'brq1h','Brinquedo antigo ou novo','EF01HI05','Qual brinquedo é mais antigo?','Qual brinquedo é mais novo?',['cavalo_pau','boneca_pano','piao','carrinho_madeira','peteca'],['robo','videogame','carrinho_plastico'],'Antes, os brinquedos eram de madeira, pano e palha.',{porque:'Este brinquedo é de plástico ou usa pilha.',nao:'Brinquedos novos'});
  const pov1h=A(6,'pov1h','Brincadeiras de muitos povos','EF01HI05',[
    ['peteca','Os povos indígenas brincavam assim antes de os portugueses chegarem.'],['ciranda','É dança de roda, muito querida em Pernambuco.'],['capoeira','É jogo, luta e dança criado por africanos no Brasil.'],['pipa','Veio da Ásia e voa com o vento.'],['amarelinha','Pulamos nas casas riscadas no chão.'],['bola_gude','São bolinhas de vidro que rolam no chão.']],{quem:'Que brincadeira é?'});
  const jun1h=E(6,'jun1h','Brincar junto','EF01HI05',[
    ['na_fila','Esperar a vez.',true,'Assim todos brincam.'],['amigos','Chamar quem está sozinho.',true,'Com mais gente, fica melhor.'],['ajudar','Ajudar quem caiu.',true,'Amigo cuida de amigo.'],['compartilhar','Emprestar o brinquedo.',true,'Hoje eu empresto, amanhã me emprestam.'],
    ['excluir','Deixar um colega de fora.',false,'Todos podem brincar.'],['briga','Brigar porque perdeu.',false,'Perder faz parte do jogo.'],['empurrar','Empurrar para ganhar.',false,'Ganhar assim não vale.'],['furar_fila','Passar na frente.',false,'Cada um tem a sua vez.']]);
  MOD(1,'Módulo 6 · Brincadeiras',[bri1h,brq1h,pov1h,jun1h],'his');

  /* ---------- 7 · Trabalho ---------- */
  const pro1h=A(7,'pro1h','As profissões','EF01HI06',[
    ['padeiro','Ele faz o pão.'],['medica','Ela cuida dos doentes.'],['bombeiro','Ele apaga o fogo.'],['carteiro','Ele entrega cartas.'],['agricultor','Ele planta e colhe.'],['pedreiro','Ele constrói casas.'],['cabeleireira','Ela corta o cabelo.'],['motorista','Ele dirige o ônibus.']]);
  const ins1h=R(7,'ins1h','O instrumento de cada um','EF01HI06',{ab:'O que usa {}?',ba:'Quem usa {}?',par:'{a} usa {b}?'},[
    ['medica','estetoscopio','A médica escuta o coração com o estetoscópio.'],['pintor','rolo_tinta','O pintor passa a tinta com o rolo.'],['agricultor','enxada','O agricultor prepara a terra com a enxada.'],['costureira','maquina_costura','A costureira faz roupas na máquina.'],['pescador','rede_pesca','O pescador pega o peixe com a rede.'],['marceneiro','serrote','O marceneiro corta a madeira com o serrote.'],['pedreiro','pa_pedreiro','O pedreiro espalha a massa com a colher.']]);
  const cas1h=K(7,'cas1h','Trabalho em casa e fora','EF01HI03',{'em casa':['o cuidado com a casa e com a família','casa'],'fora de casa':['a profissão que a pessoa faz em outro lugar','trabalhadores']},[
    ['lavar_louca','em casa'],['cuidar_bebe','em casa'],['varrer:varrer o quarto','em casa'],['cozinhar:fazer o jantar da família','em casa'],['bombeiro:apagar incêndios','fora de casa'],['gari:limpar a rua','fora de casa'],['carteiro:entregar cartas','fora de casa'],['pescador:pescar no mar','fora de casa']],{q:'Onde é este trabalho: {}?',g:'Qual trabalho é {}?',n:'Qual trabalho não é {}?'});
  const cui1h=E(7,'cui1h','Cuidar do lugar','EF01HI04',[
    ['lixo_no_lixo','Jogar o lixo na lixeira.',true,'O lugar fica limpo para todos.'],['fechar_torneira','Fechar a torneira.',true,'Assim não falta água.'],['plantar_arvore','Plantar uma árvore.',true,'A árvore dá sombra e abrigo.'],['apagar_luz','Apagar a luz ao sair.',true,'Assim gastamos menos energia.'],
    ['lixo_chao','Jogar lixo no chão.',false,'O lixo suja e atrai bichos.'],['lavar_calcada','Lavar a calçada com mangueira.',false,'Gasta muita água. Use a vassoura.'],['riscar_parede','Riscar a parede da escola.',false,'A escola é de todos.'],['torneira_aberta','Deixar a água correr.',false,'A água vai embora sem ser usada.']]);
  MOD(1,'Módulo 7 · Trabalho',[pro1h,ins1h,cas1h,cui1h],'his');

  /* ---------- 8 · Festas I ---------- */
  const pas1h=W2(8,'pas1h','Carnaval e Páscoa','EF01HI08',[
    ['O que é do Carnaval?','O que não é do Carnaval?',['mascara_carnaval','frevo','samba:o tambor com pandeiro','carnaval:a fantasia com confete'],['ovo_pascoa','arvore_natal','bandeirinhas','gorro_natal'],'No Carnaval há máscaras, música e dança.','Carnaval'],
    ['O que é da Páscoa?','O que não é da Páscoa?',['ovo_pascoa','coelho:o coelho da Páscoa'],['mascara_carnaval','sanfona','arvore_natal','fogueira'],'O ovo e o coelho são símbolos da Páscoa.','Páscoa']]);
  const liv1h=V(8,'liv1h','O Dia do Livro','EF01HI08','O que combina com o Dia do Livro?','O que não combina com o Dia do Livro?',['ler:ler uma história','biblioteca','livro','ensinar_ler:ouvir uma história'],['bola_gude','sanfona','ovo_pascoa','videogame'],'O Dia do Livro Infantil é 18 de abril.',{porque:'Isso é de outras horas e festas.',nao:'Isso é de outras horas'});
  const mae1h=W2(8,'mae1h','A família comemora','EF01HI08',[
    ['Qual é o Dia das Mães?','Qual não é o Dia das Mães?',['folia_mae:a filha com a mãe'],['folia_pai:o filho com o pai','quadrilha','carnaval'],'No Dia das Mães, abraçamos quem cuida da gente. Ele é em maio.','Dia das Mães'],
    ['Qual é o Dia dos Pais?','Qual não é o Dia dos Pais?',['folia_pai:o filho com o pai'],['folia_mae:a filha com a mãe','quadrilha','aniversario'],'O Dia dos Pais é em agosto. Avós e tios que cuidam também são lembrados.','Dia dos Pais'],
    ['O que podemos dar de presente?','O que não é um presente?',['cartinha','flor','presente:o presente'],['lixo_chao:o lixo','poluicao_rio:o rio sujo'],'Um bilhete feito por você é um presente e tanto.','Um carinho']]);
  const fju1h=V(8,'fju1h','A festa junina','EF01HI08','O que é da festa junina?','O que não é da festa junina?',['bandeirinhas','fogueira','sanfona','chapeu_palha','milho','quadrilha'],['arvore_natal','ovo_pascoa','mascara_carnaval','gorro_natal'],'A festa junina é em junho, com milho, música e quadrilha.',{porque:'Isso é de outra festa.',nao:'Isso é de outra festa'});
  MOD(1,'Módulo 8 · Festas I',[pas1h,liv1h,mae1h,fju1h],'his');

  /* ---------- 9 · Festas II ---------- */
  const esf1h=K(9,'esf1h','Festa da escola e festa da família','EF01HI08',{'da escola':['a festa com a turma e a professora','festa_escola'],'da família':['a festa com os parentes','aniversario']},[
    ['quadrilha:a quadrilha da turma','da escola'],['recreio:a gincana no pátio','da escola'],['sala_aula:a festa de fim de ano da sala','da escola'],['aniversario:o aniversário do Léo em casa','da família'],['folia_mae:o almoço do Dia das Mães','da família'],['arvore_natal:a ceia de Natal com os avós','da família']],{q:'De quem é a festa: {}?',g:'Qual festa é {}?',n:'Qual festa não é {}?'});
  const fol1h=A(9,'fol1h','Quem é do folclore','EF01HI08',[
    ['saci','Tem uma perna só, gorro vermelho e viaja no redemoinho.'],['curupira','Tem os pés virados para trás e protege a mata.'],['iara','É metade peixe e canta no rio.'],['boitata','É uma cobra de fogo que protege os campos.'],['bumba','É um boi que dança na festa.']]);
  const ind1h=A(9,'ind1h','Os povos indígenas','EF01HI08',[
    ['oca','É uma casa grande de madeira e palha.'],['cesto','É trançado com fibras e guarda alimentos.'],['canoa','Leva as pessoas pelo rio.'],['rede_dormir:a rede','Foi inventada pelos indígenas, e muita gente dorme nela até hoje.'],['mandioca','É uma raiz que vira farinha e beiju.'],['peteca','É um brinquedo indígena que jogamos com a mão.']],{quem:'O que é?'});
  const nat1h=G(9,'nat1h','Natal e Ano-Novo','EF01HI08',[txt('O Natal',D.faixa(['mes_dez','arvore_natal']),'O Natal é no dia 25 de dezembro.'),txt('O Ano-Novo',D.faixa(['fogos','mes_jan']),'O ano termina em 31 de dezembro. No dia 1º de janeiro começa outro ano.')],l=>{
    const N=['arvore_natal','gorro_natal'], X=['fogueira','ovo_pascoa','mascara_carnaval','sanfona'];
    if (l===1) { const [c,p,d]=pick([['arvore_natal','O que é do Natal?','A árvore enfeitada é do Natal.'],['gorro_natal','O que é do Natal?','O gorro vermelho é do Natal.'],['fogos','O que é da festa de Ano-Novo?','Os fogos coloridos são do Ano-Novo.'],['mes_dez','Qual é o mês do Natal?','O Natal é em dezembro.']]); return q({p,opts:shuffle([c,c==='mes_dez'?pick(['mes_jun','mes_abr']):pick(X)]).map(t=>Ofig(t)),ans:D.cieNome(c),cls:'figs',ok:d,dica:d,ajuda:d}); }
    if (l===2) { const [p,f,c,d]=pick([['Em que mês é o Natal?','arvore_natal','mes_dez','O Natal é em dezembro, o mês 12.'],['Em que mês o ano começa?','fogos','mes_jan','O ano começa em janeiro, o mês 1.'],['Em que mês o ano termina?','gorro_natal','mes_dez','O ano termina em dezembro, o mês 12.'],['Que mês vem depois de dezembro?','mes_dez','mes_jan','Depois de dezembro, o ano novo começa em janeiro.']]);
      return q({p,pic:D.cie(f,130),opts:shuffle([c,pick(['mes_jun','mes_ago','mes_abr']),f==='mes_dez'?'mes_nov':c==='mes_dez'?'mes_jan':'mes_dez']).map(t=>Ofig(t)),ans:D.cieNome(c),cls:'figs',ok:d,dica:d}); }
    if (l===3) { const d=rnd(15,23); const p=`Hoje é ${d} de dezembro. Quantos dias faltam para o Natal, dia 25?`; return {t:'conta',pic:D.faixa(['arvore_natal'],70)+D.calendario(11,2026,[d,25]),p,s:p,eq:`25 − ${d} = {?}`,ans:25-d,ok:`Faltam ${25-d} dias.`,dica:`Conte os dias depois do ${d} até o 25.`}; }
    const L=[['arvore_natal','mes_dez'],['bandeirinhas','mes_jun'],['folia_mae','mes_mai'],['folia_pai','mes_ago'],['fogos:o começo do ano','mes_jan']], [f,m]=pick(L), nome=D.item(f).n;
    return q({p:f==='bandeirinhas'?'Em que mês é a festa junina?':f==='arvore_natal'?'Em que mês enfeitamos a árvore de Natal?':`Em que mês é ${nome}?`,pic:D.cie(D.item(f).f,130),opts:falso(m,L.map(x=>x[1]),3).map(t=>Ofig(t)),ans:D.cieNome(m),cls:'figs',ok:`É em ${D.cieNome(m)}.`,dica:`Procure ${D.cieNome(m)}.`});
  });
  MOD(1,'Módulo 9 · Festas II',[esf1h,fol1h,ind1h,nat1h],'his');
});

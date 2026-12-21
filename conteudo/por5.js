/* Língua Portuguesa · 5º ano · docs/PLANO-PORTUGUES.md §7.
   Questões e frases próprias, usando apenas U(), opc e conta. */
window.TRILHA_CONTEUDO.push(api => {
  const { U, MOD, pick, shuffle, D } = api;
  const ano=5, cor=['#1565c0','#2e7d32','#e65100','#6a1b9a','#c2185b','#00838f','#5d4037','#3949ab','#558b2f'];
  const O=(v,h=v)=>({v,h}), q=(p,extra)=>({t:'opc',p,s:p,...extra});
  const P=(p,html)=>({p,s:p,html}), L=t=>D.leitura(t);
  const opts=(c,e)=>shuffle([c,...shuffle([...new Set(e)].filter(x=>x!==c)).slice(0,2)]).map(x=>O(x,String(x).toUpperCase()));
  const unit=(id,title,m,bncc,intro,gen)=>U({ano,id,title,color:cor[m-1],bncc,intro,gen});
  const css=(s)=>String(s).toUpperCase();
  /* Para escolha de classe ou forma: uma linha = [exemplo, pergunta, certa, erros].
     N1 com exemplo destacado; N2 muda exemplo; N3 retira ajuda; N4 aplica em frase.
     O enunciado contém tudo que a fala contém. */
  function escolha(id,title,m,bncc,exp,linhas){
    const B=linhas.map(([texto,p,c,e])=>({texto,p,c,e})), a=B[0];
    return unit(id,title,m,bncc,[P(exp,L(a.texto)),P(`Veja como resolver: ${a.p} ${a.c}.`,L(a.texto+' → '+a.c))],l=>{
      const x=pick(B), p=l===4?`Leia a frase e responda: ${x.p}`:x.p;
      return q(p,{pic:L(x.texto),opts:opts(x.c,l===1?x.e.slice(0,1):x.e),ans:x.c,cls:'txt',ok:`${x.c}.`,dica:`Observe ${x.texto}.`,ajuda:l===1?`${a.texto} → ${a.c}`:''});
    });
  }
  function grafia(id,title,m,bncc,exp,linhas){
    const B=linhas.map(([c,e1,e2,frase])=>({c,e1,e2,frase})), a=B[0];
    return unit(id,title,m,bncc,[P(exp,L(a.c)),P(`Observe a escrita de ${a.c}.`,L(a.c))],l=>{
      const x=pick(B), p=l===4?`Qual palavra completa: ${x.frase.replace('___','?')}`:`Qual palavra está escrita corretamente?`;
      return q(p,{pic:l===4?L(x.frase.replace('___','___')):l===1?L(a.c):'',opts:opts(x.c,[x.e1,x.e2]),ans:x.c,cls:'txt',ok:x.frase.replace('___',x.c),dica:`Confira as letras de ${x.c}.`,ajuda:l===1?x.c:''});
    });
  }
  function palavra(id,title,m,bncc,exp,frases,alvo){
    const A=frases.map(([f,idx])=>({f:f.split(' '),idx})),a=A[0];
    return unit(id,title,m,bncc,[P(exp,L(a.f.join(' '))),P(`Na frase, ${a.f[a.idx]} é ${alvo}.`,L(a.f.join(' ')))],l=>{
      const x=pick(A), p=`Toque na palavra que é ${alvo}.`;
      if(l<=2)return q(p,{pic:L(x.f.join(' ')),opts:x.f.map((w,i)=>O(String(i),w)),ans:String(x.idx),cls:x.f.length<=4?'fila':'txt',ok:`${x.f[x.idx]} é ${alvo}.`,dica:`Procure a palavra que indica ${alvo}.`,ajuda:l===1?`Pergunte: qual palavra é ${alvo}?`:''});
      const certa=x.f[x.idx], err=x.f.filter((_,i)=>i!==x.idx);
      return q(l===3?`Qual palavra é ${alvo}?`:`Complete com ${alvo}: ${x.f.map((w,i)=>i===x.idx?'___':w).join(' ')}`,{opts:opts(certa,err),ans:certa,cls:'txt',ok:`${certa} é ${alvo}.`,dica:`Leia a frase: ${x.f.join(' ')}`,ajuda:''});
    });
  }


  /* Unidades na ordem do plano. */
  const dados=[
    ['Sons da palavra',[
      ['dit5p','Ditongos','EF05LP01','Duas vogais na mesma sílaba formam ditongo.',[
        ['PAI','O encontro AI de PAI é?','ditongo decrescente',['ditongo crescente','hiato']],['QUASE','O encontro UA de QUASE é?','ditongo crescente',['ditongo decrescente','hiato']],['MÃE','O encontro ÃE de MÃE é?','ditongo nasal',['ditongo oral','hiato']],['BOI','O encontro OI de BOI é?','ditongo oral',['ditongo nasal','hiato']]]],
      ['hia5p','Hiato e tritongo','EF05LP01','Hiato separa vogais; tritongo reúne três sons vocálicos na mesma sílaba.',[
        ['SA-Í-DA','Em SAÍDA, A e Í formam?','hiato',['ditongo','tritongo']],['LU-A','Em LUA, U e A formam?','hiato',['ditongo','tritongo']],['U-RU-GUAI','Em URUGUAI, UAI forma?','tritongo',['hiato','ditongo']],['PA-RA-GUAI','Em PARAGUAI, UAI forma?','tritongo',['hiato','ditongo']]]],
      ['dig5p','Dígrafo e encontro consonantal','EF05LP01','No dígrafo, duas letras representam um som.',[
        ['CHAVE','CH de CHAVE é?','dígrafo',['encontro consonantal','hiato']],['PRATO','PR de PRATO é?','encontro consonantal',['dígrafo','ditongo']],['NINHO','NH de NINHO é?','dígrafo',['encontro consonantal','ditongo']],['FLOR','FL de FLOR é?','encontro consonantal',['dígrafo','hiato']]]],
      ['gue5p','GA, GUE, GUI, QUE, QUI','EF05LP01','Leia e escolha a escrita correta.',[
        ['GUERRA','Complete: ___RRA.','GUE',['GE','QUE']],['GUIA','Complete: ___A.','GUI',['GI','QUI']],['QUEIJO','Complete: ___IJO.','QUE',['GE','GUE']],['QUILO','Complete: ___LO.','QUI',['GI','GUI']]]]
    ]],
    ['Acentuação',[
      ['ton5p','Sílaba tônica','EF05LP03','Oxítona: última sílaba forte; paroxítona: penúltima; proparoxítona: antepenúltima.',[
        ['CA-FÉ','CAFÉ é?','oxítona',['paroxítona','proparoxítona']],['JA-NE-LA','JANELA é?','paroxítona',['oxítona','proparoxítona']],['MÚ-SI-CA','MÚSICA é?','proparoxítona',['oxítona','paroxítona']],['A-NEL','ANEL é?','oxítona',['paroxítona','proparoxítona']]]],
      ['ace5p','Acentue as palavras','EF05LP03','Observe a posição do acento gráfico.',[
        ['LÁPIS','Qual grafia é correta?','LÁPIS',['LAPIS','LAPÍS']],['MÚSICA','Qual grafia é correta?','MÚSICA',['MUSICA','MUSÍCA']],['CAFÉ','Qual grafia é correta?','CAFÉ',['CAFE','CÁFE']],['ÁRVORE','Qual grafia é correta?','ÁRVORE',['ARVORE','ARVÓRE']]]],
      ['art5p','Artigos','EF05LP06','Artigos acompanham substantivos; definidos: o, a; indefinidos: um, uma.',[
        ['A MENINA','Em A MENINA, A é artigo?','definido',['indefinido','pronome']],['UM LIVRO','Em UM LIVRO, UM é artigo?','indefinido',['definido','verbo']],['O CÃO','Em O CÃO, O é artigo?','definido',['indefinido','numeral']],['UMA CASA','Em UMA CASA, UMA é artigo?','indefinido',['definido','pronome']]]],
      ['ha5p','Há/a, traz/atrás','EF05LP01','Há indica tempo passado; a pode indicar tempo futuro. Traz é do verbo trazer.',[
        ['ELE CHEGOU HÁ DOIS DIAS.','Qual palavra indica tempo passado?','HÁ',['A','ATRÁS']],['VIAJAREMOS DAQUI A UM DIA.','Qual palavra indica tempo futuro?','A',['HÁ','TRAZ']],['ELA TRAZ O LIVRO.','Qual palavra vem de trazer?','TRAZ',['ATRÁS','HÁ']],['O GATO FICOU ATRÁS DA PORTA.','Qual palavra indica posição?','ATRÁS',['TRAZ','A']]]]
    ]],
    ['Pontuação e sentido',[
      ['pon5p','Pontuação e tipos de frase','EF05LP04','A pontuação mostra a intenção da frase.',[
        ['QUE DIA É HOJE?','A frase faz uma pergunta. Qual sinal a encerra?','?',['!','.']],['QUE ALEGRIA!','A frase expressa emoção. Qual sinal a encerra?','!',['?','.']],['A AULA COMEÇOU.','A frase informa algo. Qual sinal a encerra?','.', ['?','!']],['CUIDADO!','A frase é uma advertência. Qual sinal a encerra?','!',['.','?']]]],
      ['sin5p','Sinônimo e antônimo','EF35LP12','Sinônimo tem sentido próximo; antônimo tem sentido oposto.',[
        ['FELIZ','Qual é sinônimo de FELIZ?','CONTENTE',['TRISTE','ZANGADO']],['ALTO','Qual é antônimo de ALTO?','BAIXO',['ELEVADO','GRANDE']],['RÁPIDO','Qual é sinônimo de RÁPIDO?','VELOZ',['LENTO','PARADO']],['CLARO','Qual é antônimo de CLARO?','ESCURO',['LUMINOSO','BRILHANTE']]]],
      ['hom5p','Homônimos','EF35LP12','Palavras de som igual podem ter sentidos e grafias diferentes.',[
        ['O CAVALO USA ___ .','Qual palavra completa a frase?','SELA',['CELA','SALA']],['O PRESO ESTÁ NA ___ .','Qual palavra completa a frase?','CELA',['SELA','SALA']],['O CARRO PRECISA DE ___ .','Qual palavra completa a frase?','CONSERTO',['CONCERTO','CONSERTOS']],['OUVI UM ___ DE PIANO.','Qual palavra completa a frase?','CONCERTO',['CONSERTO','CONSERTOS']]]],
      ['gjh5p','G, J e H inicial','EF05LP01','Observe a grafia de cada palavra.',[
        ['GIRAFA','Qual palavra está correta?','GIRAFA',['JIRAFA','HIRAFA']],['JANELA','Qual palavra está correta?','JANELA',['GANELA','HANELA']],['HOJE','Qual palavra está correta?','HOJE',['OJE','GOJE']],['HOMEM','Qual palavra está correta?','HOMEM',['OMEM','JOMEM']]]]
    ]],
    ['Substantivo',[
      ['tip5p','Tipos de substantivo','EF05LP01','Substantivo simples tem um radical; composto combina radicais; derivado vem de outra palavra.',[
        ['CASA','CASA é substantivo?','simples',['composto','derivado']],['GUARDA-CHUVA','GUARDA-CHUVA é substantivo?','composto',['simples','derivado']],['PEDREIRO','PEDREIRO vem de PEDRA; é?','derivado',['primitivo','composto']],['PEDRA','PEDRA dá origem a PEDREIRO; é?','primitivo',['derivado','composto']]]],
      ['col5p','Coletivo','EF05LP01','Substantivo coletivo nomeia um conjunto.',[
        ['PEIXES','Qual coletivo indica um grupo de peixes?','CARDUME',['ENXAME','ALCATEIA']],['LOBOS','Qual coletivo indica um grupo de lobos?','ALCATEIA',['CARDUME','REBANHO']],['ABELHAS','Qual coletivo indica um grupo de abelhas?','ENXAME',['CARDUME','ALCATEIA']],['ILHAS','Qual coletivo indica um grupo de ilhas?','ARQUIPÉLAGO',['ENXAME','REBANHO']]]],
      ['xch5p','X e CH','EF05LP01','Observe a escrita convencional com X ou CH.',[
        ['CHUVA','Qual grafia é correta?','CHUVA',['XUVA','CHUFA']],['XÍCARA','Qual grafia é correta?','XÍCARA',['CHÍCARA','XICARA']],['CHAVE','Qual grafia é correta?','CHAVE',['XAVE','CHAVI']],['PEIXE','Qual grafia é correta?','PEIXE',['PEICHE','PEIXI']]]],
      ['sx5p','Sons do X','EF05LP01','A letra X pode representar diferentes sons.',[
        ['XÍCARA','Em XÍCARA, X tem som de?','CH',['Z','S']],['EXAME','Em EXAME, X tem som de?','Z',['CH','S']],['TÁXI','Em TÁXI, X tem som de?','KS',['CH','Z']],['MÁXIMO','Em MÁXIMO, X tem som de?','S',['Z','KS']]]]
    ]],
    ['Flexão do substantivo',[
      ['gen5p','Gênero e epiceno','EF05LP01','Substantivos epicenos têm um gênero gramatical e indicam o sexo com macho ou fêmea.',[
        ['A COBRA MACHO','COBRA é classificada como?','epiceno',['comum de dois','sobrecomum']],['A ONÇA FÊMEA','ONÇA é classificada como?','epiceno',['comum de dois','sobrecomum']],['O ESTUDANTE','ESTUDANTE pode ter artigo O ou A. É?','comum de dois',['epiceno','sobrecomum']],['A CRIANÇA','CRIANÇA tem um gênero gramatical. É?','sobrecomum',['epiceno','comum de dois']]]],
      ['num5p','Plural de substantivos','EF05LP01','No plural, substantivos simples e compostos variam conforme sua formação.',[
        ['CIDADÃO','Qual é o plural de CIDADÃO?','CIDADÃOS',['CIDADÃES','CIDADÕES']],['PAPEL','Qual é o plural de PAPEL?','PAPÉIS',['PAPELS','PAPELES']],['BEIJA-FLOR','Qual é o plural de BEIJA-FLOR?','BEIJA-FLORES',['BEIJAS-FLOR','BEIJAS-FLORES']],['GUARDA-CHUVA','Qual é o plural de GUARDA-CHUVA?','GUARDA-CHUVAS',['GUARDAS-CHUVA','GUARDAS-CHUVAS']]]],
      ['gra5p','Grau do substantivo','EF05LP01','Aumentativo e diminutivo expressam tamanho ou afeto.',[
        ['CASINHA','CASINHA está em qual grau?','diminutivo',['aumentativo','normal']],['CASARÃO','CASARÃO está em qual grau?','aumentativo',['diminutivo','normal']],['LIVRINHO','LIVRINHO está em qual grau?','diminutivo',['aumentativo','normal']],['LIVRÃO','LIVRÃO está em qual grau?','aumentativo',['diminutivo','normal']]]],
      ['sc5p','-AM, -ÃO e SC','EF05LP01','Observe o tempo verbal e a escrita das palavras.',[
        ['ONTEM ELES CANTARAM.','Qual terminação indica passado?','-AM',['-ÃO','SC']],['AMANHÃ ELES CANTARÃO.','Qual terminação indica futuro?','-ÃO',['-AM','SC']],['NASCER','Qual sequência completa NA__ER?','SC',['SS','S']],['PISCINA','Qual sequência completa PI__INA?','SC',['SS','S']]]]
    ]],
    ['Adjetivo e numeral',[
      ['adj5p','Adjetivo e locução adjetiva','EF05LP01','Adjetivo caracteriza um substantivo; locução adjetiva reúne palavras com essa função.',[
        ['CASA BONITA','Em CASA BONITA, BONITA é?','adjetivo',['substantivo','verbo']],['AMOR DE MÃE','DE MÃE é?','locução adjetiva',['artigo','verbo']],['MENINO CALMO','Em MENINO CALMO, CALMO é?','adjetivo',['substantivo','pronome']],['LUZ DO SOL','DO SOL é?','locução adjetiva',['verbo','numeral']]]],
      ['pat5p','Adjetivo pátrio','EF05LP01','Adjetivo pátrio indica origem.',[
        ['BRASIL','Quem nasce no Brasil é?','brasileiro',['português','argentino']],['PORTUGAL','Quem nasce em Portugal é?','português',['brasileiro','francês']],['FRANÇA','Quem nasce na França é?','francês',['espanhol','português']],['ARGENTINA','Quem nasce na Argentina é?','argentino',['brasileiro','italiano']]]],
      ['gad5p','Grau do adjetivo','EF05LP01','O comparativo compara; o superlativo intensifica uma qualidade.',[
        ['ANA É MAIS ALTA QUE BIA.','A frase expressa qual grau?','comparativo',['superlativo','positivo']],['ANA É ALTÍSSIMA.','A frase expressa qual grau?','superlativo',['comparativo','positivo']],['O CÉU É AZUL.','A frase expressa qual grau?','positivo',['superlativo','comparativo']],['LEO É TÃO RÁPIDO QUANTO RUI.','A frase expressa qual grau?','comparativo',['superlativo','positivo']]]],
      ['nml5p','Tipos de numeral','EF05LP01','Cardinal indica quantidade; ordinal, ordem; multiplicativo, múltiplo; fracionário, parte.',[
        ['DOIS LIVROS','DOIS é numeral?','cardinal',['ordinal','fracionário']],['SEGUNDO LUGAR','SEGUNDO é numeral?','ordinal',['cardinal','multiplicativo']],['O DOBRO','DOBRO é numeral?','multiplicativo',['ordinal','fracionário']],['METADE','METADE é numeral?','fracionário',['cardinal','ordinal']]]]
    ]],
    ['Pronomes',[
      ['pes5p','Pronomes pessoais','EF05LP06','Pronome pessoal reto pode ser sujeito; oblíquo complementa o verbo; tratamento se dirige a alguém.',[
        ['EU LEIO.','EU é pronome pessoal?','reto',['oblíquo','de tratamento']],['ELA ME VIU.','ME é pronome pessoal?','oblíquo',['reto','de tratamento']],['VOCÊ CHEGOU.','VOCÊ é pronome?','de tratamento',['oblíquo','possessivo']],['NÓS ESTUDAMOS.','NÓS é pronome pessoal?','reto',['oblíquo','demonstrativo']]]],
      ['pos5p','Pronomes possessivos','EF35LP14','Pronomes possessivos indicam posse.',[
        ['MEU LIVRO','Qual palavra indica posse?','MEU',['LIVRO','O']],['NOSSA CASA','Qual palavra indica posse?','NOSSA',['CASA','A']],['TEU CADERNO','Qual palavra indica posse?','TEU',['CADERNO','UM']],['SUAS IDEIAS','Qual palavra indica posse?','SUAS',['IDEIAS','AS']]]],
      ['dem5p','Demonstrativos e indefinidos','EF35LP14','Demonstrativos situam; indefinidos indicam algo de modo vago.',[
        ['ESTE LIVRO','ESTE é pronome?','demonstrativo',['indefinido','possessivo']],['ALGUM LIVRO','ALGUM é pronome?','indefinido',['demonstrativo','pessoal']],['AQUELA CASA','AQUELA é pronome?','demonstrativo',['possessivo','indefinido']],['NINGUÉM VEIO.','NINGUÉM é pronome?','indefinido',['demonstrativo','possessivo']]]],
      ['sob5p','Sobre, sob, S e SS','EF05LP01','SOB indica posição inferior; SOBRE indica posição superior ou assunto.',[
        ['O LIVRO ESTÁ ___ A MESA.','Qual palavra indica posição superior?','SOBRE',['SOB','SOBRA']],['O GATO DORME ___ A CAMA.','Qual palavra indica posição inferior?','SOB',['SOBRE','SOBRA']],['PÁSSARO','Qual grafia está correta?','PÁSSARO',['PÁSARO','PÁÇARO']],['PASSEIO','Qual grafia está correta?','PASSEIO',['PASEIO','PACEIO']]]]
    ]],
    ['Verbos',[
      ['mod5p','Infinitivo, modo e tempo','EF05LP05','Infinitivo termina em -ar, -er ou -ir; modos indicam certeza, possibilidade ou ordem.',[
        ['CANTAR','CANTAR está em qual forma?','infinitivo',['gerúndio','particípio']],['EU CANTO.','A ação é apresentada como fato. Qual modo?','indicativo',['subjuntivo','imperativo']],['TALVEZ EU CANTE.','A ação é possibilidade. Qual modo?','subjuntivo',['indicativo','imperativo']],['CANTE AGORA!','A frase dá uma ordem. Qual modo?','imperativo',['indicativo','subjuntivo']],['ONTEM EU CANTEI.','A ação ocorreu em qual tempo?','passado',['presente','futuro']],['AMANHÃ EU CANTAREI.','A ação ocorrerá em qual tempo?','futuro',['passado','presente']]]],
      ['reg5p','Verbos regulares','EF05LP05','Verbo regular mantém o radical nas formas conjugadas.',[
        ['EU CANTO.','CANTO está em qual modo?','indicativo',['subjuntivo','imperativo']],['QUE EU CANTE.','CANTE está em qual modo?','subjuntivo',['indicativo','imperativo']],['CANTE VOCÊ!','CANTE VOCÊ está em qual modo?','imperativo',['indicativo','subjuntivo']],['HOJE NÓS CANTAMOS.','CANTAMOS está em qual tempo?','presente',['futuro','pretérito perfeito']]]],
      ['irr5p','Verbos irregulares','EF05LP05','Verbos como pôr, ter, haver, ser e estar têm formas próprias.',[
        ['EU PONHO O LIVRO.','PONHO vem de qual verbo?','PÔR',['TER','HAVER']],['ELE TEM UM CÃO.','TEM vem de qual verbo?','TER',['SER','ESTAR']],['HÁ UM LIVRO AQUI.','HÁ vem de qual verbo?','HAVER',['TER','PÔR']],['NÓS SOMOS AMIGOS.','SOMOS vem de qual verbo?','SER',['ESTAR','HAVER']],['EU ESTOU AQUI.','ESTOU vem de qual verbo?','ESTAR',['SER','HAVER']]]],
      ['ger5p','Gerúndio e particípio','EF05LP05','Gerúndio indica ação em curso; particípio aparece em tempos compostos.',[
        ['ESTOU CANTANDO.','CANTANDO é?','gerúndio',['particípio','infinitivo']],['TENHO CANTADO.','CANTADO é?','particípio',['gerúndio','infinitivo']],['ESTOU CORRENDO.','CORRENDO é?','gerúndio',['particípio','infinitivo']],['TENHO ESCRITO.','ESCRITO é?','particípio',['gerúndio','infinitivo']]]]
    ]],
    ['Oração e ligações',[
      ['suj5p','Sujeito e predicado','EF05LP07','Sujeito é de quem se fala; predicado informa algo sobre o sujeito.',[
        ['O CÃO LATE.','Qual é o sujeito?','O CÃO',['LATE','O CÃO LATE']],['A MENINA CANTA.','Qual é o predicado?','CANTA',['A MENINA','A MENINA CANTA']],['OS PÁSSAROS VOAM.','Qual é o sujeito?','OS PÁSSAROS',['VOAM','OS PÁSSAROS VOAM']],['PEDRO CORRE.','Qual é o predicado?','CORRE',['PEDRO','PEDRO CORRE']]]],
      ['adv5p','Advérbio','EF05LP07','Advérbio pode indicar tempo, lugar, modo ou intensidade.',[
        ['ELA CHEGOU ONTEM.','ONTEM indica?','tempo',['lugar','modo']],['ELE MORA AQUI.','AQUI indica?','lugar',['tempo','intensidade']],['ELA FALOU CALMAMENTE.','CALMAMENTE indica?','modo',['lugar','tempo']],['ELE CORREU MUITO.','MUITO indica?','intensidade',['tempo','lugar']]]],
      ['prp5p','Preposição, crase e conjunção','EF05LP08','Preposição liga termos; conjunção liga orações. Crase une a preposição a ao artigo a.',[
        ['LIVRO DE ANA','DE é?','preposição',['conjunção','advérbio']],['SAÍ E VOLTEI.','E liga ações; é?','conjunção',['preposição','advérbio']],['FUI À ESCOLA.','À indica?','crase',['conjunção','advérbio']],['ELE SAIU COM A MÃE.','COM é?','preposição',['conjunção','artigo']]]],
      ['pqe5p','Interjeição, porquês e tem/têm','EF05LP08','Interjeição expressa emoção; por que pergunta, porque explica; tem é singular e têm é plural.',[
        ['UFA! TERMINEI.','UFA! é?','interjeição',['preposição','conjunção']],['POR QUE VOCÊ SAIU?','Qual forma inicia essa pergunta?','POR QUE',['PORQUE','PORQUÊ']],['SAÍ PORQUE CHOVIA.','Qual forma apresenta a explicação?','PORQUE',['POR QUE','PORQUÊ']],['VOCÊ SAIU POR QUÊ?','Qual forma termina essa pergunta?','POR QUÊ',['POR QUE','PORQUE']],['NÃO SEI O PORQUÊ.','Qual forma é substantivo?','PORQUÊ',['PORQUE','POR QUÊ']],['ELE TEM UM LIVRO.','Qual forma acompanha ELE?','TEM',['TÊM','TÉM']],['ELES TÊM LIVROS.','Qual forma acompanha ELES?','TÊM',['TEM','TÉM']]]]
    ]]
  ];
  dados.forEach(([nome,unidades],i)=>MOD(5,`Módulo ${i+1} · ${nome}`,unidades.map(([id,titulo,bncc,exp,linhas])=>escolha(id,titulo,i+1,bncc,exp,linhas)),'por'));
});

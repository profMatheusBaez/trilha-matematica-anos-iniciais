/* Língua Portuguesa · 3º ano · docs/PLANO-PORTUGUES.md §5.
   Questões e frases próprias, usando apenas U(), opc e conta. */
window.TRILHA_CONTEUDO.push(api => {
  const { U, MOD, pick, shuffle, D } = api;
  const ano=3, cor=['#1565c0','#2e7d32','#e65100','#6a1b9a','#c2185b','#00838f','#5d4037','#3949ab','#558b2f'];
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
      return q(p,{pic:L(x.texto),opts:opts(x.c,x.e),ans:x.c,cls:'txt',ok:`${x.c}.`,dica:`Observe ${x.texto}.`,ajuda:l===1?`${a.texto} → ${a.c}`:''});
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

  /* Módulo 1 · CFP3 B1 p.4–14 */
  const oab3p=escolha('oab3p','Ordem até a 2ª letra',1,'EF03LP01','Compare uma letra por vez, da esquerda para a direita.',[
    ['CASA · CAVALO · CENOURA','Qual vem primeiro no alfabeto?','CASA',['CAVALO','CENOURA']],
    ['BOLA · BULE · BICO','Qual vem primeiro no alfabeto?','BICO',['BOLA','BULE']],
    ['PATO · PIPA · PERA','Qual vem primeiro no alfabeto?','PATO',['PIPA','PERA']],
    ['GATO · GIRAFA · GOTA','Qual vem primeiro no alfabeto?','GATO',['GIRAFA','GOTA']]
  ]);
  const cls3p=escolha('cls3p','Quantidade de sílabas',1,'EF03LP05','Uma, duas, três ou mais sílabas dão nomes diferentes.',[
    ['SOL = SOL','Como se chama a palavra com uma sílaba?','monossílaba',['dissílaba','trissílaba']],
    ['BO-LA','Como se chama a palavra com duas sílabas?','dissílaba',['monossílaba','trissílaba']],
    ['JA-NE-LA','Como se chama a palavra com três sílabas?','trissílaba',['dissílaba','polissílaba']],
    ['E-LE-FAN-TE','Como se chama a palavra com quatro sílabas?','polissílaba',['trissílaba','dissílaba']]
  ]);
  const ton3p=escolha('ton3p','Sílaba tônica',1,'EF03LP06','A sílaba tônica é a parte falada com mais força.',[
    ['CA-FÉ','Qual é a sílaba tônica?','FÉ',['CA','CAFÉ']],
    ['JA-NE-LA','Qual é a sílaba tônica?','NE',['JA','LA']],
    ['MÉ-DI-CO','Qual é a sílaba tônica?','MÉ',['DI','CO']],
    ['CA-VA-LO','Qual é a sílaba tônica?','VA',['CA','LO']]
  ]);
  const mpb3p=grafia('mpb3p','M antes de P e B',1,'EF03LP01','Antes de P e B, usamos M em palavras como TAMPA.',[
    ['tampa','tanpa','tãpa','A ___ FECHOU O POTE.'],
    ['lâmpada','lânpada','lâpada','A ___ ACENDEU.'],
    ['empada','enpada','epada','A ___ ASSOU.'],
    ['bombom','bonbom','bobom','O ___ É DOCE.']
  ]);
  MOD(3,'Módulo 1 · Alfabeto e sílaba',[oab3p,cls3p,ton3p,mpb3p],'por');

  /* Módulo 2 · CFP3 B2 p.22–30 */
  const env3p=escolha('env3p','Encontro vocálico',2,'EF03LP02','Duas vogais próximas podem ficar juntas ou em sílabas diferentes.',[
    ['PAI','Em PAI, AI é encontro de vogais em uma sílaba?','sim',['não','três sílabas']],
    ['SA-Í-DA','Em SAÍDA, A e Í ficam na mesma sílaba?','não',['sim','não há vogais']],
    ['BOI','Em BOI, OI fica na mesma sílaba?','sim',['não','três sílabas']],
    ['LU-A','Em LUA, U e A ficam na mesma sílaba?','não',['sim','não há vogais']]
  ]);
  const enc3p=escolha('enc3p','Encontro consonantal',2,'EF03LP02','Em PRATO, P e R aparecem juntos e os dois sons são ouvidos.',[
    ['PRATO','Quais consoantes estão juntas?','PR',['PA','RA']],
    ['BLUSA','Quais consoantes estão juntas?','BL',['BU','LU']],
    ['TREM','Quais consoantes estão juntas?','TR',['TE','RE']],
    ['FLOR','Quais consoantes estão juntas?','FL',['FO','LO']]
  ]);
  const dig3p=escolha('dig3p','Dígrafos',2,'EF03LP02','Dígrafo são duas letras para representar um som.',[
    ['CHAVE','Qual par de letras forma um som só?','CH',['CA','AV']],
    ['NINHO','Qual par de letras forma um som só?','NH',['NI','HO']],
    ['CARRO','Qual par de letras forma um som só?','RR',['CA','RO']],
    ['FOLHA','Qual par de letras forma um som só?','LH',['FO','HA']]
  ]);
  const eio3p=grafia('eio3p','E/I, O/U, EI, OU',2,'EF03LP01','Observe as vogais de cada palavra antes de completar.',[
    ['peixe','pêxe','pixe','O ___ NADA.'],
    ['queijo','quijo','qujo','O ___ DERRETEU.'],
    ['tesoura','tesora','tizoura','A ___ CORTOU O PAPEL.'],
    ['ouvido','ovido','ovído','O ___ ESCUTOU.']
  ]);
  MOD(3,'Módulo 2 · Encontros e dígrafos',[env3p,enc3p,dig3p,eio3p],'por');

  /* Módulo 3 · CFP3 B3 p.35–42 */
  const pon3p=escolha('pon3p','Sinais de pontuação',3,'EF03LP07','O sinal final mostra se contamos, perguntamos ou exclamamos.',[
    ['BIA CHEGOU __','Qual sinal termina uma informação?','.', ['?','!']],
    ['ONDE ESTÁ O GATO __','Qual sinal termina uma pergunta?','?',['.','!']],
    ['QUE DIA LINDO __','Qual sinal expressa admiração?','!',['.','?']],
    ['A BOLA ROLOU __','Qual sinal termina uma afirmação?','.', ['?','!']]
  ]);
  const vir3p=escolha('vir3p','Vírgula em listas',3,'EF03LP07','A vírgula separa itens de uma lista.',[
    ['BIA PEGOU BOLA PIPA E DADO','Qual frase separa a lista?','Bia pegou bola, pipa e dado.',['Bia pegou, bola pipa e dado.','Bia pegou bola pipa, e dado.']],
    ['ANA VIU GATO PATO E SAPO','Qual frase separa a lista?','Ana viu gato, pato e sapo.',['Ana, viu gato pato e sapo.','Ana viu gato pato, e sapo.']],
    ['LÉO LEVOU LÁPIS LIVRO E RÉGUA','Qual frase separa a lista?','Léo levou lápis, livro e régua.',['Léo, levou lápis livro e régua.','Léo levou lápis livro, e régua.']],
    ['NINA PLANTOU ROSA CRAVO E FLOR','Qual frase separa a lista?','Nina plantou rosa, cravo e flor.',['Nina, plantou rosa cravo e flor.','Nina plantou rosa cravo, e flor.']]
  ]);
  const afn3p=escolha('afn3p','Afirmativa e negativa',3,'EF03LP07','NÃO pode transformar uma afirmação em negação.',[
    ['BIA PULOU','Qual frase nega a ação?','Bia não pulou.',['Bia pulou.','Bia pulou muito.']],
    ['O GATO DORMIU','Qual frase nega a ação?','O gato não dormiu.',['O gato dormiu.','O gato dormiu cedo.']],
    ['LÉO CANTOU','Qual frase afirma a ação?','Léo cantou.',['Léo não cantou.','Léo nunca cantou.']],
    ['A BOLA ROLOU','Qual frase afirma a ação?','A bola rolou.',['A bola não rolou.','A bola nunca rolou.']]
  ]);
  const exi3p=escolha('exi3p','Exclamar ou perguntar',3,'EF03LP07','Uma pergunta pede resposta; uma exclamação mostra emoção.',[
    ['ONDE ESTÁ A PIPA?','Que tipo de frase é esta?','interrogativa',['exclamativa','afirmativa']],
    ['QUE PIPA LINDA!','Que tipo de frase é esta?','exclamativa',['interrogativa','negativa']],
    ['VOCÊ VIU A PIPA?','Que tipo de frase é esta?','interrogativa',['exclamativa','negativa']],
    ['VIVA, ACHAMOS A PIPA!','Que tipo de frase é esta?','exclamativa',['interrogativa','negativa']]
  ]);
  MOD(3,'Módulo 3 · Frases e pontuação',[pon3p,vir3p,afn3p,exi3p],'por');

  /* As unidades serão registradas abaixo, na ordem exata do plano. */
});

/* Língua Portuguesa · 4º ano · docs/PLANO-PORTUGUES.md §6.
   Questões e frases próprias, usando apenas U(), opc e conta. */
window.TRILHA_CONTEUDO.push(api => {
  const { U, MOD, pick, shuffle, D } = api;
  const ano=4, cor=['#1565c0','#2e7d32','#e65100','#6a1b9a','#c2185b','#00838f','#5d4037','#3949ab','#558b2f'];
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



  /* Módulo 1 · CFP4 B1 p.4–12 */
  const dit4p=escolha('dit4p','Ditongo, tritongo e hiato',1,'EF04LP01','Observe se as vogais ficam na mesma sílaba.',[
    ['PAI','Em PAI, AI é qual encontro?','ditongo',['hiato','tritongo']],
    ['URUGUAI','Em URUGUAI, UAI é qual encontro?','tritongo',['ditongo','hiato']],
    ['SA-Í-DA','Em SAÍDA, A e Í formam qual encontro?','hiato',['ditongo','tritongo']],
    ['LU-A','Em LUA, U e A formam qual encontro?','hiato',['ditongo','tritongo']]
  ]);
  const enc4p=escolha('enc4p','Encontro consonantal',1,'EF04LP01','Em PRATO, P e R aparecem juntos e cada letra tem som.',[
    ['PRATO','Quais consoantes estão juntas?','PR',['PA','RA']],
    ['BLUSA','Quais consoantes estão juntas?','BL',['BU','LU']],
    ['FLOR','Quais consoantes estão juntas?','FL',['FO','LO']],
    ['TREM','Quais consoantes estão juntas?','TR',['TE','RE']]
  ]);
  const dig4p=escolha('dig4p','Dígrafos',1,'EF04LP01','Duas letras para um som formam um dígrafo.',[
    ['CHAVE','Qual par forma um único som?','CH',['CA','AV']],
    ['NINHO','Qual par forma um único som?','NH',['NI','HO']],
    ['FOLHA','Qual par forma um único som?','LH',['FO','HA']],
    ['CARRO','Qual par forma um único som?','RR',['CA','RO']]
  ]);
  const ei4p=grafia('ei4p','E/I e O/U',1,'EF04LP01','Observe as vogais de cada palavra.',[
    ['peixe','pixe','pêxe','O ___ NADA.'],
    ['queijo','quijo','qujo','O ___ DERRETEU.'],
    ['tesoura','tesora','tizoura','A ___ CORTOU.'],
    ['ouvido','ovido','ovído','O ___ ESCUTOU.']
  ]);
  MOD(4,'Módulo 1 · Encontros e dígrafos',[dit4p,enc4p,dig4p,ei4p],'por');

  /* Módulo 2 · CFP4 B2 p.19–26 */
  const ton4p=escolha('ton4p','Sílaba tônica',2,'EF04LP04','A posição da sílaba forte define a classificação.',[
    ['CA-FÉ','CA-FÉ é oxítona, paroxítona ou proparoxítona?','oxítona',['paroxítona','proparoxítona']],
    ['JA-NE-LA','JA-NE-LA é oxítona, paroxítona ou proparoxítona?','paroxítona',['oxítona','proparoxítona']],
    ['MÉ-DI-CO','MÉ-DI-CO é oxítona, paroxítona ou proparoxítona?','proparoxítona',['oxítona','paroxítona']],
    ['A-BA-CA-XI','A-BA-CA-XI é oxítona, paroxítona ou proparoxítona?','oxítona',['paroxítona','proparoxítona']]
  ]);
  const ace4p=grafia('ace4p','Acento correto',2,'EF04LP04','A sílaba forte ajuda a verificar o acento.',[
    ['pássaro','passaro','pâssaro','O ___ CANTOU.'],
    ['lâmpada','lampada','lámpada','A ___ ACENDEU.'],
    ['xícara','xicara','xîcara','A ___ CAIU.'],
    ['árvore','arvore','ârvore','A ___ CRESCEU.']
  ]);
  const art4p=escolha('art4p','Artigos',2,'EF04LP01','Artigo definido aponta algo conhecido; indefinido apresenta algo.',[
    ['__ GATO DORMIU','Qual artigo definido completa a frase?','O',['UM','A']],
    ['__ BOLA ROLOU','Qual artigo definido completa a frase?','A',['UMA','O']],
    ['__ PATO APARECEU','Qual artigo indefinido completa a frase?','UM',['O','UMA']],
    ['__ PIPA VOOU','Qual artigo indefinido completa a frase?','UMA',['A','UM']]
  ]);
  const mn4p=grafia('mn4p','M ou N antes de consoante',2,'EF04LP01','Antes de P e B, usa-se M; antes de outras consoantes, muitas vezes N.',[
    ['tampa','tanpa','tãpa','A ___ FECHOU.'],
    ['empada','enpada','epada','A ___ ASSOU.'],
    ['pente','pemte','pete','O ___ CAIU.'],
    ['tinta','timta','tita','A ___ ACABOU.']
  ]);
  MOD(4,'Módulo 2 · Acentuação',[ton4p,ace4p,art4p,mn4p],'por');

  /* Módulo 3 · CFP4 B3 p.33–38 */
  const pon4p=escolha('pon4p','Pontuação',3,'EF04LP05','O sinal final mostra se a frase conta, pergunta ou exclama.',[
    ['A BOLA ROLOU __','Qual sinal encerra uma informação?','.', ['?','!']],
    ['ONDE ESTÁ O GATO __','Qual sinal encerra uma pergunta?','?',['.','!']],
    ['QUE DIA LINDO __','Qual sinal expressa admiração?','!',['.','?']],
    ['O PATO NADOU __','Qual sinal encerra uma afirmação?','.', ['?','!']]
  ]);
  const fal4p=escolha('fal4p','Pontuar falas',3,'EF04LP05','O travessão pode marcar a fala de uma personagem.',[
    ['TUCA DISSE: OI, BIA!','Qual escrita marca a fala?','Tuca disse: — Oi, Bia!',['— Tuca disse: Oi, Bia!','Tuca disse —: Oi, Bia!']],
    ['BIA PERGUNTOU: CADÊ A PIPA?','Qual escrita marca a fala?','Bia perguntou: — Cadê a pipa?',['— Bia perguntou: Cadê a pipa?','Bia perguntou —: Cadê a pipa?']],
    ['LÉO DISSE: O GATO DORMIU.','Qual escrita marca a fala?','Léo disse: — O gato dormiu.',['— Léo disse: O gato dormiu.','Léo disse —: O gato dormiu.']],
    ['NINA GRITOU: VIVA!','Qual escrita marca a fala?','Nina gritou: — Viva!',['— Nina gritou: Viva!','Nina gritou —: Viva!']]
  ]);
  const vir4p=escolha('vir4p','Vírgula',3,'EF04LP05','A vírgula separa itens de uma lista ou marca um chamamento.',[
    ['BIA VIU GATO PATO E SAPO','Qual frase separa os itens?','Bia viu gato, pato e sapo.',['Bia, viu gato pato e sapo.','Bia viu gato pato, e sapo.']],
    ['LÉO PEGOU LÁPIS LIVRO E RÉGUA','Qual frase separa os itens?','Léo pegou lápis, livro e régua.',['Léo, pegou lápis livro e régua.','Léo pegou lápis livro, e régua.']],
    ['BIA VENHA AQUI','Qual frase marca o chamamento?','Bia, venha aqui.',['Bia venha, aqui.','Bia venha aqui,']],
    ['TUCA OLHE A PIPA','Qual frase marca o chamamento?','Tuca, olhe a pipa.',['Tuca olhe, a pipa.','Tuca olhe a, pipa.']]
  ]);
  const tfr4p=escolha('tfr4p','Tipos de frase',3,'EF04LP05','A intenção e o sinal ajudam a classificar a frase.',[
    ['BIA CHEGOU.','Esta frase conta, pergunta ou exclama?','conta',['pergunta','exclama']],
    ['BIA CHEGOU?','Esta frase conta, pergunta ou exclama?','pergunta',['conta','exclama']],
    ['QUE BOM!','Esta frase conta, pergunta ou exclama?','exclama',['conta','pergunta']],
    ['ONDE ESTÁ A BOLA?','Esta frase conta, pergunta ou exclama?','pergunta',['conta','exclama']]
  ]);
  MOD(4,'Módulo 3 · Pontuação',[pon4p,fal4p,vir4p,tfr4p],'por');

  /* Unidades na ordem do plano. */
});

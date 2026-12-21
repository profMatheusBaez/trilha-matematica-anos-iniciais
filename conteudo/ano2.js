/* =====================================================================
   2º ANO · 10 módulos (BNCC EF02MA01 a EF02MA23)
   ===================================================================== */
window.TRILHA_CONTEUDO.push(api => {
  const { U, MOD, rnd, pick, shuffle, D } = api;
  const ano = 2;
  const O = (v, h, a) => ({ v, h, a });
  const umDe = (arr, n) => shuffle(arr.slice()).slice(0, n);
  const NOMES = ['Bia','Léo','Ana','Davi','Lia','Caio','Nina','Théo'];
  const COISAS = [['figurinhas','figurinha'],['bolinhas de gude','bolinha de gude'],['lápis de cor','lápis de cor'],['adesivos','adesivo'],['carrinhos','carrinho']];
  const opsNum = (ans, deltas, min=0) => { const s = new Set([ans]); for (const d of shuffle(deltas.slice())) { const v = ans+d; if (v>=min && s.size<3) s.add(v); } let k=1; while (s.size<3) s.add(ans+(k++)*7); return shuffle([...s]).map(v=>O(String(v), v)); };

  /* 1 · Números até 1000 */
  const cent = U({ ano, id:'cent', title:'Centenas', bncc:'EF02MA01, EF02MA02', color:'#3949ab',
    intro:[
      { p:'Dez barrinhas = uma placa', s:'Dez barrinhas de dez formam uma placa. A placa vale cem. É uma centena.', html:`${D.dourado(100)}<div class="eqbig">10 dezenas = 100</div>` },
      { p:'Placas, barrinhas e cubinhos', s:'Duas placas, três barrinhas e quatro cubinhos: duzentos e trinta e quatro.', html:`${D.dourado(234)}<div class="eqbig">${D.ordens(234,3)}</div>` }
    ],
    gen(l){
      const n = l===1 ? 100*rnd(1,3)+10*rnd(0,4)+rnd(0,5) : l===2 ? rnd(101,599) : rnd(100,999);
      if (l===4){ const ops = opsNum(n, [90,-90,9,-9,-100,100], 100).map(o=>O(o.v, String(o.v)));
        return { t:'opc', pic:D.dourado(n), p:'Que número é este?', s:'Que número o material dourado mostra?', opts:ops, ans:String(n), ok:`${Math.floor(n/100)} centenas, ${Math.floor(n/10)%10} dezenas e ${n%10} unidades = ${n}.`, dica:'Conte as placas (100), depois as barrinhas (10) e os cubinhos (1).' }; }
      return { t:'conta', pic:l<=2?D.dourado(n):D.ordens(n,3), p:l<=2?'Que número é este?':'Que número está no quadro?', s:l<=2?'Conte as placas, as barrinhas e os cubinhos. Que número é?':'Leia o quadro de centenas, dezenas e unidades. Que número é?', eq:'= {?}', ans:n,
        ajuda:'Placa = 100 · barrinha = 10 · cubinho = 1', ok:`${n}.`, dica:`São ${Math.floor(n/100)} centenas, ${Math.floor(n/10)%10} dezenas e ${n%10} unidades.` };
    } });
  const comp2 = U({ ano, id:'cmp2', title:'Comparar e achar a diferença', bncc:'EF02MA01, EF02MA03', color:'#ef6c00',
    intro:[
      { p:'Quem tem mais?', s:'Bia tem 8 figurinhas e Léo tem 5. Bia tem mais. Quantas a mais? Oito menos cinco: três.', html:`<div class="eqbig">8 &gt; 5 · 8 − 5 = 3</div>${D.bolinhas(8,'#ef5350')}${D.bolinhas(5,'#42a5f5')}` },
      { p:'Números grandes', s:'Para comparar 352 e 325, olhe primeiro as centenas: são iguais. Depois as dezenas: cinco é mais que dois. Então 352 é maior.', html:`<div class="eqbig">352 &gt; 325</div>` }
    ],
    gen(l){
      if (l<=2){ const a = rnd(l===1?10:100, l===1?99:999); let b; do { b = l===1 ? rnd(10,99) : (Math.random()<.5 ? Number(String(a).split('').reverse().join('')) : rnd(100,999)); } while (b===a || b<10);
        const q = pick(['maior','menor']), ans = q==='maior'?Math.max(a,b):Math.min(a,b);
        return { t:'opc', p:`Qual é o <em>${q}</em>?`, s:`Qual número é o ${q}: ${a} ou ${b}?`, opts:[O(String(a),a),O(String(b),b)], ans:String(ans), ok:`${ans} é o ${q}.`, dica:'Compare primeiro o algarismo da esquerda (a ordem maior).' }; }
      const nm = pick(NOMES), nm2 = pick(NOMES.filter(x=>x!==nm)), [c] = pick(COISAS), a = rnd(l===3?6:20, l===3?20:60), b = rnd(2, a-1);
      return { t:'conta', pic:l===3?`${D.bolinhas(a,'#ef5350')}${D.bolinhas(b,'#42a5f5')}`:'', p:`${nm} tem ${a} ${c}. ${nm2} tem ${b}. Quantas a mais ${nm} tem?`, s:`${nm} tem ${a} ${c}. ${nm2} tem ${b}. Quantos ${nm} tem a mais?`, eq:`${a} − ${b} = {?}`, ans:a-b, ok:`${a} − ${b} = ${a-b}.`, dica:'A diferença é quanto falta para o menor chegar no maior.' };
    } });
  MOD(ano, 'Módulo 1 · Números até 1000', [cent, comp2]);

  /* 2 · Montar e desmontar números */
  const decomp = U({ ano, id:'dec2', title:'Decompor e compor', bncc:'EF02MA04', color:'#00897b',
    intro:[
      { p:'Desmontar um número', s:'O número 346 é 300, mais 40, mais 6.', html:`${D.dourado(346)}<div class="eqbig">346 = 300 + 40 + 6</div>` },
      { p:'Montar de novo', s:'E se juntarmos 200, 50 e 3, montamos o 253.', html:`<div class="eqbig">200 + 50 + 3 = 253</div>` }
    ],
    gen(l){
      const n = l===1 ? rnd(11,99) : rnd(101,999), c = Math.floor(n/100)*100, d = Math.floor(n/10)%10*10, u = n%10;
      if (l===1) return { t:'conta', pic:D.dourado(n), p:`${n} = ${d} + ?`, s:`${n} é igual a ${d} mais quanto?`, eq:`${n} = ${d} + {?}`, ans:u, ok:`${n} = ${d} + ${u}.`, dica:'O último algarismo mostra as unidades.' };
      if (l===2){ const k = pick(['c','d']); return { t:'conta', p:'Complete a decomposição', s:`${n} é igual a quanto?`, eq: k==='c' ? `${n} = {?} + ${d} + ${u}` : `${n} = ${c} + {?} + ${u}`, ans: k==='c'?c:d, ok:`${n} = ${c} + ${d} + ${u}.`, dica:k==='c'?'O primeiro algarismo vale centenas: ponha dois zeros depois dele.':'O algarismo do meio vale dezenas: ponha um zero depois dele.', ajuda:D.ordens(n,3) }; }
      if (l===3) return { t:'conta', p:'Junte as partes', s:`Quanto é ${c} mais ${d} mais ${u}?`, eq:`${c} + ${d} + ${u} = {?}`, ans:n, ok:`${n}.`, dica:'Escreva as centenas, depois as dezenas, depois as unidades.' };
      const mix = shuffle([c, d, u].filter(x=>x>0));
      return { t:'conta', p:'Junte as partes (fora de ordem)', s:`Quanto é ${mix.join(' mais ')}?`, eq:`${mix.join(' + ')} = {?}`, ans:n, ok:`${n}.`, dica:'Ache primeiro as centenas, depois as dezenas e as unidades.' };
    } });
  const din2 = U({ ano, id:'din2', title:'Dinheiro de 1, 10 e 100', bncc:'EF02MA04, EF02MA20', color:'#2e7d32',
    intro:[
      { p:'Notas de 100 e de 10', s:'Uma cédula de 100 reais vale o mesmo que dez cédulas de 10. É como a placa e as barrinhas.', html:`${D.dinheiro([100])}<div class="eqbig">=</div>${D.dinheiro(Array(10).fill(10))}` },
      { p:'Contando dinheiro', s:'Duas de cem, três de dez e duas moedas de um real: duzentos e trinta e dois reais.', html:`${D.dinheiro([100,100,10,10,10,1,1])}<div class="eqbig">232 reais</div>` }
    ],
    gen(l){
      const c = l===1?0:rnd(1,3), d = rnd(1, l===1?6:5), u = rnd(0, l<=2?4:6);
      const vals = [...Array(c).fill(100), ...Array(d).fill(10), ...Array(u).fill(1)], tot = 100*c+10*d+u;
      if (l===4){ const preco = 10*rnd(2,9)+rnd(0,9), pago = 100;
        return { t:'conta', pic:D.dinheiro([100]), p:`Comprei um brinquedo de ${preco} reais com uma cédula de 100. Qual o troco?`, s:`Um brinquedo custa ${preco} reais. Paguei com 100 reais. Quanto recebo de troco?`, eq:`100 − ${preco} = {?}`, ans:100-preco, ok:`O troco é ${100-preco} reais.`, dica:`Conte de ${preco} até 100.` }; }
      return { t:'conta', pic:D.dinheiro(vals), p:'Quantos reais tem aqui?', s:'Quantos reais tem aqui, ao todo?', eq:'{?} reais', ans:tot, ok:`${tot} reais.`, dica:'Conte as cédulas de 100, depois as de 10, depois as moedas de 1.', ajuda:'100 = centena · 10 = dezena · 1 = unidade' };
    } });
  MOD(ano, 'Módulo 2 · Montar e desmontar números', [decomp, din2]);

  /* 3 · Cálculo mental */
  const dobro = U({ ano, id:'dob2', title:'Dobros e amigos do 10', bncc:'EF02MA05', color:'#7c4dff',
    intro:[
      { p:'Dobro', s:'Dobro é a mesma quantidade duas vezes. O dobro de quatro é quatro mais quatro: oito.', html:`<div class="objrow">${D.bolinhas(4,'#7c4dff')}${D.bolinhas(4,'#7c4dff')}</div><div class="eqbig">4 + 4 = 8</div>` },
      { p:'Amigos do 10', s:'Para somar 7 mais 5, pegue 3 do cinco para completar dez: dez mais dois, doze.', html:`<div class="eqbig">7 + 5 = 7 + 3 + 2 = 12</div>` }
    ],
    gen(l){
      if (l===1){ const a = rnd(1,10); return { t:'conta', pic:`<div class="objrow">${D.bolinhas(a,'#7c4dff')}${D.bolinhas(a,'#7c4dff')}</div>`, p:`Dobro de ${a}`, s:`Quanto é o dobro de ${a}?`, eq:`${a} + ${a} = {?}`, ans:2*a, ok:`${a} + ${a} = ${2*a}.`, dica:'Dobro é somar o número com ele mesmo.' }; }
      if (l===2){ const a = rnd(1,9); return { t:'conta', p:'Quanto falta para 10?', s:`${a} mais quanto dá 10?`, eq:`${a} + {?} = 10`, ans:10-a, ok:`${a} + ${10-a} = 10.`, dica:'Pense nos amigos do 10.' }; }
      if (l===3){ const a = rnd(6,9), b = rnd(10-a+1, 9); return { t:'conta', p:'Some passando pelo 10', s:`Quanto é ${a} mais ${b}?`, eq:`${a} + ${b} = {?}`, ans:a+b, ok:`${a} + ${10-a} = 10, e mais ${b-(10-a)} = ${a+b}.`, dica:`Complete o 10 primeiro: ${a} + ${10-a} = 10.`, ajuda:`${a} + ${10-a} + ${b-(10-a)}` }; }
      const a = rnd(6,15), dob = Math.random()<.5;
      return dob ? { t:'conta', p:`Dobro de ${a}`, s:`Quanto é o dobro de ${a}?`, eq:`${a} + ${a} = {?}`, ans:2*a, ok:`${2*a}.`, dica:'Separe dezenas e unidades e dobre cada uma.' }
                 : { t:'conta', p:`Quase dobro`, s:`Quanto é ${a} mais ${a+1}?`, eq:`${a} + ${a+1} = {?}`, ans:2*a+1, ok:`O dobro de ${a} é ${2*a}, mais 1 = ${2*a+1}.`, dica:`Use o dobro de ${a} e some 1.` };
    } });
  const dez2 = U({ ano, id:'mais10', title:'Somar e tirar 10', bncc:'EF02MA05', color:'#1e88e5',
    intro:[
      { p:'Mais 10', s:'Somar dez muda só as dezenas. 34 mais 10 é 44: o três vira quatro.', html:`<div class="eqbig">34 + 10 = 44</div>${D.dourado(34)}<div class="eqbig">+ ${D.dourado(10)}</div>` },
      { p:'Menos 10', s:'Tirar dez também muda só as dezenas. 57 menos 10 é 47.', html:`<div class="eqbig">57 − 10 = 47</div>` }
    ],
    gen(l){
      const a = rnd(l===1?11:20, l<=2?89:189), op = l===1 ? '+' : pick(['+','−']), k = l<=2 ? 10 : pick([10,20,30]);
      const b = op==='+' ? a+k : a-k;
      if (op==='−' && a<k) return { t:'conta', p:'Mais 10', s:`Quanto é ${a} mais 10?`, eq:`${a} + 10 = {?}`, ans:a+10, ok:`${a+10}.`, dica:'Só as dezenas mudam.' };
      if (l===4){ return { t:'conta', p:'Que número falta?', s:`${a} ${op==='+'?'mais':'menos'} quanto dá ${b}?`, eq:`${a} ${op} {?} = ${b}`, ans:k, ok:`${a} ${op} ${k} = ${b}.`, dica:'Compare as dezenas dos dois números.' }; }
      return { t:'conta', pic:l===1?D.dourado(a):'', p:`${op==='+'?'Mais':'Menos'} ${k}`, s:`Quanto é ${a} ${op==='+'?'mais':'menos'} ${k}?`, eq:`${a} ${op} ${k} = {?}`, ans:b, ok:`${a} ${op} ${k} = ${b}.`, dica:'Só o algarismo das dezenas muda. As unidades ficam iguais.' };
    } });
  MOD(ano, 'Módulo 3 · Cálculo mental', [dobro, dez2]);

  /* 4 · Problemas de mais e menos */
  const PROB = [
    (a,b,n,c)=>({ txt:`${n} tinha ${a} ${c} e ganhou mais ${b}. Com quantas ficou?`, op:'+', r:a+b }),
    (a,b,n,c)=>({ txt:`${n} tinha ${a+b} ${c} e deu ${b} para um amigo. Com quantas ficou?`, op:'-', r:a, x:a+b }),
    (a,b,n,c)=>({ txt:`Na caixa há ${a} ${c} azuis e ${b} vermelhos. Quantos são ao todo?`, op:'+', r:a+b }),
    (a,b,n,c)=>({ txt:`${n} quer juntar ${a+b} ${c}. Já tem ${a}. Quantas faltam?`, op:'-', r:b, x:a+b, y:a })
  ];
  const prob = U({ ano, id:'prob2', title:'Problemas de mais e menos', bncc:'EF02MA06', color:'#c62828',
    intro:[
      { p:'Ler e pensar', s:'Bia tinha 12 figurinhas e ganhou 5. Ganhar é juntar: doze mais cinco, dezessete.', html:`<div class="eqbig">12 + 5 = 17</div>` },
      { p:'Dar, perder, gastar', s:'Léo tinha 15 adesivos e deu 6. Dar é tirar: quinze menos seis, nove.', html:`<div class="eqbig">15 − 6 = 9</div>` }
    ],
    gen(l){
      const a = rnd(l===1?3:10, l===1?9:l===2?40:70), b = rnd(2, l===1?9:l===2?20:29), n = pick(NOMES), [c] = pick(COISAS);
      const P = pick(l===1 ? PROB.slice(0,2) : PROB)(a, b, n, c);
      const x = P.x ?? a, y = P.y ?? b;
      if (l===4){ const certa = `${x} ${P.op==='+'?'+':'−'} ${y}`, errada = `${x} ${P.op==='+'?'−':'+'} ${y}`;
        return { t:'opc', p:P.txt, s:P.txt + ' Qual conta resolve?', opts: shuffle([O(certa,certa), O(errada,errada)]), ans:certa, cls:'txt', ok:`${certa} = ${P.r}.`, dica:P.op==='+'?'Ganhar ou juntar é somar.':'Dar, perder ou quanto falta: é subtrair.' }; }
      return { t:'conta', p:P.txt, s:P.txt, eq:`${x} ${P.op==='+'?'+':'−'} ${y} = {?}`, ans:P.r, ok:`${x} ${P.op==='+'?'+':'−'} ${y} = ${P.r}.`, dica:P.op==='+'?'Ganhar ou juntar é somar.':'Dar, perder ou quanto falta: é subtrair.' };
    } });
  const qual = U({ ano, id:'qual2', title:'Qual conta resolve?', bncc:'EF02MA06', color:'#5d4037',
    intro:[
      { p:'Mais ou menos?', s:'Antes de fazer a conta, pense: a quantidade aumenta ou diminui? Se aumenta, é mais. Se diminui, é menos.', html:`<div class="eqbig">aumenta → + · diminui → −</div>` }
    ],
    gen(l){
      const a = rnd(10, 50), b = rnd(2, 9), n = pick(NOMES), [c] = pick(COISAS);
      const P = pick(PROB)(a, b, n, c), x = P.x ?? a, y = P.y ?? b;
      const certa = `${x} ${P.op==='+'?'+':'−'} ${y}`, errada = `${x} ${P.op==='+'?'−':'+'} ${y}`;
      if (l>=3) return { t:'conta', p:P.txt, s:P.txt, eq:`${certa} = {?}`.replace(String(x), l===4?String(x):String(x)), ans:P.r, ok:`${certa} = ${P.r}.`, dica:P.op==='+'?'A quantidade aumenta: some.':'A quantidade diminui ou falta: subtraia.' };
      return { t:'opc', p:P.txt, s:P.txt + ' A quantidade aumenta ou diminui? Qual conta resolve?', opts: shuffle([O(certa,certa), O(errada,errada)]), ans:certa, cls:'txt', ok:`${certa} = ${P.r}.`, dica:P.op==='+'?'A quantidade aumenta: é mais.':'A quantidade diminui (ou é o que falta): é menos.' };
    } });
  MOD(ano, 'Módulo 4 · Problemas de mais e menos', [prob, qual]);

  /* 5 · Grupos iguais, dobro e metade */
  const grup = U({ ano, id:'grup2', title:'Grupos iguais', bncc:'EF02MA07', color:'#6a1b9a',
    intro:[
      { p:'Três pratos com 4', s:'Três pratos com quatro bolinhas cada: quatro, oito, doze. Três vezes quatro é doze.', html:`${D.grupos(3,4)}<div class="eqbig">4 + 4 + 4 = 3 × 4 = 12</div>` },
      { p:'Fileiras iguais', s:'Duas fileiras de cinco: dois vezes cinco, dez.', html:`${D.arranjo(2,5)}<div class="eqbig">2 × 5 = 10</div>` }
    ],
    gen(l){
      const k = rnd(2, l===1?3:5), n = pick(l===1?[2,3,4,5]:[2,3,4,5,10]);
      const pic = l===3 ? D.arranjo(k, n) : D.grupos(k, n);
      if (l===1) return { t:'conta', pic, p:`${k} grupos de ${n}. Quantas ao todo?`, s:`São ${k} grupos com ${n} bolinhas cada. Quantas bolinhas ao todo?`, eq:`${Array(k).fill(n).join(' + ')} = {?}`, ans:k*n, ok:`${k} × ${n} = ${k*n}.`, dica:`Conte de ${n} em ${n}.` };
      if (l===4) return { t:'conta', p:`${k} vezes ${n}`, s:`Quanto é ${k} vezes ${n}?`, eq:`${k} × ${n} = {?}`, ans:k*n, ok:`${k*n}.`, dica:`${Array(k).fill(n).join(' + ')}.` };
      return { t:'conta', pic, p:'Quantas bolinhas ao todo?', s:`Quantas bolinhas ao todo? São ${k} ${l===3?'fileiras':'grupos'} de ${n}.`, eq:`${k} × ${n} = {?}`, ans:k*n, ok:`${k} × ${n} = ${k*n}.`, dica:`Conte de ${n} em ${n}, ${k} vezes.` };
    } });
  const metade = U({ ano, id:'met2', title:'Dobro, triplo, metade e terça parte', bncc:'EF02MA08', color:'#00838f',
    intro:[
      { p:'Metade', s:'Metade é dividir em duas partes iguais. A metade de oito é quatro.', html:`${D.grupos(2,4)}<div class="eqbig">8 ÷ 2 = 4</div>` },
      { p:'Triplo e terça parte', s:'Triplo é três vezes. O triplo de três é nove. A terça parte de nove é três: dividir em três partes iguais.', html:`${D.grupos(3,3)}<div class="eqbig">3 × 3 = 9 · 9 ÷ 3 = 3</div>` }
    ],
    gen(l){
      const tipos = l===1 ? ['metade'] : l===2 ? ['metade','dobro'] : ['metade','dobro','triplo','terça'];
      const tp = pick(tipos), a = rnd(1, l<=2?8:10);
      const C = { metade:[2*a,'metade',a,`${2*a} ÷ 2`,D.grupos(2,a)], dobro:[a,'dobro',2*a,`2 × ${a}`,D.grupos(2,a)], triplo:[a,'triplo',3*a,`3 × ${a}`,D.grupos(3,a)], 'terça':[3*a,'terça parte',a,`${3*a} ÷ 3`,D.grupos(3,a)] }[tp];
      return { t:'conta', pic:l<=2||l===3&&tp!=='metade' ? C[4] : '', p:`${C[1][0].toUpperCase()+C[1].slice(1)} de ${C[0]}`, s:`Quanto é ${tp==='terça'?'a':'o'} ${C[1]} de ${C[0]}?`.replace('o metade','a metade'), eq:`${C[3]} = {?}`, ans:C[2], ok:`${C[3]} = ${C[2]}.`, dica: tp==='metade'?'Divida em 2 partes iguais.':tp==='terça'?'Divida em 3 partes iguais.':tp==='dobro'?'Dobro é 2 vezes.':'Triplo é 3 vezes.' };
    } });
  MOD(ano, 'Módulo 5 · Grupos iguais, dobro e metade', [grup, metade]);

  /* 6 · Sequências e padrões */
  const pular = U({ ano, id:'pul2', title:'Pular de 2, de 5 e de 10', bncc:'EF02MA09, EF02MA10', color:'#ad1457',
    intro:[
      { p:'De 2 em 2', s:'Pulando de dois em dois: dois, quatro, seis, oito, dez.', html:`<div class="eqbig">2 · 4 · 6 · 8 · 10</div>` },
      { p:'De 5 e de 10', s:'De cinco em cinco: cinco, dez, quinze, vinte. De dez em dez: dez, vinte, trinta.', html:`<div class="eqbig">5 · 10 · 15 · 20</div><div class="eqbig">10 · 20 · 30 · 40</div>` }
    ],
    gen(l){
      const p = l===1 ? 2 : l===2 ? pick([2,5,10]) : pick([2,3,5,10]), cres = l<4 || Math.random()<.6;
      const a = cres ? p*rnd(0,8)+(p===2&&Math.random()<.3?1:0) : p*rnd(6,15), seq = [0,1,2,3].map(i=>cres?a+i*p:a-i*p);
      const nx = cres ? a+4*p : a-4*p;
      if (l===4 && Math.random()<.5){ const i = rnd(1,2), ans = seq[i]; const mostra = seq.map((v,k)=>k===i?'{?}':v).join(' · ') + ' · ' + nx;
        return { t:'conta', p:'Que número falta?', s:'Que número falta na sequência?', eq:mostra, ans, ok:`Vai de ${p} em ${p}.`, dica:`Veja quanto muda de um número para o outro.` }; }
      return { t:'conta', p:'Que número vem depois?', s:`${seq.join(', ')}. Que número vem depois?`, eq:`${seq.join(' · ')} · {?}`, ans:nx, ok:`${cres?'+':'−'}${p}: ${nx}.`, dica:`A sequência ${cres?'aumenta':'diminui'} de ${p} em ${p}.`, ajuda:l===1?'Pule de 2 em 2.':'' };
    } });
  const regra = U({ ano, id:'reg2', title:'Qual é a regra?', bncc:'EF02MA11', color:'#4527a0',
    intro:[
      { p:'Descobrir a regra', s:'Em 3, 6, 9, 12, cada número é três a mais que o anterior. A regra é mais três.', html:`<div class="eqbig">3 →+3→ 6 →+3→ 9 →+3→ 12</div>` }
    ],
    gen(l){
      const p = pick(l<=2?[1,2,5,10]:[2,3,4,5,10]), cres = l<3 || Math.random()<.7, a = cres ? rnd(0,20) : rnd(40,80);
      const seq = [0,1,2,3,4].map(i=>cres?a+i*p:a-i*p), ans = (cres?'+':'−')+p;
      const ops = shuffle([...new Set([ans, (cres?'+':'−')+(p+1), (cres?'−':'+')+p, (cres?'+':'−')+(p===2?5:2)])]).slice(0,3);
      if (!ops.includes(ans)) ops[0] = ans;
      return { t:'opc', pic:`<div class="eqbig">${seq.join(' · ')}</div>`, p:'Qual é a regra?', s:`${seq.join(', ')}. Qual é a regra dessa sequência?`, opts: shuffle(ops).map(x=>O(x, x)), ans, cls:'mini', ok:`A regra é ${ans}.`, dica:'Faça a conta entre dois números vizinhos.' };
    } });
  MOD(ano, 'Módulo 6 · Sequências e padrões', [pular, regra]);

  /* 7 · Caminhos e plantas */
  const robo = `<g stroke="#163040" stroke-width="4"><rect x="24" y="34" width="72" height="62" rx="14" fill="#90caf9"/><rect x="40" y="10" width="40" height="26" rx="6" fill="#bbdefb"/><circle cx="48" cy="60" r="8" fill="#fff"/><circle cx="72" cy="60" r="8" fill="#fff"/><rect x="44" y="78" width="32" height="8" rx="3" fill="#163040"/></g>`;
  const bandeira = '<g stroke="#163040" stroke-width="5"><path d="M34 110V12"/><path d="M36 14h56l-14 20 14 20H36z" fill="#66bb6a"/></g>';
  const SETA = { d:'➡', e:'⬅', c:'⬆', b:'⬇' }, MV = { d:[1,0], e:[-1,0], c:[0,-1], b:[0,1] };
  const progRobo = U({ ano, id:'rob2', title:'Programar o robô', bncc:'EF02MA12', color:'#0277bd',
    intro:[
      { p:'O robô segue setas', s:'O robô obedece setas: cada seta é um quadradinho. Para chegar na bandeira: direita, direita, cima.', html:`${D.malha(5,3,[[1,2,'#fff59d'],[2,2,'#fff59d'],[2,1,'#fff59d']],{itens:[{c:0,r:2,svg:robo},{c:2,r:1,svg:bandeira}]})}<div class="eqbig">➡ ➡ ⬆</div>` }
    ],
    gen(l){
      const C = 7, R = 5; let cur = [rnd(0,2), rnd(2,4)]; const ini = cur.slice(), passos = [];
      const segs = l===1 ? 2 : l===2 ? 2 : 3;
      let lastH = null;
      for (let k=0;k<segs;k++){
        const dirs = lastH===null ? ['d','c','b'] : lastH ? ['c','b'] : ['d','e'];
        let ok = false, t = 0;
        while (!ok && t++<40){ const d = pick(dirs), n = rnd(1, 3), nx = [cur[0]+MV[d][0]*n, cur[1]+MV[d][1]*n];
          if (nx[0]>=0 && nx[0]<C && nx[1]>=0 && nx[1]<R && !(nx[0]===ini[0]&&nx[1]===ini[1])){ for (let i=0;i<n;i++) passos.push(d); cur = nx; lastH = MV[d][0]!==0; ok = true; } }
      }
      const pic = D.malha(C, R, [], { itens:[{c:ini[0], r:ini[1], svg:robo}, {c:cur[0], r:cur[1], svg:bandeira}] });
      const seq = passos.map(d=>SETA[d]).join(' ');
      if (l===4){ const nd = passos.filter(d=>d==='d').length, ne = passos.filter(d=>d==='e').length;
        const tot = passos.length; return { t:'conta', pic, p:'Quantas setas tem o caminho mais curto?', s:'Quantos passos, no mínimo, o robô dá até a bandeira?', eq:'{?} passos', ans:Math.abs(cur[0]-ini[0])+Math.abs(cur[1]-ini[1]), ok:`São ${Math.abs(cur[0]-ini[0])} para o lado e ${Math.abs(cur[1]-ini[1])} para cima ou para baixo.`, dica:'Conte os quadradinhos na horizontal e depois na vertical.' }; }
      const inv = { d:'e', e:'d', c:'b', b:'c' };
      const alts = [passos.map(d=>SETA[MV[d][0]?d:inv[d]]).join(' '), passos.map(d=>SETA[MV[d][0]?inv[d]:d]).join(' '), passos.slice(0,-1).map(d=>SETA[d]).join(' '), passos.concat(passos[passos.length-1]).map(d=>SETA[d]).join(' ')];
      const opts = [seq]; for (const a of shuffle(alts)) if (a && !opts.includes(a) && opts.length<3) opts.push(a);
      return { t:'opc', pic, p:'Qual programa leva o robô à bandeira?', s:'Qual sequência de setas leva o robô até a bandeira?', opts: shuffle(opts).map(x=>O(x,x)), ans:seq, cls:'txt', ok:seq, dica:'Siga as setas com o dedo, quadradinho por quadradinho.' };
    } });
  const VISTA = { lata:'circulo', dado:'quadrado', caixa:'retangulo', bola:'circulo', chapeu:'circulo' };
  const vista = U({ ano, id:'vis2', title:'Vista de cima', bncc:'EF02MA13', color:'#558b2f',
    intro:[
      { p:'Olhando de cima', s:'Se olhamos uma lata bem de cima, vemos um círculo. Um dado visto de cima parece um quadrado.', html:`<div class="objrow">${D.objeto('lata')}<span class="eqbig">→</span>${D.plana('circulo','#b2dfdb',110)}</div><div class="objrow">${D.objeto('dado')}<span class="eqbig">→</span>${D.plana('quadrado','#fff',110)}</div>` }
    ],
    gen(l){
      if (l>=3){   // planta da sala: localizar na malha
        const C = 5, R = 4, coisas = [['mesa','🟫'],['porta','🚪'],['lousa','⬛'],['planta','🪴'],['armário','🗄️']];
        const itens = umDe(coisas, 3).map(([n,e])=>({n,e,c:rnd(0,C-1),r:rnd(0,R-1)}));
        const alvo = pick(itens);
        const svgE = e => `<text x="60" y="88" font-size="80" text-anchor="middle">${e}</text>`;
        const cels = itens.map(i=>({c:i.c, r:i.r, svg:svgE(i.e)}));
        const col = 'ABCDE'[alvo.c], lin = R-alvo.r, ans = `${col}${lin}`;
        const ops = new Set([ans]); while (ops.size<3) ops.add('ABCDE'[rnd(0,4)] + rnd(1,R));
        return { t:'opc', pic:D.malha(C, R, [], { rotulos:true, itens:cels }), p:`Onde está ${alvo.e}?`, s:`Na planta da sala, em que quadradinho está ${alvo.n==='mesa'||alvo.n==='porta'||alvo.n==='lousa'||alvo.n==='planta'?'a':'o'} ${alvo.n}? Diga a letra e o número.`, opts: shuffle([...ops]).map(x=>O(x,x)), ans, cls:'mini', ok:`Está em ${ans}: coluna ${col}, linha ${lin}.`, dica:'Primeiro a letra embaixo, depois o número do lado.' };
      }
      const o = pick(Object.keys(VISTA)), f = VISTA[o];
      return { t:'opc', pic:D.objeto(o,150), p:`Como fica ${o==='chapeu'||o==='dado'?'o':'a'} ${D.OBJNOME[o]} vista de cima?`, s:`Como fica ${o==='chapeu'||o==='dado'?'o':'a'} ${D.OBJNOME[o]} vista bem de cima?`, opts: shuffle(umDe(['circulo','quadrado','retangulo','triangulo'].filter(x=>x!==f), l===1?2:3).concat(f)).map(x=>O(x, D.plana(x,'#eceff1',90), D.PLNOME[x])), ans:f, ok:`De cima, parece um ${D.PLNOME[f]}.`, dica:'Imagine que você é um passarinho olhando de cima.' };
    } });
  MOD(ano, 'Módulo 7 · Caminhos e plantas', [progRobo, vista]);

  /* 8 · Formas */
  const sol2 = U({ ano, id:'sol2', title:'Nome dos sólidos', bncc:'EF02MA14', color:'#d81b60',
    intro:[
      { p:'Seis sólidos', s:'Cubo, bloco retangular, esfera, cilindro, cone e pirâmide.', html:`<div class="objrow">${Object.keys(D.SONOME).map(x=>`<div style="text-align:center;font-weight:900">${D.solido(x,100)}<br>${D.SONOME[x]}</div>`).join('')}</div>` },
      { p:'Faces planas ou arredondadas', s:'O cubo só tem faces planas. A esfera é toda arredondada. O cilindro tem as duas coisas.', html:`<div class="objrow">${D.solido('cubo')}${D.solido('esfera')}${D.solido('cilindro')}</div>` }
    ],
    gen(l){
      const todos = Object.keys(D.SONOME), s = pick(todos);
      if (l===4){ const faces = { cubo:6, paralelepipedo:6, piramide:5 }; const k = pick(Object.keys(faces));
        return { t:'conta', pic:D.solido(k,160), p:`Quantas faces tem ${k==='piramide'?'a pirâmide (base quadrada)':'o '+D.SONOME[k]}?`, s:`Quantas faces tem ${k==='piramide'?'a pirâmide de base quadrada':'o '+D.SONOME[k]}?`, eq:'{?} faces', ans:faces[k], ok:k==='piramide'?'1 base quadrada e 4 triângulos: 5 faces.':'6 faces, como um dado.', dica:k==='piramide'?'Conte a base e os triângulos dos lados.':'Pense num dado: ele tem 6 faces.' }; }
      if (l===3){ const ar = pick(['esfera','cilindro','cone']), pl = umDe(['cubo','paralelepipedo','piramide'],2);
        return { t:'opc', p:'Qual tem parte <em>arredondada</em>?', s:'Qual destes sólidos tem uma parte arredondada?', opts: shuffle([ar,...pl]).map(x=>O(x, D.solido(x,100), D.SONOME[x])), ans:ar, ok:`${D.SONOME[ar]} tem parte arredondada e rola.`, dica:'Procure o que pode rolar.' }; }
      if (l===2) return { t:'opc', pic:D.solido(s,150), p:'Qual é o nome?', s:'Qual é o nome deste sólido?', opts: shuffle(umDe(todos.filter(x=>x!==s),2).concat(s)).map(x=>O(x, D.SONOME[x])), ans:s, cls:'txt', ok:D.SONOME[s], dica:`É ${D.SONOME[s]}.` };
      return { t:'opc', p:`Qual é ${['esfera','piramide'].includes(s)?'a':'o'} <em>${D.SONOME[s]}</em>?`, s:`Toque ${['esfera','piramide'].includes(s)?'na':'no'} ${D.SONOME[s]}.`, opts: shuffle(umDe(todos.filter(x=>x!==s),2).concat(s)).map(x=>O(x, D.solido(x,100), D.SONOME[x])), ans:s, ok:D.SONOME[s], dica:'Olhe as faces: planas ou arredondadas?' };
    } });
  const pla2 = U({ ano, id:'pla2', title:'Lados e cantos', bncc:'EF02MA15', color:'#3949ab',
    intro:[
      { p:'Lados e vértices', s:'O triângulo tem três lados e três cantos. Os cantos se chamam vértices.', html:D.plana('triangulo','#ffca28',160) },
      { p:'Quadrado e retângulo', s:'Quadrado e retângulo têm quatro lados. No quadrado os quatro são iguais.', html:`<div class="objrow">${D.plana('quadrado','#81d4fa',120)}${D.plana('retangulo','#a5d6a7',160)}</div>` }
    ],
    gen(l){
      const fs = l<=2 ? ['triangulo','quadrado','retangulo'] : ['triangulo','quadrado','retangulo','pentagono','hexagono','losango','trapezio'];
      const f = pick(fs), n = D.LADOS[f];
      if (l===4){ const ops = umDe(fs.filter(x=>D.LADOS[x]!==n),2).concat(f);
        return { t:'opc', p:`Qual figura tem <em>${n} lados</em>?`, s:`Qual figura tem ${n} lados?`, opts: shuffle(ops).map(x=>O(x, D.plana(x,'#ce93d8',90), D.PLNOME[x])), ans:f, ok:`${D.PLNOME[f]}: ${n} lados.`, dica:'Conte os lados de cada figura.' }; }
      const q = l===1 ? 'lados' : pick(['lados','vértices']);
      return { t:'conta', pic:D.plana(f, pick(['#81d4fa','#ffcc80','#a5d6a7','#f48fb1']), 170), p:`Quantos ${q}?`, s:`Quantos ${q} tem esta figura?`, eq:`{?} ${q}`, ans:n, ok:`${D.PLNOME[f]}: ${n} lados e ${n} vértices.`, dica:'Conte devagar, passando o dedo em cada um.' };
    } });
  MOD(ano, 'Módulo 8 · Formas', [sol2, pla2]);

  /* 9 · Medidas, tempo e dinheiro */
  const cm2 = U({ ano, id:'cm2', title:'Metro, centímetro, litro e quilo', bncc:'EF02MA16, EF02MA17', color:'#00838f',
    intro:[
      { p:'Régua em centímetros', s:'A régua mede em centímetros. Comece no zero e veja onde termina: este lápis mede oito centímetros.', html:D.regua(8,15) },
      { p:'Cada coisa com sua medida', s:'Comprimento em metros ou centímetros. Líquidos em litros. Peso em quilos.', html:`<div class="eqbig">📏 cm · m &nbsp; 🥛 litro &nbsp; ⚖️ kg</div>` }
    ],
    gen(l){
      if (l<=2){ const n = rnd(2, l===1?10:15); return { t:'conta', pic:D.regua(n, 15, pick(['#ff7043','#42a5f5','#66bb6a'])), p:'Quantos centímetros?', s:'Quantos centímetros mede o lápis?', eq:'{?} cm', ans:n, ok:`${n} centímetros.`, dica:'Comece no zero. Leia o número na ponta do lápis.' }; }
      const IT = [['a altura da porta','m','metros'],['o comprimento de uma borracha','cm','centímetros'],['o leite da caixinha','L','litros'],['o peso de um saco de arroz','kg','quilos'],['o comprimento da sala','m','metros'],['a água da garrafa','L','litros'],['o peso de uma melancia','kg','quilos'],['o tamanho de um lápis','cm','centímetros']];
      const [o, u, un] = pick(IT);
      if (l===3) return { t:'opc', p:`Para medir ${o}, uso...`, s:`Qual unidade é melhor para medir ${o}?`, opts: shuffle(['cm','m','L','kg']).map(x=>O(x, x)), ans:u, cls:'mini', ok:`Usamos ${un}.`, dica:'Comprimento: cm ou m. Líquido: litro. Peso: quilo.' };
      const a = rnd(1, 5);
      return { t:'conta', p:`Um metro tem 100 centímetros. Quantos centímetros tem ${a} metros?`, s:`Um metro tem 100 centímetros. Quantos centímetros têm ${a} metros?`, eq:`${a} m = {?} cm`, ans:a*100, ok:`${a} × 100 = ${a*100} cm.`, dica:'Cada metro vale 100 centímetros.' };
    } });
  const rel2 = U({ ano, id:'rel2', title:'Relógio e calendário', bncc:'EF02MA18, EF02MA19', color:'#6d4c41',
    intro:[
      { p:'Ponteiro pequeno e grande', s:'No relógio, o ponteiro pequeno, vermelho, mostra a hora. O grande, azul, mostra os minutos. Quando o grande está no doze, é hora exata: três horas.', html:`${D.relogio(3,0)}${D.digital(3,0)}` },
      { p:'E meia', s:'Quando o ponteiro grande está no seis, passou meia hora: três e meia.', html:`${D.relogio(3,30)}${D.digital(3,30)}` }
    ],
    gen(l){
      if (l===4){ const mes = rnd(0,11), d = rnd(1,20), k = rnd(2,7);
        return { t:'conta', pic:D.calendario(mes, 2027, [d]), p:`Hoje é dia ${d}. Que dia será daqui a ${k} dias?`, s:`Hoje é dia ${d}. Que dia será daqui a ${k} dias?`, eq:`${d} + ${k} = {?}`, ans:d+k, ok:`Dia ${d+k}.`, dica:'Conte os dias no calendário a partir do marcado.' }; }
      const h = rnd(1,12), m = l===1 ? 0 : pick([0,30]), fala = `${h} ${h===1?'hora':'horas'}${m?' e meia':''}`;
      const op = (hh, mm) => `${hh}:${mm?'30':'00'}`;
      const ans = op(h, m), ops = new Set([ans]);
      ops.add(op(h===12?1:h+1, m)); ops.add(op(h, m?0:30)); if (ops.size<3) ops.add(op(((h+5)%12)+1, m)); if (ops.size<4 && l>=3) ops.add(op(((h+2)%12)+1, m?0:30));
      return { t:'opc', pic:D.relogio(h, m), p:'Que horas são?', s:'Que horas o relógio está marcando?', opts: shuffle([...ops]).map(x=>O(x, x)), ans, cls:'mini', ok:`São ${fala}.`, dica:'O ponteiro pequeno mostra a hora. Se o grande está no 6, é e meia.' };
    } });
  const loja2 = U({ ano, id:'loj2', title:'Lojinha com troco', bncc:'EF02MA20', color:'#2e7d32',
    intro:[
      { p:'Comprar e pagar', s:'O caderno custa 7 reais. Pago com uma cédula de 10. O troco é 10 menos 7: três reais.', html:`<div class="eqbig">📒 7 reais</div>${D.dinheiro([10])}<div class="eqbig">10 − 7 = 3</div>` }
    ],
    gen(l){
      const IT = [['📒','caderno'],['🧃','suco'],['🍫','chocolate'],['🧸','ursinho'],['⚽','bola'],['📚','livro']];
      const [e, nm] = pick(IT);
      if (l===1){ const a = rnd(2,9), b = rnd(1,9); return { t:'conta', pic:`<div class="eqbig">${e} ${a} reais + 🍬 ${b} reais</div>`, p:'Quanto vou gastar?', s:`O ${nm} custa ${a} reais e a bala custa ${b}. Quanto gasto ao todo?`, eq:`${a} + ${b} = {?}`, ans:a+b, ok:`${a+b} reais.`, dica:'Some os dois preços.' }; }
      const nota = l===2 ? 10 : l===3 ? pick([20,50]) : 100, preco = rnd(Math.ceil(nota*0.3), nota-1);
      return { t:'conta', pic:`<div class="eqbig">${e} ${preco} reais</div>${D.dinheiro([nota])}`, p:`Paguei com ${nota} reais. Qual o troco?`, s:`O ${nm} custa ${preco} reais. Paguei com ${nota} reais. Qual é o troco?`, eq:`${nota} − ${preco} = {?}`, ans:nota-preco, ok:`O troco é ${nota-preco} reais.`, dica:`Conte do ${preco} até o ${nota}.` };
    } });
  MOD(ano, 'Módulo 9 · Medidas, tempo e dinheiro', [cm2, rel2, loja2]);

  /* 10 · Chance e gráficos */
  const COR = { '#ef5350':'vermelha', '#42a5f5':'azul', '#66bb6a':'verde', '#ffca28':'amarela' };
  const prov2 = U({ ano, id:'prov2', title:'Provável ou impossível', bncc:'EF02MA21', color:'#8e24aa',
    intro:[
      { p:'Muito provável, pouco provável', s:'Com nove azuis e uma vermelha, sair azul é muito provável. Sair vermelha é pouco provável. Sair verde é impossível.', html:D.saco([...Array(9).fill('#42a5f5'),'#ef5350']) }
    ],
    gen(l){
      const cs = Object.keys(COR), [a, b, c] = umDe(cs, 3), na = rnd(6,9), nb = rnd(1,2), bolas = shuffle([...Array(na).fill(a), ...Array(nb).fill(b)]);
      const opcs = [['muito','Muito provável',a],['pouco','Pouco provável',b],['imp','Impossível',c]];
      const [v, nome, cor] = l===1 ? pick([opcs[0],opcs[2]]) : pick(opcs);
      if (l===4){ return { t:'conta', pic:D.saco(bolas), p:`Quantas bolinhas ${COR[a]}s a mais que ${COR[b]}s?`, s:`Quantas bolinhas ${COR[a]}s há a mais que ${COR[b]}s?`, eq:`${na} − ${nb} = {?}`, ans:na-nb, ok:`${na} − ${nb} = ${na-nb}.`, dica:'Conte cada cor e subtraia.' }; }
      return { t:'opc', pic:D.saco(bolas), p:`Sair <em>${COR[cor]}</em> é...`, s:`Tirando sem olhar, sair uma bolinha ${COR[cor]} é muito provável, pouco provável ou impossível?`, opts:(l===1?[opcs[0],opcs[2]]:opcs).map(o=>O(o[0], o[1])), ans:v, cls:'txt', ok:`${nome}.`, dica:'Muitas bolinhas dessa cor: muito provável. Poucas: pouco provável. Nenhuma: impossível.' };
    } });
  const graf2 = U({ ano, id:'gra2', title:'Tabelas e gráfico de colunas', bncc:'EF02MA22, EF02MA23', color:'#f4511e',
    intro:[
      { p:'A pesquisa da turma', s:'A turma votou no esporte preferido. A tabela mostra os votos. O gráfico mostra os mesmos votos em colunas.', html:`<div class="objrow">${D.tabela(['Esporte','Votos'],[['⚽ futebol',9],['🏐 vôlei',5],['🏀 basquete',3]])}${D.barras([['⚽',9],['🏐',5],['🏀',3]])}</div>` }
    ],
    gen(l){
      const ES = [['⚽','futebol'],['🏐','vôlei'],['🏀','basquete'],['🏊','natação'],['🤸','ginástica']];
      const n = l<=2?3:4, es = umDe(ES, n), vs = umDe([2,3,4,5,6,7,8,9,10,11,12], n);
      const pic = l===1 ? D.tabela(['Esporte','Votos'], es.map((e,i)=>[`${e[0]} ${e[1]}`, vs[i]])) : D.barras(es.map((e,i)=>[e[0], vs[i]]), { passo:l>=3?2:1 });
      const imax = vs.indexOf(Math.max(...vs));
      if (l===4){ const tot = vs.reduce((a,b)=>a+b,0); return { t:'conta', pic, p:'Quantas crianças votaram ao todo?', s:'Quantas crianças votaram ao todo?', eq:`${vs.join(' + ')} = {?}`, ans:tot, ok:`${tot} crianças.`, dica:'Some os votos de todas as colunas.' }; }
      if (l===3){ return { t:'opc', pic, p:'Qual esporte teve mais votos?', s:'Qual esporte teve mais votos?', opts: es.map((e,i)=>O(String(i), `${e[0]}<small>${e[1]}</small>`, e[1])), ans:String(imax), cls:'mini', ok:`${es[imax][1]}: ${vs[imax]} votos.`, dica:'Procure a coluna mais alta.' }; }
      const i = rnd(0,n-1);
      return { t:'conta', pic, p:`Quantos votos teve ${es[i][0]}?`, s:`Quantos votos teve ${es[i][1]}?`, eq:`${es[i][0]} = {?}`, ans:vs[i], ok:`${vs[i]} votos.`, dica:l===1?'Procure a linha do esporte na tabela.':'Siga o topo da coluna até os números da esquerda.' };
    } });
  MOD(ano, 'Módulo 10 · Chance e gráficos', [prov2, graf2]);
});

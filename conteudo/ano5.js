/* =====================================================================
   5º ANO · 9 módulos (BNCC EF05MA01 a EF05MA25)
   ===================================================================== */
window.TRILHA_CONTEUDO.push(api => {
  const { U, MOD, rnd, pick, shuffle, D } = api;
  const ano = 5;
  const O = (v, h, a) => ({ v, h, a });
  const umDe = (arr, n) => shuffle(arr.slice()).slice(0, n);
  const NOMES = ['Bia','Léo','Ana','Davi','Lia','Caio','Nina','Théo','Rafa','Malu'];
  const fmt = n => n.toLocaleString('pt-BR');
  const dec = (n, k=1) => n.toFixed(k).replace('.', ',');
  const decS = n => String(+n.toFixed(3)).replace('.', ',');     // sem zeros sobrando
  const tres = (ans, alts) => { const s = new Set([ans]); for (const a of shuffle(alts)) if (s.size<3 && a!==ans && a>=0) s.add(a); let k=2; while (s.size<3) s.add(ans+k++); return shuffle([...s]); };
  const mdc = (a,b) => b ? mdc(b, a%b) : a;

  /* 1 · Números até centenas de milhar */
  const cm5 = U({ ano, id:'cmi5', title:'Centenas de milhar', bncc:'EF05MA01', color:'#3949ab',
    intro:[ { p:'Seis ordens', s:'Trezentos e quarenta e cinco mil, seiscentos e doze. As classes são separadas por ponto: milhares e unidades.', html:D.ordens(345612,6) } ],
    gen(l){
      const n = rnd(100000, 999999);
      if (l===1) return { t:'conta', pic:D.ordens(n,6), p:'Que número está no quadro?', s:'Leia o quadro. Que número é?', eq:'= {?}', ans:n, ok:fmt(n), dica:'Leia a classe dos milhares e depois a das unidades.' };
      let k = rnd(0,5); while (Math.floor(n/10**k)%10===0) k = (k+1)%6; const d = Math.floor(n/10**k)%10, val = d*10**k;
      if (l===2) return { t:'opc', pic:`<div class="eqbig">${fmt(n).split('').map((c,i,a)=>{ const pos = a.slice(i+1).filter(x=>x!=='.').length; return c!=='.'&&pos===k?`<u style="color:#e53935">${c}</u>`:c; }).join('')}</div>`, p:'Quanto vale o algarismo vermelho?', s:'Quanto vale o algarismo sublinhado?', opts:tres(val,[d, d*10**((k+1)%6), d*10**((k+5)%6)]).map(v=>O(String(v), fmt(v))), ans:String(val), ok:`Vale ${fmt(val)}.`, dica:'U, D, C, UM, DM, CM: da direita para a esquerda.' };
      if (l===3){ const a = rnd(100000,999999); let b = Number(String(a).slice(0,3)+String(rnd(100,999))); if (a===b) b++; const q = pick(['maior','menor']), ans = q==='maior'?Math.max(a,b):Math.min(a,b);
        return { t:'opc', p:`Qual é o <em>${q}</em>?`, s:`Qual é o ${q}: ${a} ou ${b}?`, opts:[O(String(a),fmt(a)),O(String(b),fmt(b))], ans:String(ans), ok:fmt(ans), dica:'Compare da esquerda para a direita, ordem por ordem.' }; }
      const k2 = pick([1000,10000,100000]); const ans = Math.round(n/k2)*k2;
      return { t:'opc', p:`Arredonde ${fmt(n)} para ${fmt(k2)} mais próximo`, s:`Arredonde ${n} para o ${k2===1000?'milhar':k2===10000?'dez mil':'cem mil'} mais próximo.`, opts:tres(ans,[ans+k2, ans-k2]).map(v=>O(String(v), fmt(v))), ans:String(ans), ok:fmt(ans), dica:'Olhe a ordem logo à direita: 5 ou mais sobe.' };
    } });
  MOD(ano, 'Módulo 1 · Números grandes', [cm5]);

  /* 2 · Números decimais */
  const dec5 = U({ ano, id:'dec5', title:'Décimos, centésimos e milésimos', bncc:'EF05MA02', color:'#0277bd',
    intro:[ { p:'Depois da vírgula', s:'Em 3,475: três inteiros, quatro décimos, sete centésimos e cinco milésimos.', html:D.tabela(['U','','d','c','m'],[['3',',','4','7','5']]) } ],
    gen(l){
      if (l===1){ const n = rnd(1,99); return { t:'opc', pic:D.barraFr(n%10||1,10), p:`${n} centésimos =`, s:`Como se escreve ${n} centésimos com vírgula?`, opts:[O(dec(n/100,2),dec(n/100,2)), O(dec(n/10,1),dec(n/10,1)), O(dec(n/1000,3),dec(n/1000,3))].filter((o,i,a)=>a.findIndex(x=>x.v===o.v)===i), ans:dec(n/100,2), cls:'txt', ok:`${n}/100 = ${dec(n/100,2)}.`, dica:'Centésimos: dois algarismos depois da vírgula.' }; }
      if (l===2){ const x = rnd(1000, 9999)/1000, k = rnd(1,3), d = String(x.toFixed(3)).split('.')[1][k-1], nm = ['décimos','centésimos','milésimos'][k-1];
        return { t:'conta', pic:`<div class="eqbig">${dec(x,3)}</div>`, p:`Qual algarismo está nos ${nm}?`, s:`No número ${dec(x,3)}, qual algarismo está na casa dos ${nm}?`, eq:'{?}', ans:+d, ok:`${nm}: ${d}.`, dica:'Depois da vírgula: décimos, centésimos, milésimos.' }; }
      const a = rnd(1,999)/100; let b = +(a + pick([-1,1])*rnd(1,90)/100).toFixed(2); if (b<=0) b = +(a+0.5).toFixed(2);
      if (l===3){ const q = pick(['maior','menor']), ans = q==='maior'?Math.max(a,b):Math.min(a,b); return { t:'opc', p:`Qual é o <em>${q}</em>?`, s:`Qual é o ${q}: ${dec(a,2)} ou ${dec(b,2)}?`, opts:[O(dec(a,2),dec(a,2)),O(dec(b,2),dec(b,2))], ans:dec(ans,2), ok:dec(ans,2), dica:'Compare os inteiros, depois os décimos, depois os centésimos.' }; }
      const ini = rnd(0,8), k = rnd(1,9);
      return { t:'conta', virgula:true, pic:D.retaN(ini, 0.1, 10, k, 'pontas', v=>dec(v,0)), p:'Que número está na seta?', s:'Cada marca vale um décimo. Que número está na seta?', eq:'{?}', ans:decS(ini+k/10), ok:decS(ini+k/10), dica:'De um inteiro ao outro há 10 décimos.' };
    } });
  MOD(ano, 'Módulo 2 · Números decimais', [dec5]);

  /* 3 · Frações */
  const fr5 = U({ ano, id:'fra5', title:'Frações equivalentes e comparação', bncc:'EF05MA03, EF05MA04, EF05MA05', color:'#ef6c00',
    intro:[
      { p:'Frações equivalentes', s:'Um meio e dois quartos pintam a mesma parte da barra. São frações equivalentes.', html:`${D.barraFr(1,2)}${D.barraFr(2,4)}<div class="eqbig">${D.fr(1,2)} = ${D.fr(2,4)}</div>` },
      { p:'Fração de quantidade', s:'Três quartos de vinte: vinte dividido por quatro é cinco. Cinco vezes três é quinze.', html:`<div class="eqbig">${D.fr(3,4)} de 20 = 15</div>` }
    ],
    gen(l){
      if (l===1){ const d = pick([2,3,4,5]), n = rnd(1,d-1), k = pick([2,3]); return { t:'conta', pic:`${D.barraFr(n,d)}${D.barraFr(n*k,d*k)}`, p:'Complete a fração equivalente', s:`${n} sobre ${d} é igual a quanto sobre ${d*k}?`, eq:`${D.fr(n,d)} = ${D.fr('{?}',d*k)}`, ans:n*k, ok:`${n}×${k} = ${n*k}.`, dica:`Multiplique em cima e embaixo pelo mesmo número (${k}).` }; }
      if (l===2){ const d = pick([2,3,4,5,6,10]), n = rnd(1,d-1), q = rnd(2,8), tot = d*q; return { t:'conta', p:`${D.fr(n,d)} de ${tot}`, s:`Quanto é ${n} sobre ${d} de ${tot}?`, eq:`${D.fr(n,d)} de ${tot} = {?}`, ans:n*q, ok:`${tot} ÷ ${d} = ${q}; ${q} × ${n} = ${n*q}.`, dica:'Divida pelo de baixo e multiplique pelo de cima.' }; }
      if (l===3){ const d = pick([5,6,8,10]); let a = rnd(1,d-1), b = rnd(1,d-1); if (a===b) b = a===1?2:a-1; const q = pick(['maior','menor']), ans = q==='maior'?Math.max(a,b):Math.min(a,b);
        return { t:'opc', p:`Qual fração é a <em>${q}</em>?`, s:`Qual é ${q}: ${a} sobre ${d} ou ${b} sobre ${d}?`, opts:[O(`${a}`,D.fr(a,d)),O(`${b}`,D.fr(b,d))], ans:String(ans), ok:`Com o mesmo denominador, compare o de cima: ${ans}/${d}.`, dica:'Mesmo número embaixo: maior o de cima, maior a fração.' }; }
      const P = [[1,2,'0,5','50%'],[1,4,'0,25','25%'],[3,4,'0,75','75%'],[1,10,'0,1','10%'],[1,5,'0,2','20%']], [n,d,dc,pc] = pick(P);
      return { t:'opc', pic:`<div class="eqbig">${D.fr(n,d)}</div>`, p:'Qual decimal é igual?', s:`${n} sobre ${d} é igual a qual número decimal?`, opts:shuffle([dc, ...umDe(P.filter(x=>x[2]!==dc).map(x=>x[2]),2)]).map(x=>O(x,x)), ans:dc, cls:'txt', ok:`${n}/${d} = ${dc} = ${pc}.`, dica:`Divida ${n} por ${d}.` };
    } });
  const pct5 = U({ ano, id:'pct5', title:'Porcentagem', bncc:'EF05MA06', color:'#c2185b',
    intro:[
      { p:'Por cento = de cada cem', s:'Cinquenta por cento é metade. Vinte e cinco por cento é um quarto. Dez por cento é um décimo.', html:`<div class="eqbig">50% = ½ · 25% = ¼ · 10% = 1/10</div>${D.pizza(1,2,'#ec407a',120)}` },
      { p:'Desconto', s:'Uma camiseta de 40 reais com 25% de desconto: um quarto de 40 é 10. Fica 30 reais.', html:`<div class="eqbig">25% de 40 = 10 → 40 − 10 = 30</div>` }
    ],
    gen(l){
      const P = [[50,2],[25,4],[10,10],[75,4],[100,1]];
      const [p, d] = pick(l===1?P.slice(0,1).concat([P[4]]):P), base = d*rnd(2, l<=2?10:25)*(p===10?1:1), v = base*p/100;
      if (l<=3) return { t:'conta', p:`${p}% de ${base}`, s:`Quanto é ${p} por cento de ${base}?`, eq:`${p}% de ${base} = {?}`, ans:v, ok:`${p}% = ${p===75?'3/4':p===100?'tudo':'1/'+d}: ${v}.`, dica:p===50?'Metade.':p===25?'Divida por 4.':p===10?'Divida por 10.':p===75?'Divida por 4 e multiplique por 3.':'100% é o total.' };
      const preco = 20*rnd(2,10), pp = pick([10,25,50]), desc = preco*pp/100;
      return { t:'conta', p:`Preço R$ ${preco}, desconto de ${pp}%. Quanto vou pagar?`, s:`Um brinquedo custa ${preco} reais e tem ${pp} por cento de desconto. Quanto vou pagar?`, eq:`${preco} − ${desc} = {?}`, ans:preco-desc, ok:`${pp}% de ${preco} = ${desc}; pago ${preco-desc}.`, dica:'Calcule o desconto e tire do preço.' };
    } });
  MOD(ano, 'Módulo 3 · Frações e porcentagem', [fr5, pct5]);

  /* 4 · Operações */
  const opdec5 = U({ ano, id:'opd5', title:'Somar e subtrair decimais', bncc:'EF05MA07', color:'#1565c0',
    intro:[ { p:'Vírgula embaixo de vírgula', s:'Para somar decimais, alinhe as vírgulas. 2,5 mais 1,35 dá 3,85.', html:`<div class="eqbig" style="font-family:monospace">  2,50<br>+ 1,35<br>= 3,85</div>` } ],
    gen(l){
      const k = l<=2 ? 1 : 2, a = rnd(10, l<=2?99:999)/10**k, b = rnd(5, Math.round(a*10**k)-1)/10**k, op = l===1?'+':pick(['+','−']), r = op==='+'?a+b:a-b;
      if (l===4){ const p1 = rnd(150,950)/100, p2 = rnd(100,900)/100, tot = +(p1+p2).toFixed(2), nota = tot<10?10:20;
        return { t:'conta', virgula:true, pic:`<div class="eqbig">🍞 R$ ${dec(p1,2)} + 🥛 R$ ${dec(p2,2)}</div>${D.dinheiro([nota])}`, p:`Paguei com R$ ${nota},00. Qual o troco?`, s:`O pão custa ${dec(p1,2)} reais e o leite ${dec(p2,2)}. Paguei com ${nota} reais. Qual é o troco?`, eq:'R$ {?}', ans:dec(nota-tot,2), ok:`Gastei ${dec(tot,2)}, troco ${dec(nota-tot,2)}.`, dica:'Some os preços e tire do valor pago. Escreva os centavos com 2 algarismos.' }; }
      return { t:'conta', virgula:true, p:`${dec(a,k)} ${op} ${dec(b,k)}`, s:`Quanto é ${dec(a,k)} ${op==='+'?'mais':'menos'} ${dec(b,k)}?`, eq:`${dec(a,k)} ${op} ${dec(b,k)} = {?}`, ans:dec(r,k), ok:`${dec(r,k)}.`, dica:'Alinhe as vírgulas e calcule como números inteiros. Use a tecla da vírgula.', ajuda:k===2?'Escreva com 2 casas depois da vírgula.':'' };
    } });
  const md5 = U({ ano, id:'mdi5', title:'Multiplicar e dividir', bncc:'EF05MA08', color:'#6a1b9a',
    intro:[ { p:'Dividir por dois algarismos', s:'Para 144 dividido por 12, pense: 12 vezes quanto dá 144? 12 vezes 12. O quociente é 12.', html:`<div class="eqbig">144 ÷ 12 = 12</div>` } ],
    gen(l){
      if (l===1){ const a = rnd(12,99), b = rnd(11,29); return { t:'conta', pic:D.armada([a,b],'×'), p:`${a} × ${b}`, s:`Quanto é ${a} vezes ${b}?`, eq:'= {?}', ans:a*b, ok:fmt(a*b), dica:`${a} × ${b%10} + ${a} × ${b-b%10}.` }; }
      if (l===2){ const a = rnd(101,999), b = rnd(11,49); return { t:'conta', pic:D.armada([a,b],'×'), p:`${a} × ${b}`, s:`Quanto é ${a} vezes ${b}?`, eq:'= {?}', ans:a*b, ok:fmt(a*b), dica:'Multiplique pelas unidades, depois pelas dezenas (com um zero), e some.' }; }
      const d = rnd(11, l===3?19:45), q = rnd(3, l===3?12:30), r = l===4 ? rnd(0,d-1) : 0, n = d*q+r;
      return { t:'conta', p:`${fmt(n)} ÷ ${d}`, s:`Quanto é ${n} dividido por ${d}? Diga o quociente.`, eq:`${fmt(n)} ÷ ${d} = {?}${r?` (resto ${r})`:''}`, ans:q, ok:`${d} × ${q} = ${d*q}${r?`, resto ${r}`:''}.`, dica:`Estime: ${d} é perto de ${Math.round(d/10)*10}. Quantas vezes cabe?` };
    } });
  const pr5 = U({ ano, id:'pro5', title:'Problemas com as quatro operações', bncc:'EF05MA07, EF05MA08', color:'#5d4037',
    intro:[ { p:'Problemas de mais de uma etapa', s:'Comprei 3 cadernos de 12 reais e paguei com 50. Primeiro: 3 vezes 12, 36. Depois: 50 menos 36, troco de 14.', html:`<div class="eqbig">3 × 12 = 36 → 50 − 36 = 14</div>` } ],
    gen(l){
      const n = pick(NOMES), a = rnd(2,6), p = rnd(5,15);
      if (l<=2){ const T = [[`${n} comprou ${a} livros de R$ ${p} cada. Quanto gastou?`, `${a} × ${p}`, a*p], [`${a*p} figurinhas divididas entre ${a} amigos. Quantas para cada?`, `${a*p} ÷ ${a}`, p]]; const [t,e,r] = pick(T);
        return { t:'conta', p:t, s:t, eq:`${e} = {?}`, ans:r, ok:`${e} = ${r}.`, dica:'Grupos iguais: multiplique. Repartir: divida.' }; }
      if (l===3){ const nota = 100, tot = a*p; return { t:'conta', p:`${n} comprou ${a} camisetas de R$ ${p} e pagou com R$ 100. Qual o troco?`, s:`${n} comprou ${a} camisetas de ${p} reais e pagou com 100 reais. Qual é o troco?`, eq:'{?}', ans:nota-tot, ok:`${a} × ${p} = ${tot}; 100 − ${tot} = ${100-tot}.`, dica:'Primeiro o total da compra. Depois o troco.' }; }
      const ad = rnd(2,4), cr = rnd(2,5), pa = 5*rnd(4,8), pc = 5*rnd(2,4);
      return { t:'conta', p:`Ingresso: adulto R$ ${pa}, criança R$ ${pc}. Quanto pagam ${ad} adultos e ${cr} crianças?`, s:`O ingresso de adulto custa ${pa} reais e o de criança ${pc}. Quanto pagam ${ad} adultos e ${cr} crianças?`, eq:`${ad}×${pa} + ${cr}×${pc} = {?}`, ans:ad*pa+cr*pc, ok:`${ad*pa} + ${cr*pc} = ${ad*pa+cr*pc}.`, dica:'Calcule adultos e crianças separadamente e some.' };
    } });
  MOD(ano, 'Módulo 4 · Operações', [opdec5, md5, pr5]);

  /* 5 · Contagem, igualdades e proporção */
  const cont5 = U({ ano, id:'cnt5', title:'Quantas possibilidades?', bncc:'EF05MA09', color:'#7b1fa2',
    intro:[ { p:'Árvore de possibilidades', s:'Com 2 sucos e 3 lanches, cada suco combina com cada lanche: 2 vezes 3, seis combinações.', html:D.tabela(['','🥪','🍕','🌭'],[['🧃','🧃🥪','🧃🍕','🧃🌭'],['🥤','🥤🥪','🥤🍕','🥤🌭']]) } ],
    gen(l){
      const a = rnd(2,5), b = rnd(2,5), c = rnd(2,3);
      if (l<=2) return { t:'conta', p:`${a} sucos e ${b} lanches. Quantos combos?`, s:`Uma lanchonete tem ${a} sucos e ${b} lanches. Quantos combos diferentes de um suco e um lanche?`, eq:`${a} × ${b} = {?}`, ans:a*b, ok:`${a*b} combos.`, dica:'Cada suco combina com cada lanche.' };
      if (l===3) return { t:'conta', p:`${a} camisetas, ${b} bermudas e ${c} bonés`, s:`Quantos jeitos de se vestir com ${a} camisetas, ${b} bermudas e ${c} bonés?`, eq:`${a} × ${b} × ${c} = {?}`, ans:a*b*c, ok:`${a*b*c}.`, dica:'Multiplique as três quantidades.' };
      const k = pick([2,3]); return { t:'conta', p:`Números de ${k} algarismos diferentes com 1, 2${k===3?', 3':''} e ${k===3?'4':'3'}`, s:`Quantos números de ${k} algarismos diferentes dá para formar com os algarismos 1, 2, 3${k===3?' e 4':''}?`, eq:k===2?'3 × 2 = {?}':'4 × 3 × 2 = {?}', ans:k===2?6:24, ok:k===2?'12, 13, 21, 23, 31, 32: seis.':'4 × 3 × 2 = 24.', dica:'Para a primeira casa há todas as opções; para a próxima, uma a menos.' };
    } });
  const eq5 = U({ ano, id:'equ5', title:'Igualdades e o valor que falta', bncc:'EF05MA10, EF05MA11', color:'#1565c0',
    intro:[ { p:'Encontrar o valor desconhecido', s:'Se 3 vezes um número mais 4 dá 19, tire 4: 15. Divida por 3: o número é 5.', html:`<div class="eqbig">3 × ? + 4 = 19 → ? = 5</div>` } ],
    gen(l){
      const x = rnd(2,12), a = rnd(2,9), b = rnd(1,20);
      if (l===1) return { t:'conta', p:'Qual número falta?', s:`Que número mais ${b} dá ${x+b}?`, eq:`{?} + ${b} = ${x+b}`, ans:x, ok:`${x+b} − ${b} = ${x}.`, dica:'Faça a operação inversa.' };
      if (l===2) return { t:'conta', p:'Qual número falta?', s:`${a} vezes que número dá ${a*x}?`, eq:`${a} × {?} = ${a*x}`, ans:x, ok:`${a*x} ÷ ${a} = ${x}.`, dica:'Divida.' };
      if (l===3) return { t:'conta', pic:D.balanca(`${a} × ?`, `${a*x}`, 0), p:'Equilibre a balança', s:`${a} vezes quanto dá ${a*x}?`, eq:`${a} × {?} = ${a*x}`, ans:x, ok:`${x}.`, dica:'Divida o lado direito.' };
      return { t:'conta', p:'Duas etapas', s:`${a} vezes um número, mais ${b}, dá ${a*x+b}. Que número é?`, eq:`${a} × {?} + ${b} = ${a*x+b}`, ans:x, ok:`${a*x+b} − ${b} = ${a*x}; ${a*x} ÷ ${a} = ${x}.`, dica:`Primeiro tire ${b}, depois divida por ${a}.` };
    } });
  const prop5 = U({ ano, id:'prp5', title:'Proporção e partes desiguais', bncc:'EF05MA12, EF05MA13', color:'#00897b',
    intro:[
      { p:'Receita em dobro', s:'Uma receita usa 2 ovos para 6 bolinhos. Para 12 bolinhos, o dobro: 4 ovos.', html:D.tabela(['Bolinhos','Ovos'],[[6,2],[12,4],[18,6]]) },
      { p:'Partes desiguais', s:'Dividir 30 balas de modo que Léo ganhe o dobro de Bia: são 3 partes. Bia 10, Léo 20.', html:`<div class="eqbig">30 ÷ 3 = 10 → Bia 10, Léo 20</div>` }
    ],
    gen(l){
      const a = rnd(2,5), b = rnd(2,6), k = rnd(2, l===1?3:6);
      if (l<=2) return { t:'conta', pic:D.tabela(['Pacotes','Biscoitos'],[[1,b],[k,'?']]), p:`1 pacote tem ${b} biscoitos. E ${k} pacotes?`, s:`Um pacote tem ${b} biscoitos. Quantos biscoitos há em ${k} pacotes?`, eq:`${k} × ${b} = {?}`, ans:k*b, ok:`${k*b}.`, dica:'Se a quantidade de pacotes multiplica, os biscoitos também.' };
      if (l===3){ const p = a*b; return { t:'conta', pic:D.tabela(['Litros de suco','Copos'],[[a,p],[a*k,'?']]), p:`${a} litros enchem ${p} copos. E ${a*k} litros?`, s:`${a} litros de suco enchem ${p} copos. Quantos copos enchem ${a*k} litros?`, eq:'{?} copos', ans:p*k, ok:`${a*k} é ${k} vezes ${a}; então ${p} × ${k} = ${p*k}.`, dica:'Descubra quantas vezes a quantidade aumentou.' }; }
      const m = pick([2,3]), q = rnd(3,12), tot = q*(m+1); const n1 = pick(NOMES), n2 = pick(NOMES.filter(x=>x!==n1));
      return { t:'conta', p:`${tot} reais divididos: ${n2} ganha o ${m===2?'dobro':'triplo'} de ${n1}. Quanto ${n1} ganha?`, s:`${tot} reais serão divididos de modo que ${n2} ganhe o ${m===2?'dobro':'triplo'} de ${n1}. Quanto ${n1} vai ganhar?`, eq:'{?} reais', ans:q, ok:`São ${m+1} partes iguais: ${tot} ÷ ${m+1} = ${q}.`, dica:`${n1} = 1 parte, ${n2} = ${m} partes. Total de ${m+1} partes.` };
    } });
  MOD(ano, 'Módulo 5 · Contagem, igualdades e proporção', [cont5, eq5, prop5]);

  /* 6 · Localização e figuras */
  const pla5 = U({ ano, id:'car5', title:'Plano cartesiano', bncc:'EF05MA14, EF05MA15', color:'#558b2f',
    intro:[ { p:'Par ordenado', s:'Para achar o ponto (3, 2): ande 3 para a direita no eixo de baixo e 2 para cima.', html:D.plano(6,[{x:3,y:2,rot:'(3, 2)'}]) } ],
    gen(l){
      const x = rnd(1,6), y = rnd(1,6), rots = ['A','B','C'];
      if (l<=2){ const ans = `(${x}, ${y})`, ops = [...new Set([ans, `(${y}, ${x})`, `(${x+1}, ${y})`, `(${x}, ${Math.max(0,y-1)})`])].slice(0,3);
        return { t:'opc', pic:D.plano(7,[{x,y,cor:'#e53935'}]), p:'Coordenadas do ponto vermelho? Primeiro o eixo de baixo, depois o do lado.', s:'Quais são as coordenadas do ponto vermelho? Primeiro o eixo de baixo, depois o do lado.', opts:shuffle(ops).map(o=>O(o,o)), ans, cls:'txt', ok:ans, dica:'Primeiro o número de baixo (horizontal), depois o do lado (vertical).' }; }
      if (l===3){ const pts = []; while (pts.length<3){ const p = { x:rnd(0,6), y:rnd(0,6) }; if (!pts.some(q=>q.x===p.x&&q.y===p.y)) pts.push(p); } pts.forEach((p,i)=>{ p.rot = rots[i]; p.cor = ['#e53935','#1e88e5','#43a047'][i]; });
        const i = rnd(0,2); return { t:'opc', pic:D.plano(7,pts), p:`Qual ponto está em (${pts[i].x}, ${pts[i].y})?`, s:`Qual ponto está na posição ${pts[i].x}, ${pts[i].y}?`, opts:rots.map(r=>O(r,r)), ans:rots[i], cls:'mini', ok:`${rots[i]}.`, dica:'Ande no eixo de baixo e depois suba.' }; }
      const dx = rnd(1,3), dy = rnd(1,3), x0 = rnd(0,3), y0 = rnd(0,3);
      return { t:'conta', pic:D.plano(7,[{x:x0,y:y0,rot:'A'},{x:x0+dx,y:y0+dy,rot:'B'}]), p:'De A até B: quantos passos?', s:'Andando só pelas linhas da malha, quantos passos, no mínimo, do ponto A até o ponto B?', eq:'{?} passos', ans:dx+dy, ok:`${dx} para a direita e ${dy} para cima: ${dx+dy}.`, dica:'Some o deslocamento horizontal e o vertical.' };
    } });
  const pol5 = U({ ano, id:'pol5', title:'Polígonos', bncc:'EF05MA16, EF05MA17', color:'#3949ab',
    intro:[ { p:'Polígonos', s:'Polígono é uma figura plana fechada, feita só de linhas retas. O nome depende do número de lados.', html:`<div class="objrow">${['triangulo','quadrado','pentagono','hexagono'].map(f=>D.plana(f,'#90caf9',90)).join('')}</div>` } ],
    gen(l){
      const fs = ['triangulo','quadrado','retangulo','pentagono','hexagono','losango','trapezio'];
      if (l===1){ const f = pick(fs); return { t:'conta', pic:D.plana(f,'#ffcc80',160), p:'Quantos lados?', s:'Quantos lados tem este polígono?', eq:'{?} lados', ans:D.LADOS[f], ok:`${D.PLNOME[f]}: ${D.LADOS[f]} lados.`, dica:'Conte os lados.' }; }
      if (l===2){ const ehP = Math.random()<.5, f = ehP ? pick(fs) : pick(['circulo','oval']); return { t:'opc', pic:D.plana(f,'#a5d6a7',160), p:'É um polígono?', s:'Esta figura é um polígono?', opts:[O('sim','Sim'),O('nao','Não')], ans:ehP?'sim':'nao', cls:'txt', ok:ehP?'Fechada e com lados retos: polígono.':'Tem linha curva: não é polígono.', dica:'Polígono: fechado e só com lados retos.' }; }
      const n = rnd(3,6), nm = { 3:'triângulo', 4:'quadrilátero', 5:'pentágono', 6:'hexágono' };
      if (l===3) return { t:'opc', p:`Como se chama o polígono de <em>${n} lados</em>?`, s:`Como se chama o polígono de ${n} lados?`, opts:shuffle(Object.values(nm)).slice(0,3).concat([]).includes(nm[n]) ? shuffle([nm[n], ...umDe(Object.values(nm).filter(x=>x!==nm[n]),2)]).map(x=>O(x,x)) : shuffle([nm[n], ...umDe(Object.values(nm).filter(x=>x!==nm[n]),2)]).map(x=>O(x,x)), ans:nm[n], cls:'txt', ok:nm[n], dica:'tri = 3, quadri = 4, penta = 5, hexa = 6.' };
      const lado = rnd(2,9), f = pick(['triangulo','quadrado','pentagono','hexagono']);
      return { t:'conta', pic:D.plana(f,'#ce93d8',140), p:`Polígono regular, lado ${lado} cm. Perímetro?`, s:`Este ${D.PLNOME[f]} tem todos os lados com ${lado} centímetros. Qual é o perímetro?`, eq:`${D.LADOS[f]} × ${lado} = {?} cm`, ans:D.LADOS[f]*lado, ok:`${D.LADOS[f]*lado} cm.`, dica:'Perímetro é a soma de todos os lados.' };
    } });
  const amp5 = U({ ano, id:'amp5', title:'Ampliar e reduzir', bncc:'EF05MA18', color:'#00838f',
    intro:[ { p:'Ampliação', s:'Ampliar o dobro: cada lado fica duas vezes maior. Um retângulo de 3 por 2 vira 6 por 4. Os ângulos não mudam.', html:`<div class="objrow">${D.malha(4,3,[[0,0],[1,0],[2,0],[0,1],[1,1],[2,1]],{zoom:1})}${D.malha(7,5,Array.from({length:24},(_,i)=>[i%6, Math.floor(i/6)]),{zoom:1})}</div>` } ],
    gen(l){
      const w = rnd(2,6), h = rnd(2,5), k = pick(l<=2?[2]:[2,3]);
      if (l===4){ const W = w*2, H = h*2; return { t:'conta', p:`Reduzindo pela metade um retângulo de ${W} por ${H}, qual a nova largura?`, s:`Um retângulo de ${W} por ${H} foi reduzido à metade. Qual é a nova largura?`, eq:`${W} ÷ 2 = {?}`, ans:w, ok:`${w} por ${h}.`, dica:'Reduzir pela metade: divida cada lado por 2.' }; }
      if (l===3) return { t:'conta', p:`Ampliado ${k} vezes, a área do retângulo ${w}×${h} fica...`, s:`Um retângulo de ${w} por ${h} foi ampliado ${k} vezes em cada lado. Qual é a nova área?`, eq:`${w*k} × ${h*k} = {?}`, ans:w*k*h*k, ok:`A área fica ${k*k} vezes maior: ${w*h*k*k}.`, dica:'Multiplique os dois lados novos.' };
      return { t:'conta', pic:D.malha(w+1,h+1,Array.from({length:w*h},(_,i)=>[i%w, Math.floor(i/w)]),{zoom:1}), p:`Ampliando ${k} vezes, qual a nova largura?`, s:`Este retângulo tem ${w} de largura. Ampliando ${k} vezes, qual fica a largura?`, eq:`${w} × ${k} = {?}`, ans:w*k, ok:`${w*k}.`, dica:`Cada lado é multiplicado por ${k}.` };
    } });
  MOD(ano, 'Módulo 6 · Plano cartesiano e figuras', [pla5, pol5, amp5]);

  /* 7 · Medidas */
  const cv5 = U({ ano, id:'cnv5', title:'Medidas e conversões', bncc:'EF05MA19', color:'#6d4c41',
    intro:[ { p:'Andar pela tabela', s:'Para passar de uma unidade maior para uma menor, multiplique. Da menor para a maior, divida.', html:D.tabela(['km','m','cm','mm'],[['× 1000','× 100','× 10','']]) } ],
    gen(l){
      const C = [['km','m',1000],['m','cm',100],['cm','mm',10],['kg','g',1000],['L','mL',1000],['t','kg',1000]], [g,p,f] = pick(C);
      if (l<=2){ const a = rnd(2,15); return l===1 ? { t:'conta', p:`${a} ${g} = ? ${p}`, s:`${a} ${g} são quantos ${p}?`, eq:`${a} ${g} = {?} ${p}`, ans:a*f, ok:`${a} × ${f}.`, dica:`1 ${g} = ${f} ${p}.` } : { t:'conta', p:`${a*f} ${p} = ? ${g}`, s:`${a*f} ${p} são quantos ${g}?`, eq:`${fmt(a*f)} ${p} = {?} ${g}`, ans:a, ok:`÷ ${f}.`, dica:`Divida por ${f}.` }; }
      if (f<100) return { t:'conta', p:`1 ${g} = ? ${p}`, s:`Quantos ${p} cabem em 1 ${g}?`, eq:`1 ${g} = {?} ${p}`, ans:f, ok:`${f}.`, dica:`1 ${g} = ${f} ${p}.` };
      const a = rnd(1,9), m = pick([0.5,0.25,1.5,2.5]);
      if (l===3) return { t:'conta', p:`${dec(m, m%0.5?2:1)} ${g} = ? ${p}`, s:`${dec(m, m%0.5?2:1)} ${g} são quantos ${p}?`, eq:`${dec(m, m%0.5?2:1)} ${g} = {?} ${p}`, ans:m*f, ok:`${m*f}.`, dica:`Multiplique por ${f}.` };
      const b = rnd(1, f-1); return { t:'conta', virgula:f>=100, p:`${a} ${g} e ${b} ${p} em ${g}`, s:`Escreva ${a} ${g} e ${b} ${p} só em ${g}, com vírgula.`, eq:`{?} ${g}`, ans:decS(a + b/f), ok:`${decS(a + b/f)} ${g}.`, dica:`${b} ${p} = ${decS(b/f)} ${g}.` };
    } });
  const ap5 = U({ ano, id:'arp5', title:'Área e perímetro', bncc:'EF05MA20', color:'#00838f',
    intro:[ { p:'Mesma área, perímetros diferentes', s:'Um retângulo 6 por 2 e outro 4 por 3 têm a mesma área, 12. Mas os perímetros são 16 e 14.', html:`<div class="objrow">${D.malha(6,2,Array.from({length:12},(_,i)=>[i%6,Math.floor(i/6)]),{zoom:1})}${D.malha(4,3,Array.from({length:12},(_,i)=>[i%4,Math.floor(i/4)]),{zoom:1})}</div>` } ],
    gen(l){
      const w = rnd(3, 12), h = rnd(2, 9);
      if (l===1) return { t:'conta', p:`Retângulo ${w} m por ${h} m. Área?`, s:`Qual a área de um retângulo de ${w} metros por ${h} metros?`, eq:`${w} × ${h} = {?} m²`, ans:w*h, ok:`${w*h} metros quadrados.`, dica:'Área do retângulo: base vezes altura.' };
      if (l===2) return { t:'conta', p:`Retângulo ${w} m por ${h} m. Perímetro?`, s:`Qual o perímetro de um retângulo de ${w} por ${h} metros?`, eq:`${w} + ${h} + ${w} + ${h} = {?} m`, ans:2*(w+h), ok:`${2*(w+h)} metros.`, dica:'Some os quatro lados.' };
      if (l===3){ const a = w*h; return { t:'conta', p:`Área ${a} m², largura ${w} m. Comprimento?`, s:`Um terreno retangular tem ${a} metros quadrados e ${w} metros de largura. Qual é o comprimento?`, eq:`${a} ÷ ${w} = {?}`, ans:h, ok:`${w} × ${h} = ${a}.`, dica:'Divida a área pela largura.' }; }
      const l2 = rnd(2,6), wq = w+l2; return { t:'conta', pic:D.malha(wq+1,h+1,[...Array.from({length:w*h},(_,i)=>[i%w,Math.floor(i/w)]), ...Array.from({length:l2*2},(_,i)=>[w+i%l2, Math.floor(i/l2)])],{zoom:.9}), p:'Área da figura (em L)?', s:'Qual é a área desta figura em quadradinhos?', eq:'{?}', ans:w*h+l2*2, ok:`${w*h} + ${l2*2} = ${w*h+l2*2}.`, dica:'Divida em dois retângulos e some as áreas.' };
    } });
  const cubos = (a,b,c) => { let s = ''; const u = 22; for (let z=0;z<c;z++) for (let y=0;y<b;y++) for (let x=0;x<a;x++){ const X = 30+x*u+y*u*.5, Y = 30+(b-1-y)*u*.5+(c-1-z)*u+ (b-1)*0; s += `<g transform="translate(${X},${Y})"><path d="M0 ${u*.5}l${u*.5} -${u*.5}h${u}l-${u*.5} ${u*.5}z" fill="#ffe082" stroke="#163040" stroke-width="1.5"/><path d="M${u} ${u*.5}l${u*.5} -${u*.5}v${u}l-${u*.5} ${u*.5}z" fill="#ffb300" stroke="#163040" stroke-width="1.5"/><rect x="0" y="${u*.5}" width="${u}" height="${u}" fill="#ffca28" stroke="#163040" stroke-width="1.5"/></g>`; }
    return `<svg class="dsn" viewBox="0 0 ${60+a*22+b*11+22} ${60+c*22+b*11}" style="width:min(80%,calc(${(60+a*22+b*11)*3}px*var(--z)))">${s}</svg>`; };
  const vol5 = U({ ano, id:'vol5', title:'Volume com cubinhos', bncc:'EF05MA21', color:'#ef6c00',
    intro:[ { p:'Volume', s:'Volume é quantos cubinhos cabem dentro. Este bloco tem 3 de comprimento, 2 de largura e 2 de altura: 3 vezes 2 vezes 2, doze cubinhos.', html:`${cubos(3,2,2)}<div class="eqbig">3 × 2 × 2 = 12</div>` } ],
    gen(l){
      const a = rnd(2, l===1?3:5), b = rnd(1, l===1?2:3), c = rnd(1, l<=2?2:4);
      if (l<=3) return { t:'conta', pic:cubos(a,b,c), p:'Quantos cubinhos?', s:`Quantos cubinhos tem este bloco? Ele tem ${a} de comprimento, ${b} de largura e ${c} de altura.`, eq:`${a} × ${b} × ${c} = {?}`, ans:a*b*c, ok:`${a*b*c} cubinhos.`, dica:'Conte uma camada e multiplique pelo número de camadas.' };
      return { t:'conta', p:`Caixa de ${a*10} cm × ${b*10} cm × ${c*10} cm. Volume em cm³?`, s:`Qual o volume de uma caixa de ${a*10} por ${b*10} por ${c*10} centímetros?`, eq:`${a*10} × ${b*10} × ${c*10} = {?}`, ans:a*b*c*1000, ok:`${fmt(a*b*c*1000)} cm³.`, dica:'Multiplique as três medidas.' };
    } });
  MOD(ano, 'Módulo 7 · Medidas, área e volume', [cv5, ap5, vol5]);

  /* 8 · Probabilidade e gráficos */
  const pb5 = U({ ano, id:'prb5', title:'Probabilidade em fração', bncc:'EF05MA22, EF05MA23', color:'#8e24aa',
    intro:[ { p:'Chance como fração', s:'No dado, a chance de sair o 5 é 1 em 6: um sexto. Sair par é 3 em 6: um meio.', html:`<div class="objrow">${[1,2,3,4,5,6].map(n=>D.dado(n,60)).join('')}</div><div class="eqbig">P(5) = ${D.fr(1,6)} · P(par) = ${D.fr(3,6)}</div>` } ],
    gen(l){
      if (l<=2){ const ev = pick([['sair 4',1],['sair par',3],['sair maior que 4',2],['sair menor que 3',2],['sair ímpar',3]]);
        return { t:'opc', pic:`<div class="objrow">${[1,2,3,4,5,6].map(n=>D.dado(n,55)).join('')}</div>`, p:`Chance de ${ev[0]} no dado`, s:`Qual a chance de ${ev[0]} jogando um dado?`, opts:shuffle([[ev[1],6],[6-ev[1],6],[ev[1],ev[1]+6]].map(([a,b])=>O(`${a}/${b}`,D.fr(a,b)))), ans:`${ev[1]}/6`, ok:`${ev[1]} de 6 resultados.`, dica:'Em cima: resultados que servem. Embaixo: todos os resultados (6).' }; }
      const v = rnd(1,6), az = rnd(1,6), tot = v+az, bolas = shuffle([...Array(v).fill('#ef5350'), ...Array(az).fill('#42a5f5')]);
      if (l===3) return { t:'opc', pic:D.saco(bolas), p:'Chance de sair vermelha?', s:'Qual a chance de sair uma bolinha vermelha?', opts:shuffle([[v,tot],[az,tot],[v,az]].filter((x,i,a)=>a.findIndex(y=>y[0]===x[0]&&y[1]===x[1])===i).map(([a,b])=>O(`${a}/${b}`,D.fr(a,b)))), ans:`${v}/${tot}`, ok:`${v} vermelhas de ${tot}.`, dica:'Vermelhas em cima, total embaixo.' };
      const eq = v===az; return { t:'opc', pic:D.saco(bolas), p:'As chances de vermelha e azul são iguais?', s:'Sair vermelha e sair azul têm a mesma chance?', opts:[O('sim','Sim, iguais'),O('nao','Não')], ans:eq?'sim':'nao', cls:'txt', ok:eq?'Mesma quantidade de cada cor.':'Uma cor tem mais bolinhas.', dica:'Compare quantas bolinhas há de cada cor.' };
    } });
  const gr5 = U({ ano, id:'gra5', title:'Gráficos e tabelas', bncc:'EF05MA24, EF05MA25', color:'#f4511e',
    intro:[ { p:'Ler, comparar e somar', s:'O gráfico mostra quantos litros de água a escola gastou por dia. A escala vai de 10 em 10.', html:D.barras([['seg',40],['ter',60],['qua',50]],{passo:10}) } ],
    gen(l){
      const DIAS = ['seg','ter','qua','qui','sex'], vs = DIAS.map(()=>10*rnd(2,9)), pic = D.barras(DIAS.map((d,i)=>[d,vs[i]]),{passo:10});
      if (l===1){ const i = rnd(0,4); return { t:'conta', pic, p:`Litros na ${DIAS[i]}?`, s:`Quantos litros foram gastos na ${DIAS[i]}?`, eq:'{?}', ans:vs[i], ok:`${vs[i]}.`, dica:'Escala de 10 em 10.' }; }
      if (l===2){ const [a,b] = umDe([0,1,2,3,4],2), [x,y] = vs[a]>=vs[b]?[a,b]:[b,a]; return { t:'conta', pic, p:`Quantos litros a mais na ${DIAS[x]} do que na ${DIAS[y]}?`, s:`Quantos litros a mais na ${DIAS[x]} do que na ${DIAS[y]}?`, eq:`${vs[x]} − ${vs[y]} = {?}`, ans:vs[x]-vs[y], ok:`${vs[x]-vs[y]}.`, dica:'Subtraia.' }; }
      const tot = vs.reduce((a,b)=>a+b,0);
      if (l===3) return { t:'conta', pic, p:'Total da semana?', s:'Quantos litros a escola gastou na semana?', eq:`${vs.join(' + ')} = {?}`, ans:tot, ok:`${tot}.`, dica:'Some todos os dias.' };
      const vs2 = vs.map(v=>v - v%5), t2 = vs2.reduce((a,b)=>a+b,0), media = t2/5;
      if (Number.isInteger(media)) return { t:'conta', pic:D.tabela(DIAS, [vs2]), p:'Média por dia?', s:'Em média, quantos litros por dia? Some tudo e divida por 5.', eq:`${t2} ÷ 5 = {?}`, ans:media, ok:`${media} litros por dia.`, dica:'Média: some e divida pelo número de dias.' };
      return { t:'conta', pic, p:'Total da semana?', s:'Quantos litros na semana?', eq:'{?}', ans:tot, ok:`${tot}.`, dica:'Some.' };
    } });
  MOD(ano, 'Módulo 8 · Probabilidade e gráficos', [pb5, gr5]);
});

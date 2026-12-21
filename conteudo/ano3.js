/* =====================================================================
   3º ANO · 9 módulos (BNCC EF03MA01 a EF03MA28)
   ===================================================================== */
window.TRILHA_CONTEUDO.push(api => {
  const { U, MOD, rnd, pick, shuffle, D } = api;
  const ano = 3;
  const O = (v, h, a) => ({ v, h, a });
  const umDe = (arr, n) => shuffle(arr.slice()).slice(0, n);
  const NOMES = ['Bia','Léo','Ana','Davi','Lia','Caio','Nina','Théo','Rafa','Malu'];
  const fmt = n => n.toLocaleString('pt-BR');
  const tres = (ans, alts) => { const s = new Set([ans]); for (const a of shuffle(alts)) if (s.size<3 && a!==ans && a>=0) s.add(a); let k=2; while (s.size<3) s.add(ans+k++); return shuffle([...s]); };

  /* 1 · Números até 10 000 */
  const milhar = U({ ano, id:'mil3', title:'Unidade de milhar', bncc:'EF03MA01, EF03MA02', color:'#3949ab',
    intro:[
      { p:'Dez placas = um cubão', s:'Dez placas de cem formam um cubo grande. Ele vale mil: é uma unidade de milhar.', html:`${D.dourado(1000)}<div class="eqbig">10 centenas = 1000</div>` },
      { p:'Lendo números grandes', s:'Dois mil, trezentos e quarenta e cinco. No quadro: 2 unidades de milhar, 3 centenas, 4 dezenas e 5 unidades.', html:D.ordens(2345,4) }
    ],
    gen(l){
      const n = l===1 ? 1000*rnd(1,3)+100*rnd(0,5)+10*rnd(0,5)+rnd(0,9) : rnd(1000, 9999);
      if (l===1) return { t:'conta', pic:D.dourado(n), p:'Que número é este?', s:'Que número o material dourado mostra?', eq:'= {?}', ans:n, ajuda:'cubo = 1000 · placa = 100 · barra = 10 · cubinho = 1', ok:`${fmt(n)}.`, dica:'Conte os cubos grandes, as placas, as barras e os cubinhos.' };
      if (l===2) return { t:'conta', pic:D.ordens(n,4), p:'Que número está no quadro?', s:'Leia o quadro de ordens. Que número é?', eq:'= {?}', ans:n, ok:`${fmt(n)}.`, dica:'Leia da esquerda para a direita: milhar, centena, dezena, unidade.' };
      let k = rnd(0,3); while (Math.floor(n/10**k)%10===0) k = (k+1)%4; const d = Math.floor(n/10**k)%10, val = d*10**k, nomes = ['unidades','dezenas','centenas','unidades de milhar'];
      if (l===3) return { t:'opc', pic:`<div class="eqbig">${String(n).split('').map((c,i)=>i===3-k?`<u style="color:#e53935">${c}</u>`:c).join('')}</div>`, p:'Quanto vale o algarismo vermelho?', s:`No número ${n}, quanto vale o algarismo ${d} sublinhado?`, opts: tres(val, [d, d*10**((k+1)%4), d*10**((k+3)%4)]).map(v=>O(String(v), fmt(v))), ans:String(val), ok:`Ele está nas ${nomes[k]}: vale ${fmt(val)}.`, dica:'Conte a posição da direita para a esquerda: unidade, dezena, centena, milhar.' };
      const ant = Math.random()<.5, k2 = pick([1,10,100,1000]);
      return { t:'conta', p:`${ant?'Antes':'Depois'}: ${ant?'−':'+'}${k2}`, s:`Quanto é ${n} ${ant?'menos':'mais'} ${k2}?`, eq:`${n} ${ant?'−':'+'} ${k2} = {?}`, ans:ant?n-k2:n+k2, ok:`${fmt(ant?n-k2:n+k2)}.`, dica:`Só muda o algarismo da ordem do ${k2} (às vezes vai um).` };
    } });
  const ordem3 = U({ ano, id:'ord3', title:'Comparar e ordenar', bncc:'EF03MA01', color:'#ef6c00',
    intro:[
      { p:'Quem tem mais algarismos', s:'Um número de quatro algarismos é maior que um de três. 1200 é maior que 980.', html:`<div class="eqbig">1200 &gt; 980</div>` },
      { p:'Mesmo tamanho', s:'Com o mesmo tamanho, compare da esquerda para a direita: 4508 é maior que 4380, porque cinco centenas é mais que três.', html:`<div class="eqbig">4<u>5</u>08 &gt; 4<u>3</u>80</div>` }
    ],
    gen(l){
      if (l<=2){ const a = rnd(1000,9999); let b = l===1 ? rnd(100,999) : Number(String(a).slice(0,2) + String(rnd(10,99))); if (b===a) b++;
        const q = pick(['maior','menor']), ans = q==='maior'?Math.max(a,b):Math.min(a,b);
        return { t:'opc', p:`Qual é o <em>${q}</em>?`, s:`Qual é o ${q}: ${a} ou ${b}?`, opts:shuffle([a,b]).map(v=>O(String(v), fmt(v))), ans:String(ans), ok:`${fmt(ans)} é o ${q}.`, dica:'Mais algarismos = maior. Mesmo tamanho: compare da esquerda para a direita.' }; }
      const nums = []; while (nums.length<(l===3?3:4)){ const v = rnd(1000,9999); if (!nums.includes(v)) nums.push(v); }
      const q = pick(['maior','menor']), ans = q==='maior'?Math.max(...nums):Math.min(...nums);
      return { t:'opc', p:`Qual é o <em>${q}</em> de todos?`, s:`Qual destes números é o ${q}?`, opts:nums.map(v=>O(String(v), fmt(v))), ans:String(ans), ok:`${fmt(ans)}.`, dica:'Olhe primeiro os milhares, depois as centenas.' };
    } });
  MOD(ano, 'Módulo 1 · Números até 10 000', [milhar, ordem3]);

  /* 2 · Decompor e a reta numerada */
  const dec3 = U({ ano, id:'dec3', title:'Decompor números', bncc:'EF03MA02', color:'#00897b',
    intro:[ { p:'Desmontar por ordens', s:'3528 é 3000, mais 500, mais 20, mais 8.', html:`<div class="eqbig">3528 = 3000 + 500 + 20 + 8</div>${D.ordens(3528,4)}` } ],
    gen(l){
      const n = rnd(1000, 9999), p = [1000,100,10,1].map(k=>Math.floor(n/k)%10*k);
      if (l===1){ const i = rnd(0,3); return { t:'conta', p:'Complete', s:`${n} é igual a quanto?`, eq:`${fmt(n)} = ${p.map((v,k)=>k===i?'{?}':fmt(v)).join(' + ')}`, ans:p[i], ajuda:D.ordens(n,4), ok:p.map(fmt).join(' + '), dica:'Cada algarismo vale conforme a posição.' }; }
      if (l===2) return { t:'conta', p:'Junte as partes', s:`Quanto é ${p.filter(x=>x).join(' mais ')}?`, eq:`${p.filter(x=>x).map(fmt).join(' + ')} = {?}`, ans:n, ok:fmt(n), dica:'Escreva milhar, centena, dezena e unidade em ordem.' };
      if (l===3){ const c = Math.floor(n/100); return { t:'conta', p:'Quantas centenas ao todo?', s:`Quantas centenas cabem em ${n}?`, eq:`${fmt(n)} tem {?} centenas`, ans:c, ok:`${fmt(n)} = ${c} centenas e ${n%100} unidades.`, dica:'Cada milhar tem 10 centenas. Junte com as centenas que já aparecem.' }; }
      const m = Math.floor(n/1000), c = Math.floor(n/100)%10, d = Math.floor(n/10)%10, u = n%10;
      return { t:'conta', p:'Que número é?', s:`${m} unidades de milhar, ${c} centenas, ${d} dezenas e ${u} unidades. Que número é?`, eq:`${m} UM + ${c} C + ${d} D + ${u} U = {?}`, ans:n, ok:fmt(n), dica:'UM = unidade de milhar, C = centena, D = dezena, U = unidade.' };
    } });
  const reta3 = U({ ano, id:'ret3', title:'Reta numerada', bncc:'EF03MA04', color:'#00838f',
    intro:[ { p:'Pulos iguais', s:'Na reta, os números ficam em ordem e as marcas têm a mesma distância. Aqui cada pulo vale cem.', html:D.retaN(0,100,10,-1,'alguns') } ],
    gen(l){
      const passo = l===1 ? 10 : l===2 ? pick([10,100]) : pick([5,25,50,100,1000]), n = 10, ini = l===4 ? passo*rnd(0,5) : passo*rnd(0,10)*(passo===1000?0:1);
      const k = rnd(1, n-1), ans = ini + k*passo;
      if (l===4) return { t:'opc', pic:D.retaN(ini, passo, n, k, 'pontas'), p:'Que número está na seta?', s:'Que número está na seta?', opts:tres(ans,[ans+passo, ans-passo, ans+2*passo]).map(v=>O(String(v), fmt(v))), ans:String(ans), ok:`${fmt(ans)}.`, dica:`Descubra quanto vale cada pulo: (${fmt(ini+n*passo)} − ${fmt(ini)}) ÷ ${n}.` };
      return { t:'conta', pic:D.retaN(ini, passo, n, k, l===1?'todos':l===2?'alguns':'pontas'), p:'Que número está na seta?', s:`Que número está na seta? Cada pulo vale ${passo}.`, eq:'{?}', ans, ok:`${fmt(ans)}.`, dica:`Cada marca vale ${passo} a mais. Conte as marcas a partir de ${fmt(ini)}.`, ajuda:`cada pulo = ${passo}` };
    } });
  MOD(ano, 'Módulo 2 · Decompor e a reta numerada', [dec3, reta3]);

  /* 3 · Adição e subtração */
  const mental3 = U({ ano, id:'men3', title:'Cálculo mental', bncc:'EF03MA03, EF03MA05', color:'#7c4dff',
    intro:[ { p:'Separar em partes', s:'Para 45 mais 38: 40 mais 30 dá 70. 5 mais 8 dá 13. 70 mais 13 dá 83.', html:`<div class="eqbig">45 + 38 = 70 + 13 = 83</div>` } ],
    gen(l){
      if (l===1){ const a = rnd(2,9), b = rnd(2,9), sub = Math.random()<.5; return sub ? { t:'conta', p:'Fato básico', s:`Quanto é ${a+b} menos ${b}?`, eq:`${a+b} − ${b} = {?}`, ans:a, ok:`${a+b} − ${b} = ${a}.`, dica:`Pense: ${b} mais quanto dá ${a+b}?` } : { t:'conta', p:'Fato básico', s:`Quanto é ${a} mais ${b}?`, eq:`${a} + ${b} = {?}`, ans:a+b, ok:`${a+b}.`, dica:'Complete o 10 primeiro.' }; }
      if (l===2){ const a = 10*rnd(2,9), b = 10*rnd(1,9), op = pick(['+','−']); const [x,y] = op==='−' && b>a ? [b,a] : [a,b];
        return { t:'conta', p:'Com dezenas inteiras', s:`Quanto é ${x} ${op==='+'?'mais':'menos'} ${y}?`, eq:`${x} ${op} ${y} = {?}`, ans:op==='+'?x+y:x-y, ok:`${op==='+'?x+y:x-y}.`, dica:'Faça com as dezenas: como se fosse 4 + 3, mas com zero no fim.' }; }
      const a = rnd(21, 89), b = rnd(11, 59), op = l===3 ? '+' : pick(['+','−']); const [x,y] = op==='−' && b>a ? [b,a] : [a,b];
      return { t:'conta', p:'Calcule de cabeça', s:`Quanto é ${x} ${op==='+'?'mais':'menos'} ${y}?`, eq:`${x} ${op} ${y} = {?}`, ans:op==='+'?x+y:x-y, ok:`${op==='+'?x+y:x-y}.`, dica:op==='+'?'Some as dezenas, depois as unidades, depois junte.':'Tire primeiro as dezenas, depois as unidades.' };
    } });
  const armada3 = U({ ano, id:'arm3', title:'Conta armada', bncc:'EF03MA06', color:'#c62828',
    intro:[
      { p:'Um embaixo do outro', s:'Na conta armada, unidade fica embaixo de unidade, dezena embaixo de dezena. Começamos pela direita.', html:D.armada([248,135],'+') },
      { p:'Vai um', s:'Oito mais cinco dá treze. Escrevo o três e o um vai para as dezenas.', html:`${D.armada([248,135],'+')}<div class="eqbig">= 383</div>` }
    ],
    gen(l){
      const op = l<=2 ? '+' : l===3 ? '−' : pick(['+','−']);
      let a = rnd(l===1?100:150, l===4?4999:899), b = rnd(100, l===4?2999:499);
      if (op==='−' && b>a) [a,b] = [b,a];
      if (l===1){ while ((a%10)+(b%10)>9 || (Math.floor(a/10)%10)+(Math.floor(b/10)%10)>9){ a = rnd(100,499); b = rnd(100,499); } }
      const r = op==='+' ? a+b : a-b;
      return { t:'conta', pic:D.armada([a,b], op), p:'Resolva a conta armada', s:`Quanto é ${a} ${op==='+'?'mais':'menos'} ${b}?`, eq:'= {?}', ans:r, ok:`${a} ${op} ${b} = ${r}.`, dica:op==='+'?'Some coluna por coluna, da direita para a esquerda. Passou de 9? Vai um.':'Subtraia coluna por coluna. Se em cima for menor, empreste uma dezena (ou centena) do vizinho.' };
    } });
  const prob3 = U({ ano, id:'pro3', title:'Problemas de juntar, tirar e comparar', bncc:'EF03MA06', color:'#5d4037',
    intro:[ { p:'Entender antes de calcular', s:'Leia, descubra o que se pede, escolha a conta e confira se a resposta faz sentido.', html:`<div class="ajuda" style="font-size:24px">1. Ler · 2. O que pede? · 3. Qual conta? · 4. Conferir</div>` } ],
    gen(l){
      const n = pick(NOMES), a = rnd(120, l<=2?500:900), b = rnd(40, Math.min(a-10, 400));
      const T = [
        { t:`A escola tem ${a} alunos de manhã e ${b} à tarde. Quantos alunos ao todo?`, e:`${a} + ${b}`, r:a+b },
        { t:`${n} tinha ${a} reais e gastou ${b}. Quanto sobrou?`, e:`${a} − ${b}`, r:a-b },
        { t:`Um livro tem ${a} páginas. ${n} já leu ${b}. Quantas faltam?`, e:`${a} − ${b}`, r:a-b },
        { t:`Na gincana, o time azul fez ${a} pontos e o verde ${b}. Quantos pontos o azul fez a mais?`, e:`${a} − ${b}`, r:a-b },
        { t:`Um ônibus levou ${b} pessoas e outro ${a}. Quantas pessoas viajaram?`, e:`${b} + ${a}`, r:a+b }
      ];
      const P = pick(l===1 ? [T[0],T[1]] : T);
      if (l===2){ const errada = P.e.includes('+') ? P.e.replace('+','−') : P.e.replace('−','+');
        return { t:'opc', p:P.t, s:P.t + ' Qual conta resolve?', opts:shuffle([O(P.e,P.e),O(errada,errada)]), ans:P.e, cls:'txt', ok:`${P.e} = ${P.r}.`, dica:'Juntar é somar. Sobrar, faltar ou "a mais" é subtrair.' }; }
      return { t:'conta', p:P.t, s:P.t, eq:`${P.e} = {?}`, ans:P.r, ok:`${P.e} = ${P.r}.`, dica:'Faça a conta armada no caderno se precisar.' };
    } });
  MOD(ano, 'Módulo 3 · Adição e subtração', [mental3, armada3, prob3]);

  /* 4 · Multiplicação */
  const tab3 = U({ ano, id:'tab3', title:'Tabuadas do 2, 3, 4, 5 e 10', bncc:'EF03MA07', color:'#6a1b9a',
    intro:[
      { p:'Multiplicar é somar parcelas iguais', s:'Quatro vezes três é três mais três mais três mais três: doze.', html:`${D.arranjo(4,3)}<div class="eqbig">4 × 3 = 3+3+3+3 = 12</div>` },
      { p:'A ordem não muda', s:'Três vezes quatro também é doze. Gire o arranjo e veja.', html:`${D.arranjo(3,4)}<div class="eqbig">3 × 4 = 12</div>` }
    ],
    gen(l){
      const t = pick(l===1?[2,5,10]:l===2?[2,3,4,5,10]:[2,3,4,5,10]), k = rnd(1,10);
      if (l===1) return { t:'conta', pic:D.arranjo(Math.min(k,10), t), p:`${k} × ${t}`, s:`Quanto é ${k} vezes ${t}?`, eq:`${k} × ${t} = {?}`, ans:k*t, ok:`${k*t}.`, dica:`Conte de ${t} em ${t}.` };
      if (l===4 && Math.random()<.5) return { t:'conta', p:'Que número falta?', s:`${t} vezes quanto dá ${k*t}?`, eq:`${t} × {?} = ${k*t}`, ans:k, ok:`${t} × ${k} = ${k*t}.`, dica:`Recite a tabuada do ${t} até chegar em ${k*t}.` };
      return { t:'conta', p:`Tabuada do ${t}`, s:`Quanto é ${t} vezes ${k}?`, eq:`${t} × ${k} = {?}`, ans:k*t, ok:`${k*t}.`, dica:`Conte de ${t} em ${t}, ${k} vezes.`, ajuda:l===1?'':'' };
    } });
  const pmul3 = U({ ano, id:'pmu3', title:'Problemas de multiplicação', bncc:'EF03MA07', color:'#4527a0',
    intro:[ { p:'Grupos, fileiras e combinações', s:'Cinco caixas com seis ovos: cinco vezes seis, trinta ovos.', html:`${D.grupos(5,6,'#ffca28')}<div class="eqbig">5 × 6 = 30</div>` } ],
    gen(l){
      const a = rnd(2, l<=2?5:9), b = rnd(3, l<=2?6:10), n = pick(NOMES);
      const T = [
        [`${n} comprou ${a} pacotes com ${b} figurinhas cada. Quantas figurinhas?`, D.grupos(a,Math.min(b,9),'#42a5f5')],
        [`Um teatro tem ${a} fileiras com ${b} cadeiras. Quantas cadeiras?`, D.arranjo(a,b,'#8d6e63')],
        [`Cada carro tem 4 rodas. Quantas rodas têm ${a} carros?`, ''],
        [`${n} tem ${a} camisetas e ${b>5?3:2} bermudas. De quantos jeitos pode se vestir?`, '']
      ];
      let i = l===1 ? rnd(0,1) : rnd(0, l===4?3:2);
      const [txt, pic] = T[i], x = a, y = i===2 ? 4 : i===3 ? (b>5?3:2) : b;
      return { t:'conta', pic:l<=2?pic:'', p:txt, s:txt, eq:`${x} × ${y} = {?}`, ans:x*y, ok:`${x} × ${y} = ${x*y}.`, dica:i===3?'Cada camiseta combina com cada bermuda.':'Grupos iguais: multiplique.' };
    } });
  MOD(ano, 'Módulo 4 · Multiplicação', [tab3, pmul3]);

  /* 5 · Divisão */
  const rep3 = U({ ano, id:'rep3', title:'Repartir igualmente', bncc:'EF03MA08', color:'#00838f',
    intro:[
      { p:'Dividir é repartir em partes iguais', s:'Doze balas para três crianças: cada uma fica com quatro. Doze dividido por três é quatro.', html:`${D.grupos(3,4,'#ec407a')}<div class="eqbig">12 ÷ 3 = 4</div>` },
      { p:'Quantos grupos cabem', s:'Quinze lápis em caixas de cinco: cabem três caixas. Quinze dividido por cinco é três.', html:`${D.grupos(3,5,'#66bb6a')}<div class="eqbig">15 ÷ 5 = 3</div>` }
    ],
    gen(l){
      const d = rnd(2, l===1?4:5), q = rnd(2, l<=2?5:10), tot = d*q, n = pick(NOMES);
      if (l===1) return { t:'conta', pic:D.grupos(d,q,'#ec407a'), p:`${tot} balas divididas igualmente entre ${d} crianças. Quantas cada uma ganhou?`, s:`${tot} balas foram divididas igualmente entre ${d} crianças. Quantas cada uma ganhou?`, eq:`${tot} ÷ ${d} = {?}`, ans:q, ok:`Cada uma ganhou ${q}.`, dica:'Conte as balas de um prato.' };
      if (l===2) return { t:'conta', pic:D.bolinhas(tot,'#66bb6a'), p:`${tot} lápis em caixas de ${q}`, s:`${tot} lápis em caixas com ${q} cada. Quantas caixas?`, eq:`${tot} ÷ ${q} = {?}`, ans:d, ok:`${d} caixas.`, dica:`Separe de ${q} em ${q} e conte os grupos.` };
      if (l===3) return { t:'conta', p:`${tot} ÷ ${d}`, s:`Quanto é ${tot} dividido por ${d}?`, eq:`${tot} ÷ ${d} = {?}`, ans:q, ok:`${d} × ${q} = ${tot}.`, dica:`Qual número vezes ${d} dá ${tot}?` };
      const txt = `${n} quer guardar ${tot} figurinhas em páginas com ${d} cada. Quantas páginas vai usar?`;
      return { t:'conta', p:txt, s:txt, eq:`${tot} ÷ ${d} = {?}`, ans:q, ok:`${q} páginas.`, dica:'Dividir: quantas vezes o grupo cabe no total.' };
    } });
  const metades3 = U({ ano, id:'par3', title:'Metade, terço, quarto e décimo', bncc:'EF03MA09', color:'#ef6c00',
    intro:[
      { p:'Partes iguais de um inteiro', s:'Dividindo a pizza em quatro partes iguais, cada parte é um quarto.', html:`${D.pizza(1,4)}<div class="eqbig">${D.fr(1,4)} = um quarto</div>` },
      { p:'Parte de uma quantidade', s:'A terça parte de doze: divida doze em três grupos iguais, quatro em cada.', html:`${D.grupos(3,4)}<div class="eqbig">12 ÷ 3 = 4</div>` }
    ],
    gen(l){
      const P = [[2,'metade','meio'],[3,'terça parte','terço'],[4,'quarta parte','quarto'],[5,'quinta parte','quinto'],[10,'décima parte','décimo']];
      if (l<=2){ const [d, , nm] = pick(l===1?P.slice(0,3):P);
        return { t:'opc', pic:D.pizza(1, d, '#ff7043'), p:'Que parte está pintada?', s:'A pizza foi dividida em partes iguais. Que parte está pintada?', opts:shuffle(umDe(P.filter(x=>x[0]!==d),2).concat([P.find(x=>x[0]===d)])).map(x=>O(String(x[0]), `${D.fr(1,x[0])}<small>um ${x[2]}</small>`, `um ${x[2]}`)), ans:String(d), ok:`Um ${nm}: 1 de ${d} partes.`, dica:'Conte em quantas partes iguais a pizza foi dividida.' }; }
      const [d, nm] = pick(P), q = rnd(1, l===3?6:10), tot = d*q;
      return { t:'conta', pic:l===3?D.grupos(d, q):'', p:`A ${nm} de ${tot}`, s:`Quanto é a ${nm} de ${tot}?`, eq:`${tot} ÷ ${d} = {?}`, ans:q, ok:`${tot} ÷ ${d} = ${q}.`, dica:`Divida ${tot} em ${d} partes iguais.` };
    } });
  MOD(ano, 'Módulo 5 · Divisão e partes', [rep3, metades3]);

  /* 6 · Sequências e igualdades */
  const seq3 = U({ ano, id:'seq3', title:'Sequências numéricas', bncc:'EF03MA10', color:'#ad1457',
    intro:[ { p:'Achar a regra', s:'Em 5, 15, 25, 35, a regra é mais dez. O próximo é 45.', html:`<div class="eqbig">5 · 15 · 25 · 35 · <b style="color:#e53935">45</b></div>` } ],
    gen(l){
      const p = pick(l===1?[2,5,10]:l===2?[3,4,25,50]:[6,7,9,11,100]), cres = l<3 || Math.random()<.6, a = cres ? rnd(0,50) : rnd(4*p, 4*p+200);
      const s = [0,1,2,3].map(i=>cres?a+i*p:a-i*p), nx = cres?a+4*p:a-4*p;
      if (l===4 && Math.random()<.5){ const i = rnd(1,2); return { t:'conta', p:'Que número falta?', s:'Que número falta na sequência?', eq:s.map((v,k)=>k===i?'{?}':v).join(' · ')+' · '+nx, ans:s[i], ok:`A regra é ${cres?'+':'−'}${p}.`, dica:'Descubra a regra com dois vizinhos que aparecem.' }; }
      return { t:'conta', p:'Qual é o próximo?', s:`${s.join(', ')}. Qual é o próximo número?`, eq:`${s.join(' · ')} · {?}`, ans:nx, ok:`Regra ${cres?'+':'−'}${p}: ${nx}.`, dica:'Faça a conta entre dois números vizinhos para achar a regra.' };
    } });
  const igu3 = U({ ano, id:'igu3', title:'Igualdades e a balança', bncc:'EF03MA11', color:'#1565c0',
    intro:[ { p:'Os dois lados valem o mesmo', s:'A balança está equilibrada: 6 mais 4 vale o mesmo que 7 mais 3. Os dois lados dão dez.', html:`${D.balanca('6 + 4','7 + 3',0)}<div class="eqbig">6 + 4 = 7 + 3</div>` } ],
    gen(l){
      if (l===4){ const a = rnd(2,9), b = rnd(2,9), c = rnd(2,9); const tot = a+b, eq = Math.random()<.5;
        const dir = eq ? `${c} + ${tot-c}` : `${c} + ${tot-c+pick([1,2])}`;
        return { t:'opc', pic:D.balanca(`${a} + ${b}`, dir, 0), p:'A balança fica equilibrada?', s:`${a} mais ${b} é igual a ${dir.replace('+','mais')}?`, opts:[O('sim','Sim, é igual'),O('nao','Não é igual')], ans:eq?'sim':'nao', cls:'txt', ok:eq?'Os dois lados dão o mesmo valor.':'Os valores são diferentes.', dica:'Calcule cada lado separadamente.' }; }
      const a = rnd(2, l===1?9:20), b = rnd(2, l===1?9:20), c = rnd(1, a+b-1), d = a+b-c;
      const pic = D.balanca(`${a} + ${b}`, `${c} + ?`, 0);
      if (l===3){ const m = rnd(2,5), x = rnd(2,6), y = m*x; return { t:'conta', pic:D.balanca(`${m} × ${x}`, `? + ${Math.floor(y/2)}`, 0), p:'Equilibre a balança', s:`${m} vezes ${x} é igual a quanto mais ${Math.floor(y/2)}?`, eq:`${m} × ${x} = {?} + ${Math.floor(y/2)}`, ans:y-Math.floor(y/2), ok:`${y} = ${y-Math.floor(y/2)} + ${Math.floor(y/2)}.`, dica:'Calcule o lado esquerdo e veja quanto falta no direito.' }; }
      return { t:'conta', pic, p:'Equilibre a balança', s:`${a} mais ${b} é igual a ${c} mais quanto?`, eq:`${a} + ${b} = ${c} + {?}`, ans:d, ok:`${a+b} = ${c} + ${d}.`, dica:`O lado esquerdo vale ${a+b}. Quanto falta para ${c} chegar lá?` };
    } });
  MOD(ano, 'Módulo 6 · Sequências e igualdades', [seq3, igu3]);

  /* 7 · Localização e figuras */
  const mapa3 = U({ ano, id:'map3', title:'Mapas e direções', bncc:'EF03MA12', color:'#558b2f',
    intro:[ { p:'Letra e número', s:'No mapa quadriculado, a posição tem uma letra e um número. A escola está em C2.', html:D.malha(5,4,[[2,2,'#ffe082']],{rotulos:true,itens:[{c:2,r:2,svg:'<text x="60" y="90" font-size="80" text-anchor="middle">🏫</text>'}]}) } ],
    gen(l){
      const LUG = [['🏫','escola'],['🏥','hospital'],['🌳','praça'],['🏠','casa'],['⛪','igreja'],['🏪','mercado']];
      const C = 6, R = 5, lug = umDe(LUG, 3).map(([e,n])=>({e,n,c:rnd(0,C-1),r:rnd(0,R-1)}));
      while (lug[1].c===lug[0].c && lug[1].r===lug[0].r) lug[1].c = (lug[1].c+2)%C;
      const t = e => `<text x="60" y="90" font-size="80" text-anchor="middle">${e}</text>`;
      const pic = D.malha(C, R, [], { rotulos:true, itens:lug.map(x=>({c:x.c, r:x.r, svg:t(x.e)})) });
      const cod = x => 'ABCDEF'[x.c] + (R-x.r);
      if (l<=2){ const a = lug[0], ans = cod(a), ops = new Set([ans]); while (ops.size<(l===1?3:4)) ops.add('ABCDEF'[rnd(0,C-1)] + rnd(1,R));
        return { t:'opc', pic, p:`Onde fica ${a.e}?`, s:`Em que quadradinho fica ${a.n==='hospital'||a.n==='mercado'?'o':'a'} ${a.n}?`, opts:shuffle([...ops]).map(x=>O(x,x)), ans, cls:'mini', ok:`${ans}.`, dica:'Leia a letra embaixo e o número do lado.' }; }
      const [a, b] = lug, dx = b.c-a.c, dy = a.r-b.r;
      const txt = [dx?`${Math.abs(dx)} para a ${dx>0?'direita':'esquerda'}`:'', dy?`${Math.abs(dy)} para ${dy>0?'cima':'baixo'}`:''].filter(Boolean).join(' e ');
      const inv = [dx?`${Math.abs(dx)} para a ${dx>0?'esquerda':'direita'}`:'', dy?`${Math.abs(dy)} para ${dy>0?'baixo':'cima'}`:''].filter(Boolean).join(' e ');
      const out = [dx?`${Math.abs(dx)+1} para a ${dx>0?'direita':'esquerda'}`:'', dy?`${Math.abs(dy)} para ${dy>0?'cima':'baixo'}`:`1 para cima`].filter(Boolean).join(' e ');
      if (l===3) return { t:'opc', pic, p:`Como ir de ${a.e} até ${b.e}?`, s:`Como ir de ${a.n==='hospital'||a.n==='mercado'?'o':'a'} ${a.n} até ${b.n==='hospital'||b.n==='mercado'?'o':'a'} ${b.n}?`, opts:shuffle([...new Set([txt, inv, out])]).map(x=>O(x,x)), ans:txt, cls:'txt', ok:txt, dica:'Primeiro conte quantas colunas anda, depois quantas linhas.' };
      return { t:'conta', pic, p:`Quantos quarteirões de ${a.e} até ${b.e}?`, s:`Andando só pelas linhas e colunas, quantos quadradinhos, no mínimo, de ${a.n==='hospital'||a.n==='mercado'?'o':'a'} ${a.n} até ${b.n==='hospital'||b.n==='mercado'?'o':'a'} ${b.n}?`, eq:'{?} quadradinhos', ans:Math.abs(dx)+Math.abs(dy), ok:`${Math.abs(dx)} + ${Math.abs(dy)} = ${Math.abs(dx)+Math.abs(dy)}.`, dica:'Some os passos na horizontal e na vertical.' };
    } });
  const SOLD = { cubo:[6,8,12], paralelepipedo:[6,8,12], piramide:[5,5,8] };
  const sol3 = U({ ano, id:'sol3', title:'Faces, vértices e arestas', bncc:'EF03MA13, EF03MA14', color:'#d81b60',
    intro:[ { p:'As partes de um sólido', s:'O cubo tem 6 faces, que são os quadrados. 12 arestas, que são as linhas onde as faces se encontram. E 8 vértices, que são as pontas.', html:`${D.solido('cubo',180)}<div class="eqbig">6 faces · 12 arestas · 8 vértices</div>` } ],
    gen(l){
      if (l===1){ const s = pick(Object.keys(D.SONOME)), rola = ['esfera','cilindro','cone'].includes(s);
        return { t:'opc', pic:D.solido(s,160), p:'Este sólido rola?', s:`${D.SONOME[s]}: rola ou não rola?`, opts:[O('sim','Rola'),O('nao','Não rola')], ans:rola?'sim':'nao', cls:'txt', ok:rola?'Tem superfície arredondada: rola.':'Só tem faces planas: não rola.', dica:'Se tem parte arredondada, rola.' }; }
      const s = pick(Object.keys(SOLD)), k = l===2 ? 0 : rnd(0,2), nm = ['faces','vértices','arestas'][k];
      const nomeS = s==='piramide' ? 'a pirâmide de base quadrada' : 'o ' + D.SONOME[s];
      return { t:'conta', pic:D.solido(s,170), p:`Quantas ${nm}?`, s:`Quantas ${nm} tem ${nomeS}?`, eq:`{?} ${nm}`, ans:SOLD[s][k], ok:`${nomeS[0].toUpperCase()+nomeS.slice(1)}: ${SOLD[s][0]} faces, ${SOLD[s][1]} vértices, ${SOLD[s][2]} arestas.`, dica:k===0?'Faces são as partes planas.':k===1?'Vértices são as pontas.':'Arestas são as linhas onde duas faces se encontram.' };
    } });
  const cong3 = U({ ano, id:'cng3', title:'Figuras planas e congruência', bncc:'EF03MA15, EF03MA16', color:'#3949ab',
    intro:[ { p:'Figuras congruentes', s:'Duas figuras são congruentes quando têm a mesma forma e o mesmo tamanho, mesmo se estiverem viradas.', html:`<div class="objrow">${D.plana('triangulo','#ffca28',120)}<span style="display:inline-block;transform:rotate(40deg)">${D.plana('triangulo','#ffca28',120)}</span></div>` } ],
    gen(l){
      if (l<=2){ const fs = ['triangulo','quadrado','retangulo','pentagono','hexagono','trapezio','losango'], f = pick(l===1?fs.slice(0,3):fs);
        return { t:'opc', pic:D.plana(f,'#81d4fa',160), p:'Qual é o nome desta figura?', s:'Qual é o nome desta figura?', opts:shuffle(umDe(fs.filter(x=>x!==f),2).concat(f)).map(x=>O(x, D.PLNOME[x])), ans:f, cls:'txt', ok:`${D.PLNOME[f]}: ${D.LADOS[f]} lados.`, dica:'Conte os lados: 3 triângulo, 4 quadriláteros, 5 pentágono, 6 hexágono.' }; }
      const f = pick(['triangulo','retangulo','trapezio','pentagono']), rot = pick([0,90,180,45]);
      const certo = `<span style="display:inline-block;transform:rotate(${rot}deg)">${D.plana(f,'#a5d6a7',70)}</span>`;
      const maior = `<span style="display:inline-block;transform:scale(1.5)">${D.plana(f,'#a5d6a7',70)}</span>`;
      const outro = `<span style="display:inline-block">${D.plana(pick(['quadrado','hexagono','losango']),'#a5d6a7',70)}</span>`;
      return { t:'opc', pic:`<div style="display:inline-block">${D.plana(f,'#a5d6a7',70)}</div>`, p:'Qual é congruente a esta figura?', s:'Qual figura tem a mesma forma e o mesmo tamanho?', opts:shuffle([O('c',certo,'mesma forma e tamanho'),O('m',maior,'maior'),O('o',outro,'outra forma')]), ans:'c', ok:'Mesma forma e mesmo tamanho, só virada.', dica:'Congruente: mesma forma E mesmo tamanho. Virar não muda.' };
    } });
  MOD(ano, 'Módulo 7 · Localização e figuras', [mapa3, sol3, cong3]);

  /* 8 · Medidas */
  const comp3 = U({ ano, id:'cmp3', title:'Metro, centímetro e milímetro', bncc:'EF03MA17, EF03MA19', color:'#00838f',
    intro:[ { p:'Unidades de comprimento', s:'Um metro tem cem centímetros. Um centímetro tem dez milímetros.', html:`<div class="eqbig">1 m = 100 cm · 1 cm = 10 mm</div>${D.regua(10,10)}` } ],
    gen(l){
      if (l===1){ const n = rnd(3,14); return { t:'conta', pic:D.regua(n,15,'#7e57c2'), p:'Quantos centímetros?', s:'Quantos centímetros mede a fita?', eq:'{?} cm', ans:n, ok:`${n} cm.`, dica:'Comece no zero e leia na ponta.' }; }
      if (l===2){ const IT = [['a largura de um caderno','cm'],['a altura de um prédio','m'],['a espessura de uma moeda','mm'],['o comprimento de uma formiga','mm'],['o comprimento da quadra','m'],['o tamanho de um lápis','cm']]; const [o,u] = pick(IT);
        return { t:'opc', p:`Para medir ${o}, uso...`, s:`Qual unidade é melhor para medir ${o}?`, opts:['mm','cm','m'].map(x=>O(x,x)), ans:u, cls:'mini', ok:`Usamos ${u}.`, dica:'Coisas bem pequenas: mm. Médias: cm. Grandes: m.' }; }
      const tp = l===3 ? pick(['m','cm']) : pick(['m','cm','mcm']), a = rnd(1,9), b = rnd(1,99);
      if (tp==='m') return { t:'conta', p:`${a} m = ? cm`, s:`Quantos centímetros têm ${a} metros?`, eq:`${a} m = {?} cm`, ans:a*100, ok:`${a} × 100 = ${a*100}.`, dica:'1 metro = 100 centímetros.' };
      if (tp==='cm') return { t:'conta', p:`${a} cm = ? mm`, s:`Quantos milímetros têm ${a} centímetros?`, eq:`${a} cm = {?} mm`, ans:a*10, ok:`${a} × 10 = ${a*10}.`, dica:'1 centímetro = 10 milímetros.' };
      return { t:'conta', p:`${a} m e ${b} cm = ? cm`, s:`${a} metro${a>1?'s':''} e ${b} centímetros são quantos centímetros?`, eq:`${a} m ${b} cm = {?} cm`, ans:a*100+b, ok:`${a*100} + ${b} = ${a*100+b}.`, dica:'Transforme os metros em centímetros e some.' };
    } });
  const massa3 = U({ ano, id:'mas3', title:'Massa e capacidade', bncc:'EF03MA20', color:'#6d4c41',
    intro:[ { p:'Quilo, grama, litro, mililitro', s:'Um quilograma tem mil gramas. Um litro tem mil mililitros.', html:`<div class="eqbig">1 kg = 1000 g · 1 L = 1000 mL</div>` } ],
    gen(l){
      if (l<=2){ const IT = [['um saco de arroz','kg'],['uma bala','g'],['um balde de água','L'],['uma colher de remédio','mL'],['uma melancia','kg'],['uma xícara de leite','mL'],['uma piscina','L'],['um pão de queijo','g']]; const [o,u] = pick(IT);
        return { t:'opc', p:`Para medir ${o}, uso...`, s:`Qual unidade é melhor para ${o}?`, opts:(l===1?(['kg','g'].includes(u)?['kg','g']:['L','mL']):['kg','g','L','mL']).map(x=>O(x,x)), ans:u, cls:'mini', ok:`${u}.`, dica:'Peso: kg ou g. Líquido: L ou mL. Pouco: g ou mL.' }; }
      const a = rnd(1,5), tp = pick(['kg','L']), meio = l===4 && Math.random()<.5;
      if (meio) return { t:'conta', p:`Meio ${tp==='kg'?'quilo':'litro'} = ?`, s:`Meio ${tp==='kg'?'quilo':'litro'} são quantos ${tp==='kg'?'gramas':'mililitros'}?`, eq:`½ ${tp} = {?} ${tp==='kg'?'g':'mL'}`, ans:500, ok:'A metade de 1000 é 500.', dica:'Metade de 1000.' };
      return { t:'conta', p:`${a} ${tp} = ?`, s:`${a} ${tp==='kg'?'quilos':'litros'} são quantos ${tp==='kg'?'gramas':'mililitros'}?`, eq:`${a} ${tp} = {?} ${tp==='kg'?'g':'mL'}`, ans:a*1000, ok:`${a} × 1000 = ${a*1000}.`, dica:`1 ${tp} = 1000 ${tp==='kg'?'g':'mL'}.` };
    } });
  const hora3 = U({ ano, id:'hor3', title:'Relógio e duração', bncc:'EF03MA22, EF03MA23', color:'#455a64',
    intro:[
      { p:'Os minutos', s:'O ponteiro grande, azul, anda de cinco em cinco minutos a cada número. No quatro, são vinte minutos: duas e vinte.', html:`${D.relogio(2,20)}${D.digital(2,20)}` },
      { p:'Quanto tempo durou', s:'O filme começou às duas horas e terminou às quatro. Durou duas horas.', html:`<div class="objrow">${D.relogio(2,0,140)}<span class="eqbig">→</span>${D.relogio(4,0,140)}</div>` }
    ],
    gen(l){
      if (l<=3){ const h = rnd(1,12), m = l===1 ? pick([0,15,30,45]) : 5*rnd(0,11);
        const f = (hh,mm) => `${hh}:${String(mm).padStart(2,'0')}`, ans = f(h,m);
        const alts = [f(h, (m+15)%60), f(h===12?1:h+1, m), f(m/5||12, h*5%60)];
        const ops = [...new Set([ans, ...alts])].slice(0,3);
        if (l===3) return { t:'conta', pic:D.relogio(h,m), p:'Quantos minutos?', s:'Quantos minutos o ponteiro grande está marcando?', eq:`${h} h {?} min`, ans:m, ok:`${ans}.`, dica:'Cada número do relógio vale 5 minutos. Conte de 5 em 5.' };
        return { t:'opc', pic:D.relogio(h,m), p:'Que horas são?', s:'Que horas o relógio marca?', opts:shuffle(ops).map(x=>O(x,x)), ans, cls:'mini', ok:`${ans}.`, dica:'Pequeno = hora. Grande = minutos, de 5 em 5.' }; }
      const h1 = rnd(7,14), d = rnd(1,4), mm = pick([0,30]);
      return { t:'conta', pic:`<div class="objrow">${D.digital(h1,mm)}<span class="eqbig">→</span>${D.digital(h1+d,mm)}</div>`, p:'Quantas horas durou?', s:`Começou às ${h1} e ${mm?'meia':'zero'}, terminou às ${h1+d} e ${mm?'meia':'zero'}. Quantas horas durou?`, eq:'{?} horas', ans:d, ok:`${h1+d} − ${h1} = ${d} horas.`, dica:'Subtraia a hora de início da hora de fim.' };
    } });
  const din3 = U({ ano, id:'din3', title:'Dinheiro e troco', bncc:'EF03MA24', color:'#2e7d32',
    intro:[ { p:'Reais e centavos', s:'Cem centavos formam um real. Duas moedas de cinquenta centavos valem um real.', html:`${D.dinheiro([0.5,0.5])}<div class="eqbig">50 + 50 = 100 centavos = R$ 1,00</div>` } ],
    gen(l){
      if (l===1){ const vals = Array.from({length:rnd(2,4)}, ()=>pick([0.1,0.25,0.5])), tot = Math.round(vals.reduce((a,b)=>a+b,0)*100);
        return { t:'conta', pic:D.dinheiro(vals), p:'Quantos centavos?', s:'Quantos centavos tem aqui ao todo?', eq:'{?} centavos', ans:tot, ok:`${tot} centavos.`, dica:'Some os valores das moedas.' }; }
      if (l===2){ const vals = [...Array(rnd(1,3)).fill(0).map(()=>pick([2,5,10,20])), ...Array(rnd(1,3)).fill(0).map(()=>1)], tot = vals.reduce((a,b)=>a+b,0);
        return { t:'conta', pic:D.dinheiro(vals.sort((a,b)=>b-a)), p:'Quantos reais?', s:'Quantos reais tem aqui?', eq:'R$ {?}', ans:tot, ok:`R$ ${tot},00.`, dica:'Comece pela cédula maior.' }; }
      const nota = pick([10,20,50]), preco = rnd(2, nota-1);
      if (l===3) return { t:'conta', pic:`<div class="eqbig">🧃 R$ ${preco},00</div>${D.dinheiro([nota])}`, p:'Qual é o troco?', s:`Custa ${preco} reais. Paguei com ${nota}. Qual é o troco?`, eq:`${nota} − ${preco} = {?}`, ans:nota-preco, ok:`Troco de R$ ${nota-preco},00.`, dica:`Conte de ${preco} até ${nota}.` };
      const a = rnd(2,8), b = rnd(2,8), tot = a+b;
      return { t:'conta', pic:`<div class="eqbig">📓 R$ ${a},00 + ✏️ R$ ${b},00</div>${D.dinheiro([20])}`, p:'Comprei os dois. Qual o troco?', s:`O caderno custa ${a} reais e o lápis ${b}. Paguei com 20 reais. Qual é o troco?`, eq:`20 − ${tot} = {?}`, ans:20-tot, ok:`Gastei ${tot}, troco de ${20-tot}.`, dica:'Primeiro some os preços. Depois tire de 20.' };
    } });
  MOD(ano, 'Módulo 8 · Medidas, tempo e dinheiro', [comp3, massa3, hora3, din3]);

  /* 9 · Chance e dados */
  const res3 = U({ ano, id:'res3', title:'Resultados possíveis', bncc:'EF03MA25', color:'#8e24aa',
    intro:[ { p:'Jogar um dado', s:'Um dado tem seis faces: um, dois, três, quatro, cinco e seis. São seis resultados possíveis.', html:`<div class="objrow">${[1,2,3,4,5,6].map(n=>D.dado(n,70)).join('')}</div>` } ],
    gen(l){
      if (l===1) return { t:'conta', pic:`<div class="objrow">${D.dado(rnd(1,6),110)}</div>`, p:'Quantos resultados um dado pode dar?', s:'Jogando um dado, quantos resultados diferentes podem sair?', eq:'{?} resultados', ans:6, ok:'1, 2, 3, 4, 5 ou 6: seis resultados.', dica:'Conte as faces do dado.' };
      if (l===2){ const ev = pick([['par',3,'2, 4 e 6'],['ímpar',3,'1, 3 e 5'],['maior que 4',2,'5 e 6'],['menor que 3',2,'1 e 2'],['maior que 2',4,'3, 4, 5 e 6']]);
        return { t:'conta', pic:`<div class="objrow">${[1,2,3,4,5,6].map(n=>D.dado(n,60)).join('')}</div>`, p:`Quantos resultados dão número ${ev[0]}?`, s:`Jogando um dado, quantos resultados dão número ${ev[0]}?`, eq:'{?}', ans:ev[1], ok:`${ev[2]}.`, dica:'Olhe cada face e conte as que servem.' }; }
      if (l===3){ const ev = pick([['sair 7','imp'],['sair um número menor que 7','cer'],['sair 6','tal'],['sair número par','tal'],['sair 0','imp']]);
        const NM = { cer:'Certo', tal:'Possível', imp:'Impossível' };
        return { t:'opc', pic:D.dado(rnd(1,6),110), p:`Jogando um dado: ${ev[0]} é...`, s:`Jogando um dado, ${ev[0]} é certo, possível ou impossível?`, opts:Object.keys(NM).map(k=>O(k, NM[k])), ans:ev[1], cls:'txt', ok:`${NM[ev[1]]}.`, dica:'O dado tem só os números de 1 a 6.' }; }
      return { t:'conta', pic:`<div class="objrow">${D.moedaCK('cara')}${D.moedaCK('coroa')}</div>`, p:'Duas moedas: quantos resultados?', s:'Jogando duas moedas, quantos resultados diferentes podem sair? Cara e cara, cara e coroa, coroa e cara, coroa e coroa.', eq:'{?} resultados', ans:4, ok:'CC, CK, KC, KK: quatro resultados.', dica:'Para cada resultado da primeira moeda, a segunda pode dar 2.' };
    } });
  const graf3 = U({ ano, id:'gra3', title:'Tabelas e gráficos', bncc:'EF03MA26, EF03MA27, EF03MA28', color:'#f4511e',
    intro:[ { p:'Tabela de dupla entrada', s:'Esta tabela mostra meninos e meninas de cada turma. Cruze a linha com a coluna para achar o número.', html:D.tabela(['Turma','Meninas','Meninos'],[['3º A',12,10],['3º B',9,14]]) } ],
    gen(l){
      const T = ['3º A','3º B','3º C'], ms = T.map(()=>rnd(6,16)), hs = T.map(()=>rnd(6,16));
      if (l<=2){ const i = rnd(0,2), g = l===1 ? 'Meninas' : pick(['Meninas','Meninos']), v = g==='Meninas'?ms[i]:hs[i];
        return { t:'conta', pic:D.tabela(['Turma','Meninas','Meninos'], T.map((t,k)=>[t,ms[k],hs[k]])), p:`${g} no ${T[i]}?`, s:`Quantas ${g.toLowerCase()==='meninas'?'meninas':'meninos'} tem o ${T[i]}?`, eq:'{?}', ans:v, ok:`${v}.`, dica:'Ache a linha da turma e a coluna certa. O número fica no cruzamento.' }; }
      const MAT = [['📕','português'],['📗','ciências'],['📘','matemática'],['🎨','artes']], vs = MAT.map(()=>2*rnd(2,10));
      const pic = D.barras(MAT.map((m,i)=>[m[0], vs[i]]), { passo:2 });
      if (l===3){ const i = rnd(0,3); return { t:'conta', pic, p:`Quantos votos teve ${MAT[i][0]}?`, s:`No gráfico da matéria preferida, quantos votos teve ${MAT[i][1]}?`, eq:'{?}', ans:vs[i], ok:`${vs[i]}.`, dica:'Cada linha do gráfico vale 2.' }; }
      const tot = vs.reduce((a,b)=>a+b,0);
      return { t:'conta', pic, p:'Quantos alunos votaram?', s:'Quantos alunos votaram ao todo?', eq:`${vs.join(' + ')} = {?}`, ans:tot, ok:`${tot}.`, dica:'Some todas as barras.' };
    } });
  MOD(ano, 'Módulo 9 · Chance, tabelas e gráficos', [res3, graf3]);
});

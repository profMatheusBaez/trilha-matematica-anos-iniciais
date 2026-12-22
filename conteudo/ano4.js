/* =====================================================================
   4º ANO · 9 módulos (BNCC EF04MA01 a EF04MA28)
   ===================================================================== */
window.TRILHA_CONTEUDO.push(api => {
  const { U, MOD, rnd, pick, shuffle, D } = api;
  const ano = 4;
  const O = (v, h, a) => ({ v, h, a });
  const umDe = (arr, n) => shuffle(arr.slice()).slice(0, n);
  const NOMES = ['Bia','Léo','Ana','Davi','Lia','Caio','Nina','Théo','Rafa','Malu'];
  const fmt = n => n.toLocaleString('pt-BR');
  const dec = (n, k=1) => n.toFixed(k).replace('.', ',');
  const tres = (ans, alts) => { const s = new Set([ans]); for (const a of shuffle(alts)) if (s.size<3 && a!==ans && a>=0) s.add(a); let k=2; while (s.size<3) s.add(ans+k++); return shuffle([...s]); };

  /* 1 · Números até 100 000 */
  const dm4 = U({ ano, id:'dmi4', title:'Dezenas de milhar', bncc:'EF04MA01, EF04MA02', color:'#3949ab',
    intro:[ { p:'Cinco ordens', s:'Quarenta e dois mil, setecentos e cinquenta e três. No quadro: 4 dezenas de milhar, 2 unidades de milhar, 7 centenas, 5 dezenas e 3 unidades.', html:D.ordens(42753,5) } ],
    gen(l){
      const n = rnd(10000, 99999);
      if (l===1) return { t:'conta', pic:D.ordens(n,5), p:'Que número está no quadro?', s:'Leia o quadro de ordens. Que número é?', eq:'= {?}', ans:n, ok:fmt(n), dica:'Leia da esquerda: dezena de milhar, unidade de milhar, centena, dezena, unidade.' };
      let k = rnd(0,4); while (Math.floor(n/10**k)%10===0) k = (k+1)%5; const d = Math.floor(n/10**k)%10, val = d*10**k;
      if (l===2) return { t:'opc', pic:`<div class="eqbig">${String(n).split('').map((c,i)=>i===4-k?`<u style="color:#e53935">${c}</u>`:c).join('')}</div>`, p:'Quanto vale o algarismo vermelho?', s:'Quanto vale o algarismo sublinhado?', opts:tres(val,[d, d*10**((k+1)%5), d*10**((k+4)%5)]).map(v=>O(String(v), fmt(v))), ans:String(val), ok:`Vale ${fmt(val)}.`, dica:'Posição da direita para a esquerda: U, D, C, UM, DM.' };
      if (l===3){ const p = [10000,1000,100,10,1].map(x=>Math.floor(n/x)%10*x), i = rnd(0,4); return { t:'conta', p:'Complete a decomposição', s:`${n} é igual a quanto?`, eq:`${fmt(n)} = ${p.map((v,j)=>j===i?'{?}':fmt(v)).join(' + ')}`, ans:p[i], ok:p.map(fmt).join(' + '), dica:'Cada algarismo vale conforme a posição.' }; }
      const ant = Math.random()<.5, k2 = pick([1000,10000,100]);
      if (ant && n<k2) return { t:'conta', p:`+ ${k2}`, s:`Quanto é ${n} mais ${k2}?`, eq:`${fmt(n)} + ${fmt(k2)} = {?}`, ans:n+k2, ok:fmt(n+k2), dica:'Só muda a ordem do número somado.' };
      return { t:'conta', p:`${ant?'−':'+'} ${fmt(k2)}`, s:`Quanto é ${n} ${ant?'menos':'mais'} ${k2}?`, eq:`${fmt(n)} ${ant?'−':'+'} ${fmt(k2)} = {?}`, ans:ant?n-k2:n+k2, ok:fmt(ant?n-k2:n+k2), dica:'Mexa só na ordem certa (às vezes vai um ou empresta).' };
    } });
  const arr4 = U({ ano, id:'arr4', title:'Comparar e arredondar', bncc:'EF04MA01', color:'#ef6c00',
    intro:[ { p:'Arredondar', s:'Para arredondar 3.470 para a centena mais próxima, veja a dezena: sete é cinco ou mais, então sobe para 3.500.', html:`${D.retaN(3400,10,10,7,'pontas',fmt)}<div class="eqbig">3.470 ≈ 3.500</div>` } ],
    gen(l){
      if (l===1){ const a = rnd(10000,99999); let b = rnd(10000,99999); if (a===b) b++; const q = pick(['maior','menor']), ans = q==='maior'?Math.max(a,b):Math.min(a,b);
        return { t:'opc', p:`Qual é o <em>${q}</em>?`, s:`Qual é o ${q}: ${a} ou ${b}?`, opts:[O(String(a),fmt(a)),O(String(b),fmt(b))], ans:String(ans), ok:`${fmt(ans)}.`, dica:'Compare da esquerda para a direita.' }; }
      const base = l===2 ? 10 : l===3 ? 100 : 1000, n = rnd(base*10+1, base*1000-1);
      const ans = Math.round(n/base)*base;
      return { t:'opc', p:`Arredonde ${fmt(n)} para a ${base===10?'dezena':base===100?'centena':'unidade de milhar'} mais próxima`, s:`Arredonde ${n} para a ${base===10?'dezena':base===100?'centena':'unidade de milhar'} mais próxima.`, opts:tres(ans,[ans-base, ans+base, Math.floor(n/base)*base===ans?ans+base:ans-base]).map(v=>O(String(v), fmt(v))), ans:String(ans), ok:`${fmt(ans)}.`, dica:'Olhe o algarismo logo à direita: 5 ou mais sobe, menos de 5 fica.' };
    } });
  MOD(ano, 'Módulo 1 · Números até 100 000', [dm4, arr4]);

  /* 2 · Adição e subtração */
  const arm4 = U({ ano, id:'arm4', title:'Adição e subtração armadas', bncc:'EF04MA03', color:'#c62828',
    intro:[ { p:'Conta armada com números grandes', s:'Unidade embaixo de unidade. Comece pela direita. Na subtração, se em cima for menor, empreste do vizinho.', html:D.armada([5302,1847],'−') } ],
    gen(l){
      const op = l===1 ? '+' : l===2 ? '−' : pick(['+','−']);
      let a = rnd(l<=2?1000:10000, l<=2?9999:59999), b = rnd(1000, l<=2?4999:39999);
      if (op==='−' && b>a) [a,b] = [b,a];
      if (l===4 && op==='−'){ a = 1000*rnd(2,9); b = rnd(101, a-1); }
      const r = op==='+' ? a+b : a-b;
      return { t:'conta', pic:D.armada([a,b],op), p:'Resolva', s:`Quanto é ${a} ${op==='+'?'mais':'menos'} ${b}?`, eq:'= {?}', ans:r, ok:`${fmt(a)} ${op} ${fmt(b)} = ${fmt(r)}.`, dica:op==='+'?'Some coluna por coluna, da direita para a esquerda.':'Empreste do vizinho quando o de cima for menor. Com zeros, empreste de mais longe.' };
    } });
  const est4 = U({ ano, id:'est4', title:'Estimar e resolver problemas', bncc:'EF04MA03, EF04MA04, EF04MA05', color:'#5d4037',
    intro:[ { p:'Estimar antes de calcular', s:'498 mais 305 dá mais ou menos 500 mais 300: uns 800. Estimar ajuda a conferir a resposta.', html:`<div class="eqbig">498 + 305 ≈ 500 + 300 = 800</div>` } ],
    gen(l){
      if (l<=2){ const a = rnd(110,899), b = rnd(110,899), op = l===1?'+':pick(['+','−']); const [x,y] = op==='−'&&b>a?[b,a]:[a,b]; const r = op==='+'?x+y:x-y, est = Math.round(r/100)*100;
        return { t:'opc', p:`Quanto dá mais ou menos ${x} ${op} ${y}?`, s:`Sem fazer a conta exata, ${x} ${op==='+'?'mais':'menos'} ${y} dá mais ou menos quanto?`, opts:tres(est,[est+200, est-200, est+400]).map(v=>O(String(v), `≈ ${fmt(v)}`)), ans:String(est), ok:`${x} ${op} ${y} = ${r}, perto de ${est}.`, dica:'Arredonde cada número para a centena e calcule.' }; }
      const n = pick(NOMES), a = rnd(1200, 9800), b = rnd(300, a-100);
      const T = [[`Uma escola arrecadou ${fmt(a)} latinhas em março e ${fmt(b)} em abril. Quantas ao todo?`, '+'],
                 [`Uma cidade tem ${fmt(a)} habitantes. ${fmt(b)} são crianças. Quantos não são crianças?`, '−'],
                 [`${n} quer juntar ${fmt(a)} reais para uma bicicleta e já tem ${fmt(b)}. Quanto falta?`, '−']];
      const [t, op] = pick(T), r = op==='+'?a+b:a-b;
      if (l===3) return { t:'conta', p:t, s:t, eq:`${fmt(a)} ${op} ${fmt(b)} = {?}`, ans:r, ok:fmt(r), dica:'Arme a conta no caderno.' };
      const x = rnd(100,999), y = rnd(100, 999);
      return { t:'conta', p:'Use a operação inversa', s:`Que número somado com ${y} dá ${x+y}?`, eq:`{?} + ${y} = ${x+y}`, ans:x, ok:`${x+y} − ${y} = ${x}.`, dica:'A subtração desfaz a adição.' };
    } });
  MOD(ano, 'Módulo 2 · Adição e subtração', [arm4, est4]);

  /* 3 · Multiplicação */
  const tab4 = U({ ano, id:'tab4', title:'Tabuadas do 6 ao 9', bncc:'EF04MA06', color:'#6a1b9a',
    intro:[ { p:'Use o que você já sabe', s:'Seis vezes sete é cinco vezes sete, que é trinta e cinco, mais um sete: quarenta e dois.', html:`<div class="eqbig">6 × 7 = 5 × 7 + 7 = 42</div>${D.arranjo(6,7)}` } ],
    gen(l){
      const t = pick(l===1?[6]:l===2?[6,7]:[6,7,8,9]), k = rnd(2,10);
      if (l===4 && Math.random()<.5) return { t:'conta', p:'Que número falta?', s:`${t} vezes quanto dá ${t*k}?`, eq:`${t} × {?} = ${t*k}`, ans:k, ok:`${t} × ${k} = ${t*k}.`, dica:'A divisão desfaz a multiplicação.' };
      return { t:'conta', pic:l===1?D.arranjo(t,k):'', p:`${t} × ${k}`, s:`Quanto é ${t} vezes ${k}?`, eq:`${t} × ${k} = {?}`, ans:t*k, ok:`${t*k}.`, dica:`${t-1} × ${k} = ${(t-1)*k}, e mais ${k}.` };
    } });
  const mul4 = U({ ano, id:'mul4', title:'Multiplicar números maiores', bncc:'EF04MA06, EF04MA07', color:'#4527a0',
    intro:[
      { p:'Vezes 10 e vezes 100', s:'Multiplicar por dez acrescenta um zero. Por cem, dois zeros. 23 vezes 10 é 230.', html:`<div class="eqbig">23 × 10 = 230 · 23 × 100 = 2.300</div>` },
      { p:'Separar em partes', s:'Para 24 vezes 3: 20 vezes 3 é 60, 4 vezes 3 é 12. 60 mais 12 é 72.', html:`<div class="eqbig">24 × 3 = 60 + 12 = 72</div>` }
    ],
    gen(l){
      if (l===1){ const a = rnd(2,99), k = pick([10,100,1000]); return { t:'conta', p:`× ${fmt(k)}`, s:`Quanto é ${a} vezes ${k}?`, eq:`${a} × ${fmt(k)} = {?}`, ans:a*k, ok:fmt(a*k), dica:`Acrescente ${String(k).length-1} zero${k>10?'s':''}.` }; }
      if (l===2){ const a = rnd(11,49), b = rnd(2,9), d = Math.floor(a/10)*10, u = a%10; return { t:'conta', p:`${a} × ${b}`, s:`Quanto é ${a} vezes ${b}?`, eq:`${a} × ${b} = {?}`, ans:a*b, ajuda:`${d} × ${b} = ${d*b} · ${u} × ${b} = ${u*b}`, ok:`${d*b} + ${u*b} = ${a*b}.`, dica:`Separe ${a} em ${d} + ${u}.` }; }
      if (l===3){ const a = rnd(101,499), b = rnd(2,9); return { t:'conta', pic:D.armada([a,b],'×'), p:'Conta armada', s:`Quanto é ${a} vezes ${b}?`, eq:'= {?}', ans:a*b, ok:fmt(a*b), dica:'Multiplique unidade, dezena e centena pelo número de baixo, levando o "vai um".' }; }
      const a = rnd(11,39), b = rnd(11,25); return { t:'conta', pic:D.armada([a,b],'×'), p:'Dois algarismos', s:`Quanto é ${a} vezes ${b}?`, eq:'= {?}', ans:a*b, ajuda:`${a} × ${b%10} + ${a} × ${b-b%10}`, ok:`${a} × ${b} = ${a*b}.`, dica:`Faça ${a} × ${b%10} = ${a*(b%10)} e ${a} × ${b-b%10} = ${a*(b-b%10)}, depois some.` };
    } });
  const comb4 = U({ ano, id:'cmb4', title:'Problemas e combinações', bncc:'EF04MA06, EF04MA08', color:'#7b1fa2',
    intro:[ { p:'Quantas combinações', s:'Com 3 sabores de sorvete e 2 tipos de casquinha, dá para fazer 3 vezes 2: seis sorvetes diferentes.', html:D.tabela(['','🍦 casquinha','🥣 copinho'],[['🍓','🍓🍦','🍓🥣'],['🍫','🍫🍦','🍫🥣'],['🍋','🍋🍦','🍋🥣']]) } ],
    gen(l){
      const n = pick(NOMES), a = rnd(2,6), b = rnd(2,5);
      const T = [
        [`Uma lanchonete tem ${a} tipos de pão e ${b} recheios. Quantos sanduíches diferentes?`, a, b],
        [`${n} tem ${a} blusas e ${b} saias. Quantos jeitos de se vestir?`, a, b],
        [`Cada caixa tem ${a*6} lápis. Quantos lápis em ${b} caixas?`, a*6, b],
        [`Um ônibus leva ${a*10+4} pessoas. Quantas pessoas em ${b} ônibus?`, a*10+4, b]
      ];
      const [t, x, y] = pick(l<=2 ? T.slice(0,2) : T);
      return { t:'conta', pic:l===1?D.tabela([''].concat(Array.from({length:y},(_,i)=>String(i+1))), Array.from({length:x},(_,i)=>[String.fromCharCode(65+i), ...Array(y).fill('✔')])):'', p:t, s:t, eq:`${x} × ${y} = {?}`, ans:x*y, ok:`${x} × ${y} = ${x*y}.`, dica:'Cada opção do primeiro grupo combina com cada uma do segundo: multiplique.' };
    } });
  MOD(ano, 'Módulo 3 · Multiplicação', [tab4, mul4, comb4]);

  /* 4 · Divisão */
  const div4 = U({ ano, id:'div4', title:'Divisão com resto', bncc:'EF04MA07', color:'#00838f',
    intro:[ { p:'Quando sobra', s:'Catorze balas para quatro crianças: cada uma ganha três e sobram duas. O quociente é três e o resto é dois.', html:`${D.grupos(4,3,'#ec407a')}${D.bolinhas(2,'#ec407a')}<div class="eqbig">14 ÷ 4 = 3, resto 2</div>` } ],
    gen(l){
      const d = rnd(2, l===1?5:9), q = rnd(2, l<=2?9:20), r = l===1 ? 0 : rnd(0, d-1), n = d*q+r;
      if (l<=2) return { t:'conta', p:`${n} ÷ ${d}`, s:`Quanto é ${n} dividido por ${d}? Diga o quociente.`, eq:`${n} ÷ ${d} = {?}${r?` (resto ${r})`:''}`, ans:q, ok:`${d} × ${q} = ${d*q}${r?`, sobram ${r}`:''}.`, dica:`Qual número vezes ${d} chega mais perto de ${n} sem passar?` };
      if (l===3) return { t:'conta', p:`Qual é o resto de ${n} ÷ ${d}?`, s:`Dividindo ${n} por ${d}, quanto sobra?`, eq:`${n} ÷ ${d} = ${q}, resto {?}`, ans:r, ok:`${d} × ${q} = ${d*q}, e ${n} − ${d*q} = ${r}.`, dica:`Calcule ${d} × ${q} e veja quanto falta para ${n}.` };
      const N = rnd(100, 600), D2 = pick([2,3,4,5]), Q = Math.floor(N/D2);
      return { t:'conta', pic:`<div class="eqbig">${N} ÷ ${D2}</div>`, p:'Divida', s:`Quanto é ${N} dividido por ${D2}? Diga o quociente.`, eq:`${N} ÷ ${D2} = {?}${N%D2?` (resto ${N%D2})`:''}`, ans:Q, ok:`${D2} × ${Q} = ${D2*Q}.`, dica:'Divida as centenas, depois as dezenas, depois as unidades.' };
    } });
  const pdiv4 = U({ ano, id:'pdv4', title:'Problemas de divisão', bncc:'EF04MA07', color:'#00695c',
    intro:[ { p:'Repartir ou agrupar', s:'Repartir: 30 figurinhas para 5 amigos, 6 para cada. Agrupar: 30 figurinhas em pacotes de 5, 6 pacotes.', html:`<div class="eqbig">30 ÷ 5 = 6</div>` } ],
    gen(l){
      const n = pick(NOMES), d = rnd(3,9), q = rnd(3,12), tot = d*q;
      if (l===4){ const r = rnd(1,d-1), N = tot + r; const t = `${N} alunos vão de van. Cada van leva ${d}. Quantas vans são necessárias?`;
        return { t:'conta', p:t, s:t, eq:'{?} vans', ans:q+1, ok:`${N} ÷ ${d} = ${q}, resto ${r}: precisa de mais uma van, total ${q+1}.`, dica:'Se sobra gente, precisa de mais uma van!' }; }
      const T = [`${n} vai repartir ${tot} balas entre ${d} amigos. Quantas para cada?`, `${tot} ovos em caixas de ${d}. Quantas caixas?`, `Um livro de ${tot} páginas será lido em ${d} dias iguais. Quantas páginas por dia?`];
      const t = pick(l===1?T.slice(0,1):T);
      return { t:'conta', pic:l===1?D.grupos(d,Math.min(q,9),'#ec407a'):'', p:t, s:t, eq:`${tot} ÷ ${t.includes('caixas de')?d:d} = {?}`, ans:q, ok:`${tot} ÷ ${d} = ${q}.`, dica:`Qual número vezes ${d} dá ${tot}?` };
    } });
  MOD(ano, 'Módulo 4 · Divisão', [div4, pdiv4]);

  /* 5 · Frações e decimais */
  const fr4 = U({ ano, id:'fra4', title:'Frações unitárias', bncc:'EF04MA09', color:'#ef6c00',
    intro:[
      { p:'Um pedaço de vários iguais', s:'Uma barra dividida em cinco partes iguais. Uma parte é um quinto: um sobre cinco.', html:`${D.barraFr(1,5)}<div class="eqbig">${D.fr(1,5)}</div>` },
      { p:'Mais partes, pedaços menores', s:'Um meio é maior que um quarto. Quanto mais partes, menor fica cada pedaço.', html:`${D.barraFr(1,2)}${D.barraFr(1,4)}` }
    ],
    gen(l){
      const DS = [2,3,4,5,10], d = pick(DS);
      if (l===1) return { t:'opc', pic:D.barraFr(1,d), p:'Que fração está pintada?', s:'Que fração da barra está pintada?', opts:shuffle(umDe(DS.filter(x=>x!==d),2).concat(d)).map(x=>O(String(x), D.fr(1,x))), ans:String(d), ok:`Um de ${d} pedaços: 1/${d}.`, dica:'Conte em quantas partes iguais a barra foi dividida.' };
      if (l===2){ const n = rnd(1,d-1)||1; return { t:'opc', pic:D.pizza(n,d), p:'Que fração está pintada?', s:'Que fração da pizza está pintada?', opts:shuffle([[n,d],[d-n||1,d],[n,d+1]].map(([a,b])=>O(`${a}/${b}`, D.fr(a,b)))), ans:`${n}/${d}`, ok:`${n} de ${d} partes.`, dica:'Em cima: partes pintadas. Embaixo: total de partes.' }; }
      if (l===3){ const [a,b] = umDe(DS,2); const maior = Math.min(a,b);
        return { t:'opc', pic:`${D.barraFr(1,a)}${D.barraFr(1,b)}`, p:'Qual fração é <em>maior</em>?', s:`Qual é maior: um sobre ${a} ou um sobre ${b}?`, opts:[O(String(a),D.fr(1,a)),O(String(b),D.fr(1,b))], ans:String(maior), ok:`1/${maior} é maior: são menos partes, pedaços maiores.`, dica:'Com o mesmo 1 em cima, quanto menor o número de baixo, maior o pedaço.' }; }
      const q = rnd(2,10), tot = d*q;
      return { t:'conta', p:`${D.fr(1,d)} de ${tot}`, s:`Quanto é um sobre ${d} de ${tot}?`, eq:`${tot} ÷ ${d} = {?}`, ans:q, ok:`${tot} ÷ ${d} = ${q}.`, dica:`Para achar 1/${d}, divida por ${d}.` };
    } });
  const dec4 = U({ ano, id:'dec4', title:'Décimos e centésimos', bncc:'EF04MA10', color:'#0277bd',
    intro:[
      { p:'Décimo', s:'Dividindo um inteiro em dez partes, cada parte é um décimo: zero vírgula um.', html:`${D.barraFr(3,10)}<div class="eqbig">3/10 = 0,3</div>` },
      { p:'No dinheiro', s:'Um real tem cem centavos. Cinquenta centavos é meio real: zero vírgula cinquenta.', html:`${D.dinheiro([0.5,0.25,0.1])}<div class="eqbig">R$ 0,85</div>` }
    ],
    gen(l){
      if (l===1){ const n = rnd(1,9); return { t:'opc', pic:D.barraFr(n,10), p:'Quanto está pintado?', s:'Quantos décimos da barra estão pintados?', opts:tres(n,[10-n, n+1, n-1].filter(x=>x>0&&x<10)).map(x=>O(dec(x/10), dec(x/10))), ans:dec(n/10), ok:`${n} décimos = ${dec(n/10)}.`, dica:'Cada parte é 0,1. Conte as partes pintadas.' }; }
      if (l===2){ const n = rnd(1,9); return { t:'conta', virgula:true, p:`${n}/10 em número decimal`, s:`Como se escreve ${n} décimos com vírgula?`, eq:`${D.fr(n,10)} = {?}`, ans:dec(n/10), ok:`${dec(n/10)}.`, dica:'Um décimo é 0,1. Use a tecla da vírgula.' }; }
      if (l===3){ const vals = Array.from({length:rnd(2,4)},()=>pick([0.1,0.25,0.5,1])), tot = vals.reduce((a,b)=>a+b,0);
        return { t:'conta', virgula:true, pic:D.dinheiro(vals), p:'Quantos reais? (use vírgula)', s:'Quantos reais tem aqui? Escreva com vírgula.', eq:'R$ {?}', ans:dec(tot,2), ok:D.reais(tot), dica:'50 centavos = 0,50. 25 centavos = 0,25. 10 centavos = 0,10.' }; }
      const a = rnd(1,9)/10, b = rnd(1,9)/10; let x = a, y = b; if (x===y) y = (y*10%9+1)/10;
      const q = pick(['maior','menor']), ans = q==='maior'?Math.max(x,y):Math.min(x,y);
      return { t:'opc', p:`Qual é o <em>${q}</em>?`, s:`Qual é o ${q}: ${dec(x)} ou ${dec(y)}?`, opts:[O(dec(x),dec(x)),O(dec(y),dec(y))], ans:dec(ans), ok:`${dec(ans)}.`, dica:'Compare os décimos: o algarismo depois da vírgula.' };
    } });
  MOD(ano, 'Módulo 5 · Frações e decimais', [fr4, dec4]);

  /* 6 · Regularidades e igualdades */
  const mult4 = U({ ano, id:'mlt4', title:'Múltiplos e sequências', bncc:'EF04MA11', color:'#ad1457',
    intro:[ { p:'Múltiplos', s:'Os múltiplos de 4 são os resultados da tabuada do 4: zero, quatro, oito, doze, dezesseis...', html:`<div class="eqbig">0 · 4 · 8 · 12 · 16 · 20</div>` } ],
    gen(l){
      const m = pick(l===1?[2,5,10]:[3,4,6,7,8,9]);
      if (l<=2){ const a = m*rnd(1,8), seq = [0,1,2,3].map(i=>a+i*m); return { t:'conta', p:`Múltiplos de ${m}: qual o próximo?`, s:`${seq.join(', ')}. Qual é o próximo múltiplo de ${m}?`, eq:`${seq.join(' · ')} · {?}`, ans:a+4*m, ok:`${a+4*m}.`, dica:`Some ${m}.` }; }
      const certo = m*rnd(2,12), ops = tres(certo,[certo+1, certo-1, certo+2]);
      return { t:'opc', p:`Qual é múltiplo de <em>${m}</em>?`, s:`Qual destes números é múltiplo de ${m}?`, opts:ops.map(v=>O(String(v),v)), ans:String(certo), ok:`${certo} = ${m} × ${certo/m}.`, dica:`Múltiplo de ${m} está na tabuada do ${m}.` };
    } });
  const inv4 = U({ ano, id:'inv4', title:'Operações inversas e igualdades', bncc:'EF04MA12, EF04MA13, EF04MA14, EF04MA15', color:'#1565c0',
    intro:[
      { p:'Desfazer a conta', s:'A subtração desfaz a adição. A divisão desfaz a multiplicação. Se 6 vezes 8 é 48, então 48 dividido por 8 é 6.', html:`<div class="eqbig">6 × 8 = 48 ⇄ 48 ÷ 8 = 6</div>` },
      { p:'Igualdade', s:'Numa igualdade, os dois lados valem o mesmo. Se somar o mesmo número nos dois lados, continua igual.', html:D.balanca('3 × 4','10 + 2',0) }
    ],
    gen(l){
      if (l===1){ const a = rnd(20,90), b = rnd(10,50); return { t:'conta', p:'Descubra o número', s:`Que número mais ${b} dá ${a+b}?`, eq:`{?} + ${b} = ${a+b}`, ans:a, ok:`${a+b} − ${b} = ${a}.`, dica:'Use a subtração.' }; }
      if (l===2){ const a = rnd(2,9), b = rnd(2,9); return { t:'conta', p:'Descubra o número', s:`Que número vezes ${b} dá ${a*b}?`, eq:`{?} × ${b} = ${a*b}`, ans:a, ok:`${a*b} ÷ ${b} = ${a}.`, dica:'Use a divisão.' }; }
      const a = rnd(2,9), b = rnd(2,9), tot = a*b, c = rnd(2, Math.min(9, tot-1));
      if (l===3) return { t:'conta', pic:D.balanca(`${a} × ${b}`, `${c} + ?`, 0), p:'Equilibre', s:`${a} vezes ${b} é igual a ${c} mais quanto?`, eq:`${a} × ${b} = ${c} + {?}`, ans:tot-c, ok:`${tot} = ${c} + ${tot-c}.`, dica:'Calcule o lado esquerdo primeiro.' };
      const k = rnd(2,9); return { t:'conta', p:'Some o mesmo nos dois lados', s:`Se ${a} mais ${b} é igual a ${a+b}, então ${a} mais ${b} mais ${k} é igual a ${a+b} mais quanto?`, eq:`${a} + ${b} + ${k} = ${a+b} + {?}`, ans:k, ok:`O mesmo ${k} nos dois lados mantém a igualdade.`, dica:'O que se faz de um lado, faz-se do outro.' };
    } });
  MOD(ano, 'Módulo 6 · Regularidades e igualdades', [mult4, inv4]);

  /* 7 · Localização e figuras */
  // vértice à esquerda nos agudos e no meio nos obtusos, para o lado inclinado nunca sair do desenho
  const ang = (g, cor='#42a5f5') => { const a = g*Math.PI/180, x = g>95 ? 105 : 22, r = 78, px = k => (x+k*Math.cos(a)).toFixed(1), py = k => (100-k*Math.sin(a)).toFixed(1);
    return `<svg class="dsn" viewBox="0 0 200 120" style="width:calc(160px*var(--z))"><path d="M${px(r)} ${py(r)}L${x} 100H${Math.min(x+r+20,190)}" fill="none" stroke="#163040" stroke-width="6" stroke-linecap="round" stroke-linejoin="round"/>${g===90?`<path d="M${x} 78h22v22" fill="none" stroke="#e53935" stroke-width="4"/>`:`<path d="M${x+36} 100A36 36 0 0 0 ${px(36)} ${py(36)}" fill="none" stroke="${cor}" stroke-width="5"/>`}</svg>`; };
  const ang4 = U({ ano, id:'ang4', title:'Ângulo reto e giros', bncc:'EF04MA16, EF04MA18', color:'#558b2f',
    intro:[
      { p:'Ângulo reto', s:'O canto de uma folha forma um ângulo reto: um quarto de volta. Marcamos com um quadradinho.', html:ang(90) },
      { p:'Giros', s:'Meia volta são dois ângulos retos. Uma volta inteira são quatro.', html:`<div class="eqbig">¼ volta = 90° · ½ volta = 180° · 1 volta = 360°</div>` }
    ],
    gen(l){
      if (l<=2){ const ops = shuffle([90, pick([30,45,60]), pick([120,135,150])]);
        return { t:'opc', p:'Qual é o <em>ângulo reto</em>?', s:'Qual destes é um ângulo reto, como o canto de uma folha?', opts:ops.map(g=>O(String(g), ang(g))), ans:'90', ok:'Ângulo reto: um quarto de volta.', dica:'Compare com o canto de um caderno.' }; }
      const G = [['¼ de volta',90],['½ volta',180],['¾ de volta',270],['1 volta',360]], [nm, g] = pick(G);
      if (l===3) return { t:'conta', p:`${nm} = quantos ângulos retos?`, s:`${nm} tem quantos ângulos retos?`, eq:'{?} ângulos retos', ans:g/90, ok:`${g/90}.`, dica:'Cada quarto de volta é um ângulo reto.' };
      const dirs = ['norte','leste','sul','oeste'], i = rnd(0,3), k = rnd(1,3), lado = pick(['direita','esquerda']), j = lado==='direita' ? (i+k)%4 : (i-k+4)%4;
      return { t:'opc', pic:`<div class="eqbig">🧭 N ↑ · L → · S ↓ · O ←</div>`, p:`Virado para o ${dirs[i]}, gira ${k} quarto${k>1?'s':''} de volta para a ${lado}. Fica virado para...`, s:`Uma pessoa está virada para o ${dirs[i]} e gira ${k} quarto${k>1?'s':''} de volta para a ${lado}. Para onde fica virada?`, opts:dirs.map(x=>O(x,x)), ans:dirs[j], cls:'txt', ok:`Fica virada para o ${dirs[j]}.`, dica:'Para a direita: norte, leste, sul, oeste. Para a esquerda: ao contrário.' };
    } });
  const sim4 = U({ ano, id:'sim4', title:'Simetria', bncc:'EF04MA19', color:'#00897b',
    intro:[ { p:'Espelho', s:'Uma figura tem simetria quando, dobrando na linha vermelha, as duas metades se encaixam, como num espelho.', html:D.malha(8,5,[[2,1],[3,1],[1,2],[2,2],[3,2],[4,2],[5,2],[6,2],[4,1],[5,1],[2,3],[5,3]],{eixo:4}) } ],
    gen(l){
      const C = 8, R = 5, meia = []; for (let r=0;r<R;r++) for (let c=0;c<4;c++) if (Math.random()<.4) meia.push([c,r]);
      if (!meia.length) meia.push([3,2]);
      const esp = m => m.map(([c,r])=>[C-1-c, r]);
      const cheia = meia.concat(esp(meia));
      if (l===4) return { t:'conta', pic:D.malha(C,R,meia.map(x=>[...x,'#81d4fa']),{eixo:4}), p:'Quantos quadradinhos terá a figura completa?', s:'Completando a figura do outro lado da linha, como num espelho, quantos quadradinhos pintados terá ao todo?', eq:'{?}', ans:cheia.length, ok:`${meia.length} de cada lado: ${cheia.length}.`, dica:'O espelho copia a mesma quantidade do outro lado.' };
      const errado = meia.concat(meia.map(([c,r])=>[c+4, r]));
      const torto = meia.concat(esp(meia).map(([c,r])=>[c, (r+1)%R]));
      const ops = [['s', D.malha(C,R,cheia,{eixo:4,zoom:.9})], ['n', D.malha(C,R,(l===1?errado:torto),{eixo:4,zoom:.9})]];
      if (l===3) ops.push(['x', D.malha(C,R,errado,{eixo:4,zoom:.9})]);
      if (JSON.stringify(cheia.slice().sort())===JSON.stringify(errado.slice().sort())) return { t:'conta', pic:D.malha(C,R,meia,{eixo:4}), p:'Quantos quadradinhos terá a figura completa?', s:'Completando como num espelho, quantos quadradinhos ao todo?', eq:'{?}', ans:cheia.length, ok:`${cheia.length}.`, dica:'O espelho copia a mesma quantidade.' };
      return { t:'opc', p:'Qual figura é <em>simétrica</em>?', s:'Em qual figura as duas metades se encaixam como num espelho na linha vermelha?', opts:shuffle(ops.map(([v,h])=>O(v,h))), ans:'s', cls:'grandes', ok:'Os dois lados são o reflexo um do outro.', dica:'Dobre na linha vermelha: os quadradinhos precisam coincidir.' };
    } });
  const pri4 = U({ ano, id:'pri4', title:'Prismas e pirâmides', bncc:'EF04MA17', color:'#d81b60',
    intro:[ { p:'Prisma ou pirâmide?', s:'O prisma tem duas bases iguais, uma em cima e outra embaixo. A pirâmide tem uma base e termina numa ponta.', html:`<div class="objrow">${D.solido('paralelepipedo')}${D.solido('piramide')}</div>` } ],
    gen(l){
      if (l<=2){ const s = pick(['cubo','paralelepipedo','piramide','cilindro','cone']), tp = { cubo:'prisma', paralelepipedo:'prisma', piramide:'pirâmide', cilindro:'corpo redondo', cone:'corpo redondo' }[s];
        return { t:'opc', pic:D.solido(s,160), p:'Que tipo de sólido é?', s:'Este sólido é um prisma, uma pirâmide ou um corpo redondo?', opts:['prisma','pirâmide','corpo redondo'].map(x=>O(x,x)), ans:tp, cls:'txt', ok:`É ${tp==='pirâmide'?'uma':'um'} ${tp}.`, dica:'Prisma: 2 bases iguais. Pirâmide: 1 base e uma ponta. Corpo redondo: tem parte curva.' }; }
      const n = rnd(3,6), base = ['','','','triangular','quadrangular','pentagonal','hexagonal'][n], prisma = Math.random()<.5;
      const k = pick(['faces','vértices','arestas']);
      const val = prisma ? { faces:n+2, 'vértices':2*n, arestas:3*n }[k] : { faces:n+1, 'vértices':n+1, arestas:2*n }[k];
      return { t:'conta', p:`${prisma?'Prisma':'Pirâmide'} de base ${base} (${n} lados): ${k==='vértices'?'quantos':'quantas'} ${k}?`, s:`${k==='vértices'?'Quantos':'Quantas'} ${k} tem ${prisma?'um prisma':'uma pirâmide'} de base ${base}, que tem ${n} lados?`, eq:`{?} ${k}`, ans:val, ok:prisma?`Prisma: ${n+2} faces, ${2*n} vértices, ${3*n} arestas.`:`Pirâmide: ${n+1} faces, ${n+1} vértices, ${2*n} arestas.`, dica:prisma?`Duas bases com ${n} lados cada, ligadas por ${n} faces retangulares.`:`Uma base com ${n} lados e ${n} triângulos que se encontram na ponta.` };
    } });
  MOD(ano, 'Módulo 7 · Ângulos, simetria e sólidos', [ang4, sim4, pri4]);

  /* 8 · Medidas */
  const area4 = U({ ano, id:'are4', title:'Área e perímetro na malha', bncc:'EF04MA21', color:'#00838f',
    intro:[
      { p:'Área', s:'A área é quantos quadradinhos cabem dentro da figura. Este retângulo tem 3 fileiras de 4: área 12.', html:D.malha(6,4,[[1,0],[2,0],[3,0],[4,0],[1,1],[2,1],[3,1],[4,1],[1,2],[2,2],[3,2],[4,2]]) },
      { p:'Perímetro', s:'O perímetro é a volta toda, contando os lados dos quadradinhos da borda: 4 mais 3 mais 4 mais 3, catorze.', html:`<div class="eqbig">4 + 3 + 4 + 3 = 14</div>` }
    ],
    gen(l){
      const w = rnd(2, l===1?5:7), h = rnd(2, l===1?4:5), cel = []; for (let r=0;r<h;r++) for (let c=0;c<w;c++) cel.push([c+1, r+1]);
      if (l===4){ const tira = [w, 1]; const cel2 = cel.filter(([c,r])=>!(c===tira[0]&&r===tira[1])); return { t:'conta', pic:D.malha(w+2,h+2,cel2), p:'Qual é a área?', s:'Quantos quadradinhos tem esta figura?', eq:'área = {?}', ans:cel2.length, ok:`${w} × ${h} − 1 = ${cel2.length}.`, dica:'Calcule o retângulo inteiro e tire o que falta.' }; }
      if (l===3) return { t:'conta', pic:D.malha(w+2,h+2,cel), p:'Qual é o perímetro?', s:'Qual é o perímetro? Conte os lados de quadradinho em volta da figura.', eq:'perímetro = {?}', ans:2*(w+h), ok:`${w} + ${h} + ${w} + ${h} = ${2*(w+h)}.`, dica:'Some os quatro lados.' };
      return { t:'conta', pic:D.malha(w+2,h+2,cel), p:'Quantos quadradinhos cabem dentro da figura?', s:'Quantos quadradinhos cabem dentro da figura?', eq:'área = {?}', ans:w*h, ok:`${h} fileiras de ${w}: ${w*h}.`, dica:'Conte uma fileira e multiplique pelo número de fileiras.' };
    } });
  const med4 = U({ ano, id:'med4', title:'Medidas e conversões', bncc:'EF04MA20', color:'#6d4c41',
    intro:[ { p:'Tabela de conversões', s:'Um quilômetro tem mil metros. Um metro tem cem centímetros. Um quilo tem mil gramas. Um litro tem mil mililitros.', html:D.tabela(['Grande','Pequena'],[['1 km','1000 m'],['1 m','100 cm'],['1 kg','1000 g'],['1 L','1000 mL']]) } ],
    gen(l){
      const C = [['km','m',1000,'quilômetros','metros'],['m','cm',100,'metros','centímetros'],['kg','g',1000,'quilos','gramas'],['L','mL',1000,'litros','mililitros'],['cm','mm',10,'centímetros','milímetros']];
      const [g, p, f, gn, pn] = pick(C), a = rnd(2, 9);
      if (l<=2) return { t:'conta', p:`${a} ${g} = ? ${p}`, s:`${a} ${gn} são quantos ${pn}?`, eq:`${a} ${g} = {?} ${p}`, ans:a*f, ok:`${a} × ${f} = ${a*f}.`, dica:`1 ${g} = ${f} ${p}.` };
      if (l===3) return { t:'conta', p:`${a*f} ${p} = ? ${g}`, s:`${a*f} ${pn} são quantos ${gn}?`, eq:`${fmt(a*f)} ${p} = {?} ${g}`, ans:a, ok:`${a*f} ÷ ${f} = ${a}.`, dica:`Divida por ${f}.` };
      const b = rnd(1, f-1); return { t:'conta', p:`${a} ${g} e ${b} ${p} = ? ${p}`, s:`${a} ${gn} e ${b} ${pn} são quantos ${pn}?`, eq:`${a} ${g} ${b} ${p} = {?} ${p}`, ans:a*f+b, ok:`${a*f} + ${b} = ${a*f+b}.`, dica:`Converta ${a} ${g} e some ${b}.` };
    } });
  const tt4 = U({ ano, id:'tmp4', title:'Tempo e temperatura', bncc:'EF04MA22, EF04MA23', color:'#455a64',
    intro:[
      { p:'Duração em minutos', s:'Uma hora tem sessenta minutos. Das duas e quinze às três e meia passam uma hora e quinze minutos.', html:`<div class="objrow">${D.digital(14,15)}<span class="eqbig">→</span>${D.digital(15,30)}</div>` },
      { p:'Termômetro', s:'O termômetro mede a temperatura em graus Celsius. Aqui marca vinte e cinco graus.', html:D.termometro(25) }
    ],
    gen(l){
      if (l===1){ const t = 5*rnd(-1,8); return { t:'opc', pic:D.termometro(t), p:'Que temperatura marca?', s:'Que temperatura o termômetro está marcando?', opts:tres(t,[t+5,t-5,t+10]).map(v=>O(String(v), `${v} °C`)), ans:String(t), ok:`${t} graus.`, dica:'Cada risco grande vale 10. Veja onde o vermelho termina.' }; }
      if (l===2){ const h = rnd(1,5); return { t:'conta', p:`${h} hora${h>1?'s':''} = ? minutos`, s:`${h} hora${h>1?'s':''} são quantos minutos?`, eq:`${h} h = {?} min`, ans:h*60, ok:`${h} × 60 = ${h*60}.`, dica:'1 hora = 60 minutos.' }; }
      const h1 = rnd(7,16), m1 = 5*rnd(0,11), dur = 5*rnd(3,20), tot = h1*60+m1+dur, h2 = Math.floor(tot/60), m2 = tot%60;
      if (l===3) return { t:'conta', pic:`<div class="objrow">${D.digital(h1,m1)}<span class="eqbig">→</span>${D.digital(h2,m2)}</div>`, p:'Quantos minutos se passaram entre os dois horários?', s:'Quantos minutos se passaram entre os dois horários?', eq:'{?} minutos', ans:dur, ok:`${dur} minutos.`, dica:'Conte até a próxima hora cheia e depois o resto.' };
      const t1 = rnd(12,22), dt = rnd(3,12), sobe = Math.random()<.5;
      return { t:'conta', p:`De manhã fazia ${t1} °C. À tarde ${sobe?'subiu':'caiu'} ${dt} graus. Quantos graus à tarde?`, s:`De manhã fazia ${t1} graus. À tarde a temperatura ${sobe?'subiu':'caiu'} ${dt} graus. Quantos graus fez à tarde?`, eq:`${t1} ${sobe?'+':'−'} ${dt} = {?}`, ans:sobe?t1+dt:t1-dt, ok:`${sobe?t1+dt:t1-dt} °C.`, dica:sobe?'Subir é somar.':'Cair é subtrair.' };
    } });
  MOD(ano, 'Módulo 8 · Medidas', [area4, med4, tt4]);

  /* 9 · Probabilidade e gráficos */
  const COR = { '#ef5350':'vermelha', '#42a5f5':'azul', '#66bb6a':'verde', '#ffca28':'amarela' };
  const prob4 = U({ ano, id:'prb4', title:'Mais e menos provável', bncc:'EF04MA26', color:'#8e24aa',
    intro:[ { p:'Comparar chances', s:'Com 5 vermelhas, 3 azuis e 1 verde, sair vermelha é o mais provável e sair verde é o menos provável.', html:D.saco(['#ef5350','#ef5350','#ef5350','#ef5350','#ef5350','#42a5f5','#42a5f5','#42a5f5','#66bb6a']) } ],
    gen(l){
      const cs = umDe(Object.keys(COR), 3), ns = umDe([1,2,3,4,5,6], 3), bolas = shuffle(cs.flatMap((c,i)=>Array(ns[i]).fill(c)));
      const imax = ns.indexOf(Math.max(...ns)), imin = ns.indexOf(Math.min(...ns));
      if (l<=2){ const mais = l===1 || Math.random()<.5, i = mais?imax:imin;
        return { t:'opc', pic:D.saco(bolas), p:`Qual cor é a <em>${mais?'mais':'menos'} provável</em>?`, s:`Tirando sem olhar, qual cor é a ${mais?'mais':'menos'} provável?`, opts:cs.map(c=>O(c, `<span style="display:block;width:50px;height:50px;border-radius:50%;background:${c};border:3px solid #163040"></span>`, COR[c])), ans:cs[i], cls:'mini', ok:`${COR[cs[i]]}: ${ns[i]} bolinhas.`, dica:'Mais bolinhas da cor, mais chance.' }; }
      const tot = ns.reduce((a,b)=>a+b,0), i = rnd(0,2);
      if (l===3) return { t:'conta', pic:D.saco(bolas), p:'Quantas bolinhas ao todo?', s:'Quantas bolinhas há no saco?', eq:'{?}', ans:tot, ok:`${tot}.`, dica:'Conte todas as cores.' };
      return { t:'opc', pic:D.saco(bolas), p:`Chance de sair ${COR[cs[i]]}?`, s:`Qual a chance de sair uma bolinha ${COR[cs[i]]}?`, opts:shuffle([[ns[i],tot],[tot-ns[i],tot],[ns[i],tot+2]].map(([a,b])=>O(`${a}/${b}`, D.fr(a,b)))), ans:`${ns[i]}/${tot}`, ok:`${ns[i]} em ${tot}.`, dica:'Em cima: bolinhas daquela cor. Embaixo: total de bolinhas.' };
    } });
  const graf4 = U({ ano, id:'gra4', title:'Tabelas e gráficos', bncc:'EF04MA27, EF04MA28', color:'#f4511e',
    intro:[ { p:'Gráfico de colunas', s:'O gráfico mostra quantos livros a turma leu em cada mês. A escala vai de 5 em 5.', html:D.barras([['mar',15],['abr',25],['mai',20]],{passo:5}) } ],
    gen(l){
      const M = ['jan','fev','mar','abr','mai','jun'], n = l<=2?3:5, ms = M.slice(0,n), vs = ms.map(()=>5*rnd(2,10));
      const pic = D.barras(ms.map((m,i)=>[m, vs[i]]), { passo:5 });
      if (l===1){ const i = rnd(0,n-1); return { t:'conta', pic, p:`Quantos livros em ${ms[i]}?`, s:`Quantos livros foram lidos em ${ms[i]}?`, eq:'{?}', ans:vs[i], ok:`${vs[i]}.`, dica:'A escala vai de 5 em 5.' }; }
      if (l===2){ const imax = vs.indexOf(Math.max(...vs)); return { t:'opc', pic, p:'Em que mês leram mais?', s:'Em que mês a turma leu mais livros?', opts:ms.map((m,i)=>O(String(i), m)), ans:String(imax), cls:'mini', ok:`${ms[imax]}: ${vs[imax]}.`, dica:'A coluna mais alta.' }; }
      if (l===3){ const [a,b] = umDe([...Array(n).keys()],2), [x,y] = vs[a]>=vs[b]?[a,b]:[b,a]; return { t:'conta', pic, p:`Quantos a mais em ${ms[x]} que em ${ms[y]}?`, s:`Quantos livros a mais em ${ms[x]} do que em ${ms[y]}?`, eq:`${vs[x]} − ${vs[y]} = {?}`, ans:vs[x]-vs[y], ok:`${vs[x]-vs[y]}.`, dica:'Subtraia os dois valores.' }; }
      const tot = vs.reduce((a,b)=>a+b,0); return { t:'conta', pic, p:'Total de livros lidos?', s:'Quantos livros foram lidos ao todo nesses meses?', eq:`${vs.join(' + ')} = {?}`, ans:tot, ok:`${tot}.`, dica:'Some todas as colunas.' };
    } });
  MOD(ano, 'Módulo 9 · Probabilidade e gráficos', [prob4, graf4]);
});

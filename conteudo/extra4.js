/* =====================================================================
   4º ANO · unidades extras para cada módulo ter 4 unidades (20 fases)
   ===================================================================== */
window.TRILHA_CONTEUDO.push(api => {
  const { U, MODULES, rnd, pick, shuffle, D } = api;
  const ano = 4;
  const O = (v, h, a) => ({ v, h, a });
  const ADD = (k, ...us) => { const m = MODULES.find(m=>(m.ano||1)===ano && m.n.startsWith(`Módulo ${k} `)); us.forEach(u=>m.units.push(u.id)); };
  const tres = (ans, alts, min=0) => { const s = new Set([ans]); for (const a of shuffle(alts)) if (s.size<3 && a>=min) s.add(a); let k=1; while (s.size<3) s.add(ans+k++); return shuffle([...s]); };
  const fmt = n => n.toLocaleString('pt-BR');
  const OP = (ans, alts, min=0) => tres(ans, alts, min).map(v=>O(String(v), fmt(v)));
  const NOMES = ['Bia','Léo','Ana','Davi','Lia','Caio','Nina','Théo','Rafa','Malu'];
  const reais = c => 'R$ ' + (c/100).toFixed(2).replace('.', ',');
  const UN = ['zero','um','dois','três','quatro','cinco','seis','sete','oito','nove','dez','onze','doze','treze','catorze','quinze','dezesseis','dezessete','dezoito','dezenove'];
  const DZ = ['','','vinte','trinta','quarenta','cinquenta','sessenta','setenta','oitenta','noventa'];
  const CT = ['','cento','duzentos','trezentos','quatrocentos','quinhentos','seiscentos','setecentos','oitocentos','novecentos'];
  const ate999 = n => { if (n===100) return 'cem'; const c = Math.floor(n/100), r = n%100, p = []; if (c) p.push(CT[c]); if (r) p.push(r<20 ? UN[r] : DZ[Math.floor(r/10)] + (r%10 ? ' e ' + UN[r%10] : '')); return p.join(' e '); };
  const ext = n => { const m = Math.floor(n/1000), r = n%1000; const a = m ? (m===1?'mil':ate999(m)+' mil') : ''; if (!r) return a; return a ? a + ((r<100 || r%100===0) ? ' e ' : ' ') + ate999(r) : ate999(r); };

  /* ---------- Módulo 1 · Números até 100 000 ---------- */
  const ext4 = U({ ano, id:'ext4', title:'Ler e escrever números grandes', bncc:'EF04MA01', color:'#3949ab',
    intro:[ { p:'Quarenta e dois mil e cinquenta', s:'Primeiro lemos a classe dos milhares: quarenta e dois mil. Depois a das unidades: cinquenta. Com algarismos: 42.050. A casa das centenas fica com zero.', html:`<div class="eqbig">quarenta e dois mil e cinquenta = 42.050</div>` } ],
    gen(l){ const n = [rnd(10000,29999), rnd(10000,99999), rnd(10000,99999), rnd(10000,99999)][l-1] - (l===3 ? 0 : 0);
      const m = l===3 ? Math.floor(n/1000)*1000 + rnd(1,99) : n;
      if (l===4){ const s = String(m), al = [Number(s.slice(0,2)+s.slice(3)), Number(s[0]+s[2]+s[1]+s.slice(3)), m+10000>99999?m-10000:m+10000].filter(v=>v!==m && v>0);
        return { t:'opc', pic:`<div class="eqbig" style="color:#e8780c">${ext(m)}</div>`, p:'Qual é este número?', s:`Qual é o número ${ext(m)}?`, opts:OP(m, al), ans:String(m), cls:'txt', ok:fmt(m), dica:'Duas classes: milhares e unidades, três casas cada.' }; }
      return { t:'conta', pic:`<div class="eqbig" style="color:#e8780c">${ext(m)}</div>`, p:'Escreva com algarismos', s:`Escreva com algarismos: ${ext(m)}.`, eq:'{?}', ans:m, ok:fmt(m), dica:'Depois do "mil" vêm sempre três algarismos. Complete com zero.' }; } });
  const dcp4 = U({ ano, id:'dcp4', title:'Decompor com vezes', bncc:'EF04MA02', color:'#f9a825',
    intro:[ { p:'3 × 10.000 + 5 × 1.000 + 2 × 100', s:'Trinta e cinco mil e duzentos é três vezes dez mil, mais cinco vezes mil, mais duas vezes cem.', html:`<div class="eqbig">35.200 = 3 × 10.000 + 5 × 1.000 + 2 × 100</div>` } ],
    gen(l){ const n = rnd(10000,99999), ds = String(n).split('').map(Number), P = [10000,1000,100,10,1];
      const termos = ds.map((d,i)=>[d,P[i]]).filter(([d])=>d);
      if (l<=2){ return { t:'conta', p:'Que número é?', s:'Faça as multiplicações e junte tudo. Que número é?', eq:`${termos.map(([d,p])=>`${d} × ${fmt(p)}`).join(' + ')} = {?}`, ans:n, ok:fmt(n), dica:'Cada algarismo vai para a casa da sua ordem.' }; }
      const k = pick(termos.filter(([,p])=>p>=10)) || termos[0];
      return { t:'conta', p:'Complete', s:`${n} é igual a quantas vezes ${k[1]} nesta decomposição?`, eq:`${fmt(n)} = ${termos.map(t=>t===k?`{?} × ${fmt(t[1])}`:`${t[0]} × ${fmt(t[1])}`).join(' + ')}`, ans:k[0], ok:`${k[0]} × ${fmt(k[1])}.`, dica:'Olhe o algarismo que está nessa ordem.' }; } });
  ADD(1, ext4, dcp4);

  /* ---------- Módulo 2 · Adição e subtração ---------- */
  const men4 = U({ ano, id:'men4', title:'Truques de cálculo mental', bncc:'EF04MA05', color:'#2e7d32',
    intro:[ { p:'+ 99 = + 100 − 1', s:'Para somar noventa e nove, some cem e tire um. Trezentos e quarenta e cinco mais noventa e nove: quatrocentos e quarenta e cinco menos um, quatrocentos e quarenta e quatro.', html:`<div class="eqbig">345 + 99 = 345 + 100 − 1 = 444</div>` } ],
    gen(l){ const k = pick([9,99,199,999].slice(0, l+0)), n = rnd(100, 5000), sub = l>=3 && Math.random()<.5;
      const r = sub ? n+k+50 : n, ans = sub ? r-k : r+k, arred = k+1;
      return { t:'conta', p: sub ? `Tire ${k}` : `Some ${k}`, s:`Quanto é ${r} ${sub?'menos':'mais'} ${k}?`, eq:`${fmt(r)} ${sub?'−':'+'} ${k} = {?}`, ans, ok:`${sub?'−':'+'}${fmt(arred)} e ${sub?'+':'−'}1: ${fmt(ans)}.`, dica: sub ? `Tire ${arred} e devolva 1.` : `Some ${arred} e tire 1.`, ajuda: l===1 ? `${k} = ${arred} − 1` : '' }; } });
  const ver4 = U({ ano, id:'ver4', title:'Tirar a prova', bncc:'EF04MA04', color:'#c62828',
    intro:[ { p:'532 − 178 = 354', s:'Para conferir uma subtração, some o resultado com o número que foi tirado. Trezentos e cinquenta e quatro mais cento e setenta e oito tem que dar quinhentos e trinta e dois.', html:`<div class="eqbig">532 − 178 = 354<br>354 + 178 = 532 ✓</div>` } ],
    gen(l){ const a = rnd(300, l<=2?999:9999), b = rnd(100, a-50), r = a-b;
      if (l<=2) return { t:'conta', pic:`<div class="eqbig">${fmt(a)} − ${fmt(b)} = ${fmt(r)}</div>`, p:'Tire a prova: quanto dá?', s:`Para conferir, some ${r} mais ${b}. Quanto dá?`, eq:`${fmt(r)} + ${fmt(b)} = {?}`, ans:a, ok:`Deu ${fmt(a)}: a conta estava certa.`, dica:'A prova da subtração é uma adição.' };
      const err = Math.random()<.5, mostr = err ? r + pick([10,-10,100,1]) : r;
      return { t:'opc', pic:`<div class="eqbig">${fmt(a)} − ${fmt(b)} = ${fmt(mostr)}</div>`, p:'Esta conta está certa?', s:`${a} menos ${b} dá ${mostr}? Tire a prova somando.`, opts:[O('sim','Certa'),O('nao','Errada')], ans: err?'nao':'sim', cls:'txt', ok:`${fmt(mostr)} + ${fmt(b)} = ${fmt(mostr+b)}${err?', não dá '+fmt(a):''}.`, dica:`Some ${fmt(mostr)} + ${fmt(b)} e compare com ${fmt(a)}.` }; } });
  ADD(2, men4, ver4);

  /* ---------- Módulo 3 · Multiplicação ---------- */
  const dis4 = U({ ano, id:'dis4', title:'Multiplicar em partes', bncc:'EF04MA05, EF04MA06', color:'#d84315',
    intro:[ { p:'7 × 23 = 7 × 20 + 7 × 3', s:'Para multiplicar sete por vinte e três, separe o vinte e três em vinte e três. Sete vezes vinte é cento e quarenta. Sete vezes três é vinte e um. Juntos: cento e sessenta e um.', html:`<div class="eqbig">7 × 23 = 140 + 21 = 161</div>` } ],
    gen(l){ const a = rnd(2,9), d = rnd(1,9), u = rnd(1,9), b = d*10+u;
      if (l===1) return { t:'conta', p:'Primeira parte', s:`${a} vezes ${d*10} é quanto?`, eq:`${a} × ${d*10} = {?}`, ans:a*d*10, ok:`${a} × ${d} = ${a*d}, com um zero: ${a*d*10}.`, dica:`Faça ${a} × ${d} e acrescente um zero.` };
      if (l===2) return { t:'conta', p:'Junte as partes', s:`${a} vezes ${b} é ${a*d*10} mais quanto?`, eq:`${a} × ${b} = ${a*d*10} + {?}`, ans:a*u, ok:`${a} × ${u} = ${a*u}.`, dica:`Falta ${a} × ${u}.` };
      if (l===3) return { t:'conta', p:'Quanto dá?', s:`Quanto é ${a} vezes ${b}?`, eq:`${a} × ${b} = {?}`, ans:a*b, ok:`${a*d*10} + ${a*u} = ${a*b}.`, dica:`Separe ${b} em ${d*10} + ${u}.` };
      const c = rnd(1,9), n = c*100+b; return { t:'conta', p:'Quanto dá?', s:`Quanto é ${a} vezes ${n}?`, eq:`${a} × ${n} = {?}`, ans:a*n, ok:`${a*c*100} + ${a*d*10} + ${a*u} = ${fmt(a*n)}.`, dica:`Separe ${n} em ${c*100} + ${d*10} + ${u}.` }; } });
  ADD(3, dis4);

  /* ---------- Módulo 4 · Divisão ---------- */
  const d104 = U({ ano, id:'d104', title:'Dividir por 10 e por 100', bncc:'EF04MA07', color:'#00838f',
    intro:[ { p:'3.400 ÷ 100 = 34', s:'Dividir por dez tira um zero do final. Dividir por cem tira dois zeros. Três mil e quatrocentos dividido por cem é trinta e quatro.', html:`<div class="eqbig">3.400 ÷ 10 = 340<br>3.400 ÷ 100 = 34</div>` } ],
    gen(l){ const k = l===1 ? 10 : pick([10,100]), n = rnd(2, 99)*(l===4 ? 1000 : 100), mul = l>=3 && Math.random()<.4;
      if (mul) { const m = rnd(2,99); return { t:'conta', p:`Multiplique por ${k}`, s:`Quanto é ${m} vezes ${k}?`, eq:`${m} × ${k} = {?}`, ans:m*k, ok:`${fmt(m*k)}.`, dica:`Vezes ${k}: acrescente ${k===10?'um zero':'dois zeros'}.` }; }
      return { t:'conta', p:`Divida por ${k}`, s:`Quanto é ${n} dividido por ${k}?`, eq:`${fmt(n)} ÷ ${k} = {?}`, ans:n/k, ok:`${fmt(n/k)}.`, dica:`Dividir por ${k}: tire ${k===10?'um zero':'dois zeros'} do final.` }; } });
  const pro4 = U({ ano, id:'pro4', title:'Se 3 custam 12...', bncc:'EF04MA06', color:'#5e35b1',
    intro:[ { p:'3 cadernos = R$ 12', s:'Se três cadernos custam doze reais, um caderno custa quatro. Então cinco cadernos custam cinco vezes quatro: vinte reais.', html:D.tabela(['Cadernos','1','3','5'],[['Preço (R$)','4','12','20']]) } ],
    gen(l){ const u = rnd(2,9), a = rnd(2,5), b = rnd(2,9), it = pick(['cadernos','sorvetes','canetas','pães']);
      const tb = D.tabela([it[0].toUpperCase()+it.slice(1), '1', String(a), String(b)], [['Preço (R$)', l<=1?String(u):'?', String(a*u), '?']]);
      if (l<=2) return { t:'conta', pic:tb, p:`Quanto custa 1?`, s:`${a} ${it} custam ${a*u} reais. Quanto custa um?`, eq:`${a*u} ÷ ${a} = {?}`, ans:u, ok:`Cada um custa ${u} reais.`, dica:`Divida o preço por ${a}.` };
      return { t:'conta', pic: l===3 ? tb : '', p:`${a} ${it} custam R$ ${a*u}. Quanto custam ${b}?`, s:`Se ${a} ${it} custam ${a*u} reais, quanto custam ${b}?`, eq:'R$ {?}', ans:b*u, ok:`1 custa ${u}; ${b} × ${u} = ${b*u}.`, dica:`Primeiro descubra o preço de 1, depois multiplique por ${b}.` }; } });
  ADD(4, d104, pro4);

  /* ---------- Módulo 5 · Frações e decimais ---------- */
  const FN = {2:['meio','meios'],3:['terço','terços'],4:['quarto','quartos'],5:['quinto','quintos'],10:['décimo','décimos']};
  const frq4 = U({ ano, id:'frq4', title:'Fração de uma quantidade', bncc:'EF04MA09', color:'#ef6c00',
    intro:[ { p:'1/3 de 12 = 4', s:'Um terço de doze: divida as doze bolinhas em três grupos iguais. Cada grupo tem quatro. Então um terço de doze é quatro.', html:`${D.grupos(3,4)}<div class="eqbig">${D.fr(1,3)} de 12 = 4</div>` } ],
    gen(l){ const d = pick(l===1?[2,3]:[2,3,4,5,10]), q = rnd(2, l===4?12:6), n = l===4 ? rnd(1,d-1) : 1, tot = d*q;
      return { t:'conta', pic: l<=2 ? D.grupos(d,q) : '', p:`${D.fr(n,d)} de ${tot}`, s:`Quanto é ${n===1?'um':n} ${FN[d][n>1?1:0]} de ${tot}?`, eq:`${D.fr(n,d)} de ${tot} = {?}`, ans:n*q, ok:`${tot} ÷ ${d} = ${q}${n>1?`; ${q} × ${n} = ${n*q}`:''}.`, dica:`Divida ${tot} em ${d} partes iguais${n>1?` e pegue ${n}`:''}.` }; } });
  const cen4 = U({ ano, id:'cen4', title:'Centavos e centésimos', bncc:'EF04MA10', color:'#00695c',
    intro:[ { p:'R$ 1,00 = 100 centavos', s:'Um real tem cem centavos. Vinte e cinco centavos é vinte e cinco centésimos do real: zero vírgula vinte e cinco.', html:`${D.dinheiro([0.25,0.5,1])}<div class="eqbig">25 centavos = R$ 0,25</div>` } ],
    gen(l){ const c = l===1 ? pick([10,25,50,75]) : rnd(5,95), r = l>=3 ? rnd(1,9) : 0, tot = r*100+c;
      if (l<=3) return { t:'conta', p:`${reais(tot)} são quantos centavos?`, s:`${reais(tot).replace('R$ ','')} reais são quantos centavos?`, eq:`${reais(tot)} = {?} centavos`, ans:tot, ok:`${tot} centavos.`, dica:'Cada real vale 100 centavos.' };
      const b = rnd(5,95); return { t:'conta', virgula:true, p:'Some os valores', s:`Quanto é ${reais(tot)} mais ${reais(b)}?`, eq:`${reais(tot)} + ${reais(b)} = R$ {?}`, ans:((tot+b)/100).toFixed(2).replace('.',','), ok:reais(tot+b), dica:'Some os centavos. Se passar de 100, vira mais 1 real.' }; } });
  ADD(5, frq4, cen4);

  /* ---------- Módulo 6 · Regularidades e igualdades ---------- */
  const dvs4 = U({ ano, id:'dvs4', title:'Divide sem sobrar?', bncc:'EF04MA11', color:'#5d4037',
    intro:[ { p:'24 está na tabuada do 3', s:'Vinte e quatro dividido por três dá oito, sem sobrar nada. Por isso vinte e quatro é múltiplo de três.', html:`<div class="eqbig">24 ÷ 3 = 8, resto 0</div>` } ],
    gen(l){ const k = pick(l===1?[2,5,10]:[2,3,4,5,6,9]), sim = rnd(2, 12)*k, nao = sim + rnd(1,k-1);
      if (l<=2){ const n = Math.random()<.5 ? sim : nao; return { t:'opc', p:`${n} é múltiplo de ${k}?`, s:`${n} está na tabuada do ${k}? Divide sem sobrar?`, opts:[O('sim','Sim'),O('nao','Não')], ans:n===sim?'sim':'nao', cls:'txt', ok:`${n} ÷ ${k} = ${Math.floor(n/k)}${n%k?`, sobra ${n%k}`:', sem sobra'}.`, dica: k===2?'Múltiplos de 2 terminam em 0, 2, 4, 6 ou 8.':k===5?'Múltiplos de 5 terminam em 0 ou 5.':k===10?'Múltiplos de 10 terminam em 0.':`Procure ${'o número'} na tabuada do ${k}.` }; }
      const al = [nao, sim+k+1, sim-1].filter(v=>v%k);
      return { t:'opc', p:`Qual é múltiplo de ${k}?`, s:`Qual destes números divide por ${k} sem sobrar?`, opts:shuffle([sim, ...al.slice(0,2)]).map(v=>O(String(v),String(v))), ans:String(sim), cls:'txt', ok:`${sim} = ${k} × ${sim/k}.`, dica:`Divida cada um por ${k} e veja qual não sobra nada.` }; } });
  const eqd4 = U({ ano, id:'eqd4', title:'Os dois lados iguais', bncc:'EF04MA14, EF04MA15', color:'#1565c0',
    intro:[ { p:'35 + ? = 50 − 5', s:'O sinal de igual é como uma balança equilibrada. Do lado direito, cinquenta menos cinco dá quarenta e cinco. Então trinta e cinco mais dez equilibra.', html:`${D.balanca('35 + ?','50 − 5',0)}<div class="eqbig">35 + 10 = 50 − 5</div>` } ],
    gen(l){ const a = rnd(10, l<=2?50:200), b = rnd(5, 60), dir = a+b, c = rnd(2, Math.min(30,dir));
      if (l<=2) return { t:'conta', p:'Equilibre a igualdade', s:`${a} mais quanto é igual a ${dir+c} menos ${c}?`, eq:`${a} + {?} = ${dir+c} − ${c}`, ans:b, ok:`Os dois lados dão ${dir}.`, dica:`Calcule o lado direito primeiro: ${dir+c} − ${c}.` };
      if (l===3){ const x = rnd(2,9), y = rnd(2,9); return { t:'conta', p:'Equilibre a igualdade', s:`${x} vezes ${y*2} é igual a ${x*2} vezes quanto?`, eq:`${x} × ${y*2} = ${x*2} × {?}`, ans:y, ok:`Os dois lados dão ${x*y*2}.`, dica:'Se um fator dobra, o outro cai pela metade.' }; }
      return { t:'conta', p:'Equilibre a igualdade', s:`Quanto falta? ${a} mais ${b} é igual a quanto mais ${c}?`, eq:`${a} + ${b} = {?} + ${c}`, ans:dir-c, ok:`Os dois lados dão ${dir}.`, dica:`Some ${a} + ${b} e tire ${c}.` }; } });
  ADD(6, dvs4, eqd4);

  /* ---------- Módulo 7 · Ângulos, simetria e sólidos ---------- */
  const LET = ['A','B','C','D','E','F'];
  const quad = (cols, rows, cel) => `<table class="dtab quad"><tr><th></th>${LET.slice(0,cols).map(x=>`<th>${x}</th>`).join('')}</tr>${Array.from({length:rows},(_,r)=>`<tr><th>${r+1}</th>${Array.from({length:cols},(_,c)=>`<td style="width:calc(50px*var(--z));height:calc(50px*var(--z));font-size:calc(30px*var(--z))">${cel[c+','+r]||''}</td>`).join('')}</tr>`).join('')}</table>`;
  const mov4 = U({ ano, id:'mov4', title:'Andar na malha', bncc:'EF04MA16', color:'#ef6c00',
    intro:[ { p:'De B2: 2 para a direita, 1 para baixo', s:'A bolinha está em B2. Ele anda duas casas para a direita e chega em D2. Depois anda uma para baixo e chega em D3.', html:quad(5,4,{'1,1':'●','3,2':'★'}) } ],
    gen(l){ const cols = 6, rows = 5, c0 = rnd(0,2), r0 = rnd(0,2), dx = rnd(1,3), dy = l===1 ? 0 : rnd(1,2), cima = l>=3 && Math.random()<.5 && r0-dy>=0;
      const c1 = c0+dx, r1 = cima ? r0-dy : r0+dy, ans = LET[c1]+(r1+1);
      const mov = `${dx} para a direita${dy?`, ${dy} para ${cima?'cima':'baixo'}`:''}`;
      const al = [LET[c1]+(r0+1), LET[c0+dx-1<0?0:c0+dx-1]+(r1+1), LET[Math.min(5,c1+1)]+(r1+1), LET[c0]+(r1+1)].filter(v=>v!==ans);
      return { t:'opc', pic:quad(cols,rows,{[c0+','+r0]:'●'}), p:`Saindo de ${LET[c0]+(r0+1)}: ${mov}. Onde chega?`, s:`A bolinha sai de ${LET[c0]} ${r0+1}. Anda ${mov}. Em que casa ela chega?`, opts:shuffle([ans, ...[...new Set(al)].slice(0,2)]).map(v=>O(v,v)), ans, cls:'txt', ok:`Chega em ${ans}.`, dica:'Direita muda a letra. Cima e baixo mudam o número.' }; } });
  ADD(7, mov4);

  /* ---------- Módulo 8 · Medidas ---------- */
  const tro4 = U({ ano, id:'tro4', title:'Compras e troco', bncc:'EF04MA25', color:'#7b1fa2',
    intro:[ { p:'Paguei R$ 20, gastei R$ 13,50', s:'Para calcular o troco, tire o preço do valor pago. Vinte reais menos treze e cinquenta: seis reais e cinquenta centavos.', html:`${D.dinheiro([20])}<div class="eqbig">20,00 − 13,50 = 6,50</div>` } ],
    gen(l){ const pago = pick(l<=2?[10,20]:[20,50,100]), preco = l===1 ? rnd(1, pago-1)*100 : rnd(100, pago*100-50), x = pick(NOMES), it = pick(['um livro','um lanche','um brinquedo','uma camiseta']);
      const troco = pago*100 - (l===1 ? preco : Math.round(preco/5)*5), pr = pago*100 - troco;
      return { t:'conta', virgula: l>1, pic:D.dinheiro([pago]), p:`${x} comprou ${it} por ${reais(pr)} e pagou com R$ ${pago}. Qual o troco?`, s:`${x} comprou ${it} por ${reais(pr).replace('R$ ','')} reais e pagou com ${pago} reais. Qual é o troco?`, eq:'R$ {?}', ans: l===1 ? troco/100 : (troco/100).toFixed(2).replace('.',','), ok:`Troco: ${reais(troco)}.`, dica:`Faça ${pago} − ${reais(pr).replace('R$ ','')}.` }; } });
  ADD(8, tro4);

  /* ---------- Módulo 9 · Probabilidade e gráficos ---------- */
  const mod4 = U({ ano, id:'mod4', title:'O mais votado', bncc:'EF04MA27, EF04MA28', color:'#ad1457',
    intro:[ { p:'Organizar a pesquisa', s:'Numa pesquisa, cada criança disse sua cor favorita. Contamos quantas vezes cada cor apareceu e montamos a tabela. A cor que mais aparece é a preferida.', html:D.tabela(['Cor','Votos'],[['Azul','7'],['Verde','4'],['Rosa','5']]) } ],
    gen(l){ const CS = ['Azul','Verde','Rosa','Roxo'].slice(0, l===1?3:4), vs = CS.map(()=>rnd(1, l===1?4:6)); let mx = Math.max(...vs); if (vs.filter(v=>v===mx).length>1){ vs[vs.indexOf(mx)]++; mx++; }
      const lista = shuffle(CS.flatMap((c,i)=>Array(vs[i]).fill(c)));
      const pic = `<div class="eqbig" style="font-size:calc(24px*var(--z));line-height:1.5;max-width:900px">${lista.join(', ')}</div>`;
      if (l<=2){ const i = rnd(0,CS.length-1); return { t:'conta', pic, p:`Quantas vezes ${CS[i]} aparece na lista de votos?`, s:`Conte na lista: quantas vezes aparece ${CS[i]}?`, eq:'{?}', ans:vs[i], ok:`${CS[i]}: ${vs[i]}.`, dica:'Risque cada voto contado para não repetir.' }; }
      if (l===3) return { t:'opc', pic, p:'Qual cor apareceu mais vezes na lista de votos?', s:'Conte os votos. Qual cor apareceu mais vezes?', opts:CS.map(c=>O(c,c)), ans:CS[vs.indexOf(mx)], cls:'txt', ok:`${CS[vs.indexOf(mx)]} com ${mx}.`, dica:'Conte cada cor e compare.' };
      return { t:'conta', pic, p:'Quantas crianças votaram?', s:'Quantas crianças participaram da pesquisa?', eq:'{?}', ans:lista.length, ok:`${lista.length} votos.`, dica:'Conte todos os votos, um por um.' }; } });
  const dpl4 = U({ ano, id:'dpl4', title:'Tabela de dupla entrada', bncc:'EF04MA27', color:'#00695c',
    intro:[ { p:'Meninas e meninos', s:'A tabela mostra o esporte preferido de meninas e meninos. Some a linha para saber o total de um grupo; some a coluna para o total de um esporte.', html:D.tabela(['','Futebol','Vôlei'],[['Meninas','6','9'],['Meninos','10','4']]) } ],
    gen(l){ const L = ['Meninas','Meninos'], C = shuffle(['Futebol','Vôlei','Natação','Basquete']).slice(0,3), v = L.map(()=>C.map(()=>rnd(2,20)));
      const tb = D.tabela(['', ...C], L.map((x,i)=>[x, ...v[i].map(String)])), i = rnd(0,1), j = rnd(0,2);
      if (l===1) return { t:'conta', pic:tb, p:`${L[i]} que preferem ${C[j]}`, s:`Quantas ${L[i].toLowerCase()} preferem ${C[j]}?`, eq:'{?}', ans:v[i][j], ok:`${v[i][j]}.`, dica:'Linha do grupo, coluna do esporte.' };
      if (l===2) return { t:'conta', pic:tb, p:`Total de ${C[j]}`, s:`Quantas crianças ao todo preferem ${C[j]}?`, eq:`${v[0][j]} + ${v[1][j]} = {?}`, ans:v[0][j]+v[1][j], ok:`${v[0][j]+v[1][j]}.`, dica:'Some a coluna.' };
      if (l===3){ const s = v[i].reduce((a,b)=>a+b,0); return { t:'conta', pic:tb, p:`Total de ${L[i].toLowerCase()}`, s:`Quantas ${L[i].toLowerCase()} responderam?`, eq:'{?}', ans:s, ok:`${v[i].join(' + ')} = ${s}.`, dica:'Some a linha toda.' }; }
      const a = Math.max(v[0][j], v[1][j]), b = Math.min(v[0][j], v[1][j]); return { t:'conta', pic:tb, p:`Em ${C[j]}, qual a diferença entre meninas e meninos?`, s:`No ${C[j]}, quantos votos de diferença entre meninas e meninos?`, eq:`${a} − ${b} = {?}`, ans:a-b, ok:`${a-b}.`, dica:'Tire o menor do maior na mesma coluna.' }; } });
  ADD(9, mod4, dpl4);
});

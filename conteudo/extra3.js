/* =====================================================================
   3º ANO · unidades extras para cada módulo ter 4 unidades (20 fases)
   ===================================================================== */
window.TRILHA_CONTEUDO.push(api => {
  const { U, MODULES, rnd, pick, shuffle, D } = api;
  const ano = 3;
  const O = (v, h, a) => ({ v, h, a });
  const ADD = (k, ...us) => { const m = MODULES.find(m=>(m.ano||1)===ano && m.n.startsWith(`Módulo ${k} `)); us.forEach(u=>m.units.push(u.id)); };
  const tres = (ans, alts, min=0) => { const s = new Set([ans]); for (const a of shuffle(alts)) if (s.size<3 && a>=min) s.add(a); let k=1; while (s.size<3) s.add(ans+k++); return shuffle([...s]); };
  const fmt = n => n.toLocaleString('pt-BR');
  const OP = (ans, alts, min=0) => tres(ans, alts, min).map(v=>O(String(v), fmt(v)));
  const NOMES = ['Bia','Léo','Ana','Davi','Lia','Caio','Nina','Théo','Rafa','Malu'];
  const UN = ['zero','um','dois','três','quatro','cinco','seis','sete','oito','nove','dez','onze','doze','treze','catorze','quinze','dezesseis','dezessete','dezoito','dezenove'];
  const DZ = ['','','vinte','trinta','quarenta','cinquenta','sessenta','setenta','oitenta','noventa'];
  const CT = ['','cento','duzentos','trezentos','quatrocentos','quinhentos','seiscentos','setecentos','oitocentos','novecentos'];
  const ate999 = n => { if (n===100) return 'cem'; const c = Math.floor(n/100), r = n%100, p = []; if (c) p.push(CT[c]); if (r) p.push(r<20 ? UN[r] : DZ[Math.floor(r/10)] + (r%10 ? ' e ' + UN[r%10] : '')); return p.join(' e '); };
  const ext = n => { const m = Math.floor(n/1000), r = n%1000; const a = m ? (m===1?'mil':UN[m]+' mil') : ''; if (!r) return a; return a ? a + ((r<100 || r%100===0) ? ' e ' : ' ') + ate999(r) : ate999(r); };

  /* ---------- Módulo 1 · Números até 10 000 ---------- */
  const ext3 = U({ ano, id:'ext3', title:'Ler e escrever números', bncc:'EF03MA01', color:'#3949ab',
    intro:[ { p:'Dois mil trezentos e quinze', s:'Dois mil são dois milhares. Trezentos e quinze vêm depois. Com algarismos: dois, três, um, cinco.', html:`<div class="eqbig">dois mil trezentos e quinze = 2.315</div>` } ],
    gen(l){ const n = [rnd(1000,1999), rnd(1000,9999), rnd(1001,9999), rnd(1001,9999)][l-1];
      if (l>=3){ const m = Math.floor(n/1000), c = Math.floor(n/100)%10, d = Math.floor(n/10)%10, u = n%10;
        const al = [m*1000+d*100+c*10+u, m*100+c*10+d, n+1000>9999?n-1000:n+1000, m*1000+c*100+u*10+d].filter(v=>v!==n && v>0);
        return { t:'opc', pic:`<div class="eqbig" style="color:#e8780c">${ext(n)}</div>`, p:'Qual é este número?', s:`Qual é o número ${ext(n)}?`, opts:OP(n, al), ans:String(n), cls:'txt', ok:`${fmt(n)}.`, dica:'Milhar, centena, dezena, unidade: um algarismo para cada.' }; }
      return { t:'conta', pic:`<div class="eqbig" style="color:#e8780c">${ext(n)}</div>`, p:'Escreva com algarismos', s:`Escreva com algarismos: ${ext(n)}.`, eq:'{?}', ans:n, ok:`${fmt(n)}.`, dica:'Comece pelo milhar. Se faltar alguma ordem, use zero.' }; } });
  const viz3 = U({ ano, id:'viz3', title:'Mais 1, mais 10, mais 100, mais 1000', bncc:'EF03MA01, EF03MA04', color:'#00897b',
    intro:[ { p:'Só uma ordem muda', s:'Somando cem a dois mil quatrocentos e trinta, só o algarismo das centenas muda: fica dois mil quinhentos e trinta.', html:`<div class="eqbig">2.430 + 100 = 2.530</div>` } ],
    gen(l){ const k = [pick([1,10]), pick([10,100]), pick([1,10,100,1000]), pick([10,100,1000])][l-1], n = rnd(1000, 8900), mais = l<3 || Math.random()<.5;
      return { t:'conta', p:`${mais?'Some':'Tire'} ${fmt(k)}`, s:`Quanto é ${n} ${mais?'mais':'menos'} ${k}?`, eq:`${fmt(n)} ${mais?'+':'−'} ${fmt(k)} = {?}`, ans:mais?n+k:n-k, ok:`${fmt(mais?n+k:n-k)}.`, dica:`Mude só a ordem ${k===1?'das unidades':k===10?'das dezenas':k===100?'das centenas':'dos milhares'}. Cuidado se passar de 9.` }; } });
  ADD(1, ext3, viz3);

  /* ---------- Módulo 2 · Decompor e a reta numerada ---------- */
  const cps3 = U({ ano, id:'cps3', title:'Juntar milhares, centenas, dezenas', bncc:'EF03MA02', color:'#f9a825',
    intro:[ { p:'4.000 + 300 + 20 + 5', s:'Quatro mil, mais trezentos, mais vinte, mais cinco formam quatro mil trezentos e vinte e cinco.', html:`${D.ordens(4325,4)}<div class="eqbig">4.000 + 300 + 20 + 5 = 4.325</div>` } ],
    gen(l){ const n = rnd(1001,9999), m = Math.floor(n/1000), c = Math.floor(n/100)%10, d = Math.floor(n/10)%10, u = n%10;
      const parts = [m*1000, c*100, d*10, u].filter(x=>x);
      if (l===1) return { t:'conta', pic:D.ordens(n,4), p:'Que número é?', s:'Junte as partes do quadro. Que número é?', eq:`${parts.map(fmt).join(' + ')} = {?}`, ans:n, ok:fmt(n), dica:'Cada parte vai para a sua casa.' };
      if (l===2) return { t:'conta', p:'Junte as partes', s:`Quanto é ${parts.join(' mais ')}?`, eq:`${shuffle(parts).map(fmt).join(' + ')} = {?}`, ans:n, ok:fmt(n), dica:'Coloque cada parte na sua ordem, mesmo fora de ordem.' };
      const falta = pick(parts.filter(x=>x>=10)) || parts[0];
      return { t:'conta', p:'Qual parte falta?', s:`${n} é igual a qual soma? Qual parte falta?`, eq:`${fmt(n)} = ${parts.map(x=>x===falta?'{?}':fmt(x)).join(' + ')}`, ans:falta, ok:`Falta ${fmt(falta)}.`, dica:'Olhe o algarismo da ordem que falta e o seu valor.' }; } });
  const arr3 = U({ ano, id:'arr3', title:'Arredondar na reta', bncc:'EF03MA04, EF03MA05', color:'#6d4c41',
    intro:[ { p:'47 está mais perto do 50', s:'Na reta de quarenta a cinquenta, o quarenta e sete fica mais perto do cinquenta. Arredondando, quarenta e sete vira cinquenta.', html:D.retaN(40,1,10,7,'todos') } ],
    gen(l){ const p = l<=2 ? 10 : 100, a = rnd(1, l<=2?9:9)*p, k = pick([1,2,3,4,6,7,8,9]), n = a + k*p/10, ans = k>=5 ? a+p : a;
      return { t:'opc', pic: l<=3 ? D.retaN(a, p/10, 10, k, 'pontas') : '', p:`Arredonde ${fmt(n)}: fica mais perto de ${fmt(a)} ou de ${fmt(a+p)}?`, s:`${n} fica mais perto de ${a} ou de ${a+p}?`, opts:[O(String(a),fmt(a)),O(String(a+p),fmt(a+p))], ans:String(ans), cls:'txt', ok:`${fmt(n)} está mais perto de ${fmt(ans)}.`, dica:'Veja de qual ponta da reta o número está mais perto.' }; } });
  ADD(2, cps3, arr3);

  /* ---------- Módulo 3 · Adição e subtração ---------- */
  const est3 = U({ ano, id:'est3', title:'Estimar o resultado', bncc:'EF03MA05', color:'#2e7d32',
    intro:[ { p:'198 + 305 é perto de 500', s:'Para estimar, arredonde: cento e noventa e oito é quase duzentos, trezentos e cinco é quase trezentos. Duzentos mais trezentos é quinhentos.', html:`<div class="eqbig">198 + 305 ≈ 200 + 300 = 500</div>` } ],
    gen(l){ const p = l<=2?10:100, a = rnd(2,8)*p + rnd(-2,2)*(p/10), b = rnd(1,5)*p + rnd(-2,2)*(p/10), sub = l>=3 && Math.random()<.5;
      const x = sub ? Math.max(a,b)+p : a, y = sub ? Math.min(a,b) : b, r = sub ? x-y : x+y, est = Math.round(r/p)*p;
      return { t:'opc', p:'A conta dá mais ou menos quanto?', s:`${x} ${sub?'menos':'mais'} ${y} dá mais ou menos quanto?`, eq:'', pic:`<div class="eqbig">${fmt(x)} ${sub?'−':'+'} ${fmt(y)} ≈ ?</div>`, opts:OP(est, [est+p, est-p, est+2*p], p), ans:String(est), cls:'txt', ok:`${fmt(x)} ${sub?'−':'+'} ${fmt(y)} = ${fmt(r)}, perto de ${fmt(est)}.`, dica:'Arredonde cada número e faça a conta de cabeça.' }; } });
  ADD(3, est3);

  /* ---------- Módulo 4 · Multiplicação ---------- */
  const dob3 = U({ ano, id:'dob3', title:'Dobro, triplo e quádruplo', bncc:'EF03MA07', color:'#d84315',
    intro:[ { p:'Triplo de 6 = 18', s:'Dobro é duas vezes. Triplo é três vezes. Quádruplo é quatro vezes. O triplo de seis é seis mais seis mais seis: dezoito.', html:D.grupos(3,6) } ],
    gen(l){ const k = [2,pick([2,3]),pick([2,3,4]),pick([3,4])][l-1], n = rnd(2, l===4?25:10), nm = {2:'dobro',3:'triplo',4:'quádruplo'}[k];
      return { t:'conta', pic: l===1 ? D.grupos(k,n>9?9:n) : '', p:`O ${nm} de ${n}`, s:`Quanto é o ${nm} de ${n}?`, eq:`${k} × ${n} = {?}`, ans:k*n, ok:`${k} vezes ${n} = ${k*n}.`, dica:`${nm[0].toUpperCase()+nm.slice(1)} = ${k} vezes.` }; } });
  const cmb3 = U({ ano, id:'cmb3', title:'Quantas combinações?', bncc:'EF03MA07', color:'#5e35b1',
    intro:[ { p:'3 camisetas e 2 bermudas', s:'Com três camisetas e duas bermudas, cada camiseta combina com as duas bermudas. São três vezes dois: seis roupas diferentes.', html:D.arranjo(2,3,'#7e57c2') } ],
    gen(l){ const P = [['camisetas','bermudas'],['sabores de sorvete','tipos de casquinha'],['pães','recheios'],['sucos','frutas']], [a,b] = pick(P), x = rnd(2, l<=2?3:5), y = rnd(2, l<=2?3:4);
      return { t:'conta', pic: l<=2 ? D.arranjo(y,x,'#7e57c2') : '', p:`${x} ${a} e ${y} ${b}. Quantas combinações?`, s:`Com ${x} ${a} e ${y} ${b}, quantas combinações diferentes dá para fazer?`, eq:`${x} × ${y} = {?}`, ans:x*y, ok:`${x} × ${y} = ${x*y} combinações.`, dica:`Cada um dos ${x} combina com os ${y}.` }; } });
  ADD(4, dob3, cmb3);

  /* ---------- Módulo 5 · Divisão e partes ---------- */
  const qcb3 = U({ ano, id:'qcb3', title:'Quantos grupos cabem?', bncc:'EF03MA08', color:'#00838f',
    intro:[ { p:'20 ovos, caixas de 4', s:'Temos vinte ovos e cada caixa leva quatro. Quantas caixas enchemos? Vá tirando de quatro em quatro: cinco caixas.', html:D.grupos(5,4) } ],
    gen(l){ const g = pick(l===1?[2,5]:[2,3,4,5,6]), k = rnd(2, l===4?9:6), n = g*k, it = pick([['ovos','caixas'],['alunos','equipes'],['flores','vasos'],['figurinhas','pacotes']]);
      return { t:'conta', pic: l<=2 ? D.grupos(k,g) : '', p:`${n} ${it[0]}, ${g} em cada. Quantos ${it[1]}?`, s:`São ${n} ${it[0]}, com ${g} em cada um. Quantos ${it[1]} dá para formar?`, eq:`${n} ÷ ${g} = {?}`, ans:k, ok:`${n} ÷ ${g} = ${k}.`, dica:`Conte de ${g} em ${g} até chegar a ${n}.` }; } });
  const tbd3 = U({ ano, id:'tbd3', title:'Divisão e tabuada', bncc:'EF03MA08', color:'#c2185b',
    intro:[ { p:'18 ÷ 3 = 6', s:'Para dividir dezoito por três, pense na tabuada do três: três vezes quanto dá dezoito? Seis. Então dezoito dividido por três é seis.', html:`<div class="eqbig">3 × 6 = 18<br>18 ÷ 3 = 6</div>` } ],
    gen(l){ const d = pick([[2,5,10],[2,3,4,5,10],[2,3,4,5,6],[3,4,6,7,8,9]][l-1]), q = rnd(2, l===4?9:10), n = d*q;
      return { t:'conta', p:'Quanto dá?', s:`Quanto é ${n} dividido por ${d}?`, eq:`${n} ÷ ${d} = {?}`, ans:q, ok:`${d} × ${q} = ${n}.`, dica:`Pense: ${d} vezes quanto dá ${n}?`, ajuda: l===1?`${d} × ? = ${n}`:'' }; } });
  ADD(5, qcb3, tbd3);

  /* ---------- Módulo 6 · Sequências e igualdades ---------- */
  const reg3 = U({ ano, id:'reg3', title:'Qual é a regra?', bncc:'EF03MA10', color:'#5d4037',
    intro:[ { p:'5, 10, 20, 40', s:'Às vezes a regra é somar. Às vezes é multiplicar. Aqui cada número é o dobro do anterior: cinco, dez, vinte, quarenta.', html:`<div class="eqbig">5, 10, 20, 40 → ×2</div>` } ],
    gen(l){ const tipo = l<=2 ? '+' : pick(['+','-','×']); const p = tipo==='×' ? pick([2,3]) : pick([5,10,25,50,100]); const a = tipo==='×' ? rnd(1,5) : tipo==='-' ? rnd(500,900) : rnd(0,200);
      const seq = Array.from({length:4},(_,i)=> tipo==='+' ? a+p*i : tipo==='-' ? a-p*i : a*p**i);
      const rule = `${tipo==='-'?'−':tipo}${p}`, al = tipo==='×' ? [`+${seq[1]-seq[0]}`, `×${p+1}`] : [`${tipo==='+'?'−':'+'}${p}`, `${tipo==='-'?'−':'+'}${p*2}`, `×2`];
      if (l===4) { const nx = tipo==='+' ? a+p*4 : tipo==='-' ? a-p*4 : a*p**4; return { t:'conta', p:'Qual é o próximo?', s:'Descubra a regra. Qual é o próximo número?', eq:`${seq.join(', ')}, {?}`, ans:nx, ok:`A regra é ${rule}.`, dica:'Compare dois vizinhos: some, tire ou multiplique?' }; }
      return { t:'opc', pic:`<div class="eqbig">${seq.join(', ')}, ...</div>`, p:'Qual é a regra?', s:'Que regra transforma cada número no próximo?', opts:shuffle([rule, ...al.slice(0,2)]).map(v=>O(v,v)), ans:rule, cls:'txt', ok:`A regra é ${rule}.`, dica:'Veja o que acontece do primeiro para o segundo número, e confira no terceiro.' }; } });
  const eqf3 = U({ ano, id:'eqf3', title:'Contas que dão o mesmo', bncc:'EF03MA11', color:'#1565c0',
    intro:[ { p:'12 + 8 = 10 + 10', s:'Doze mais oito dá vinte. Dez mais dez também dá vinte. As duas contas são iguais, por isso usamos o sinal de igual.', html:`<div class="eqbig">12 + 8 = 10 + 10</div>` } ],
    gen(l){ const a = rnd(5, l<=2?20:60), b = rnd(3, l<=2?20:40), t = a+b, c = rnd(2, t-2);
      if (l===4){ const x = 2*rnd(2,5), y = rnd(2,9), z = pick([2,4].filter(k=>x*y%k===0)); return { t:'conta', p:'Complete a igualdade', s:`${x} vezes ${y} é igual a ${z} vezes quanto?`, eq:`${x} × ${y} = ${z} × {?}`, ans:x*y/z, ok:`Os dois lados dão ${x*y}.`, dica:`Calcule ${x} × ${y} e pense: ${z} vezes quanto dá isso?` }; }
      return { t:'conta', p:'Complete a igualdade', s:`${a} mais ${b} é igual a ${c} mais quanto?`, eq:`${a} + ${b} = ${c} + {?}`, ans:t-c, ok:`Os dois lados dão ${t}.`, dica:`Calcule ${a} + ${b}. Quanto falta de ${c} até lá?` }; } });
  ADD(6, reg3, eqf3);

  /* ---------- Módulo 7 · Localização e figuras ---------- */
  const are3 = U({ ano, id:'are3', title:'Contar quadradinhos', bncc:'EF03MA21', color:'#ef6c00',
    intro:[ { p:'A figura ocupa 6 quadradinhos', s:'Para comparar o tamanho de duas figuras na malha, conte quantos quadradinhos cada uma ocupa.', html:D.malha(6,4,[[1,1],[2,1],[3,1],[1,2],[2,2],[3,2]]) } ],
    gen(l){ const fig = (w,h,c0,r0,cor) => { const cs = []; for (let i=0;i<w;i++) for (let j=0;j<h;j++) cs.push([c0+i,r0+j,cor]); if (l>=3 && w>1 && h>1) cs.pop(); return cs; };
      const w1 = rnd(1,4), h1 = rnd(1,3), w2 = rnd(1,4), h2 = rnd(1,3), A = fig(w1,h1,0,0,'#81d4fa'), B = fig(w2,h2,5,0,'#ffcc80');
      if (l<=2 || A.length===B.length) return { t:'conta', pic:D.malha(9,4,A), p:'Quantos quadradinhos?', s:'Quantos quadradinhos a figura azul ocupa?', eq:'{?}', ans:A.length, ok:`${A.length} quadradinhos.`, dica:'Conte linha por linha.' };
      const ans = A.length>B.length ? 'azul' : 'laranja';
      return { t:'opc', pic:D.malha(9,4,[...A,...B]), p:'Qual figura ocupa mais quadradinhos?', s:'Qual figura ocupa mais espaço: a azul ou a laranja?', opts:[O('azul','Azul'),O('laranja','Laranja')], ans, cls:'txt', ok:`Azul ${A.length}, laranja ${B.length}.`, dica:'Conte os quadradinhos de cada uma.' }; } });
  ADD(7, are3);

  /* ---------- Módulo 9 · Chance, tabelas e gráficos ---------- */
  const dup3 = U({ ano, id:'dup3', title:'Tabela de dupla entrada', bncc:'EF03MA26, EF03MA27', color:'#00695c',
    intro:[ { p:'Linha e coluna', s:'Nesta tabela, cada linha é uma turma e cada coluna é um brinquedo. Ache a linha da turma e desça na coluna do brinquedo.', html:D.tabela(['','Pipa','Bola'],[['3º A','8','12'],['3º B','10','9']]) } ],
    gen(l){ const T = ['3º A','3º B'], B = shuffle(['Pipa','Bola','Pião','Corda']).slice(0, l===1?2:3), v = T.map(()=>B.map(()=>rnd(2,15)));
      const tb = D.tabela(['', ...B], T.map((t,i)=>[t, ...v[i].map(String)]));
      const i = rnd(0,1), j = rnd(0,B.length-1);
      if (l<=2) return { t:'conta', pic:tb, p:`${T[i]}: quantos votos para ${B[j]}?`, s:`Na turma ${T[i]}, quantos votaram em ${B[j]}?`, eq:'{?}', ans:v[i][j], ok:`${v[i][j]}.`, dica:'Ache a linha da turma e a coluna do brinquedo.' };
      if (l===3) return { t:'conta', pic:tb, p:`Quantos votos ${B[j]} teve nas duas turmas?`, s:`Somando as duas turmas, quantos votos teve ${B[j]}?`, eq:`${v[0][j]} + ${v[1][j]} = {?}`, ans:v[0][j]+v[1][j], ok:`${v[0][j]+v[1][j]} votos.`, dica:'Some os dois números da coluna.' };
      const s = v[i].reduce((a,b)=>a+b,0); return { t:'conta', pic:tb, p:`Quantos alunos votaram no ${T[i]}?`, s:`Quantos alunos da turma ${T[i]} votaram?`, eq:'{?}', ans:s, ok:`${v[i].join(' + ')} = ${s}.`, dica:'Some todos os números da linha.' }; } });
  const dif3 = U({ ano, id:'dif3', title:'Comparar barras', bncc:'EF03MA26, EF03MA28', color:'#ad1457',
    intro:[ { p:'Quantos a mais?', s:'No gráfico, a barra mais alta tem mais votos. Para saber quantos a mais, leia as duas barras e tire a menor da maior.', html:D.barras([['Uva',8],['Pera',5]]) } ],
    gen(l){ const ns = shuffle(['Uva','Pera','Maçã','Kiwi','Manga']).slice(0,3), vs = ns.map(()=>rnd(2, l<=2?10:20)); if (new Set(vs).size<3){ vs[0]=3; vs[1]=7; vs[2]=11; }
      const g = D.barras(ns.map((n,i)=>[n,vs[i]]), { passo: l<=2?1:2 });
      const [i,j] = shuffle([0,1,2]).slice(0,2), a = Math.max(vs[i],vs[j]), b = Math.min(vs[i],vs[j]), ma = vs[i]>vs[j]?ns[i]:ns[j], me = vs[i]>vs[j]?ns[j]:ns[i];
      if (l===1){ const k = vs.indexOf(Math.max(...vs)); return { t:'opc', pic:g, p:'Qual teve mais votos?', s:'Qual fruta teve mais votos?', opts:ns.map(n=>O(n,n)), ans:ns[k], cls:'txt', ok:`${ns[k]}: ${vs[k]} votos.`, dica:'A barra mais alta.' }; }
      return { t:'conta', pic:g, p:`${ma} teve quantos votos a mais que ${me}?`, s:`Quantos votos ${ma} teve a mais que ${me}?`, eq:`${a} − ${b} = {?}`, ans:a-b, ok:`${a-b} a mais.`, dica:'Leia a altura das duas barras e tire a menor da maior.' }; } });
  ADD(9, dup3, dif3);
});

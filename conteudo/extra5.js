/* =====================================================================
   5º ANO · unidades extras para cada módulo ter 4 unidades (20 fases)
   ===================================================================== */
window.TRILHA_CONTEUDO.push(api => {
  const { U, MODULES, rnd, pick, shuffle, D } = api;
  const ano = 5;
  const O = (v, h, a) => ({ v, h, a });
  const ADD = (k, ...us) => { const m = MODULES.find(m=>(m.ano||1)===ano && m.n.startsWith(`Módulo ${k} `)); us.forEach(u=>m.units.push(u.id)); };
  const tres = (ans, alts, min=0) => { const s = new Set([ans]); for (const a of shuffle(alts)) if (s.size<3 && a>=min) s.add(a); let k=1; while (s.size<3) s.add(ans+k++); return shuffle([...s]); };
  const fmt = n => n.toLocaleString('pt-BR');
  const OP = (ans, alts, min=0) => tres(ans, alts, min).map(v=>O(String(v), fmt(v)));
  const decS = n => String(+n.toFixed(3)).replace('.', ',');
  const NOMES = ['Bia','Léo','Ana','Davi','Lia','Caio','Nina','Théo','Rafa','Malu'];
  const UN = ['zero','um','dois','três','quatro','cinco','seis','sete','oito','nove','dez','onze','doze','treze','catorze','quinze','dezesseis','dezessete','dezoito','dezenove'];
  const DZ = ['','','vinte','trinta','quarenta','cinquenta','sessenta','setenta','oitenta','noventa'];
  const CT = ['','cento','duzentos','trezentos','quatrocentos','quinhentos','seiscentos','setecentos','oitocentos','novecentos'];
  const ate999 = n => { if (n===100) return 'cem'; const c = Math.floor(n/100), r = n%100, p = []; if (c) p.push(CT[c]); if (r) p.push(r<20 ? UN[r] : DZ[Math.floor(r/10)] + (r%10 ? ' e ' + UN[r%10] : '')); return p.join(' e '); };
  const ext = n => { const m = Math.floor(n/1000), r = n%1000; const a = m ? (m===1?'mil':ate999(m)+' mil') : ''; if (!r) return a; return a ? a + ((r<100 || r%100===0) ? ' e ' : ' ') + ate999(r) : ate999(r); };

  /* ---------- Módulo 1 · Números grandes ---------- */
  const ext5 = U({ ano, id:'ext5', title:'Ler e escrever até 999.999', bncc:'EF05MA01', color:'#3949ab',
    intro:[ { p:'Classes de três em três', s:'Separamos o número em classes de três algarismos. Quatrocentos e cinco mil e oitenta: 405.080.', html:`<div class="eqbig">quatrocentos e cinco mil e oitenta = 405.080</div>` } ],
    gen(l){ const n = l===1 ? rnd(100,999)*1000 + rnd(100,999) : l===2 ? rnd(100000,999999) : rnd(100,999)*1000 + rnd(1,99);
      if (l===4){ const s = String(n), al = [Number(s.slice(0,3)+s.slice(4)+'0'), Number(s.slice(0,3)+'0'+s.slice(3,5)), n+100000>999999?n-100000:n+100000].filter(v=>v!==n && v>0);
        return { t:'opc', pic:`<div class="eqbig" style="color:#e8780c">${ext(n)}</div>`, p:'Qual é este número?', s:`Qual é o número ${ext(n)}?`, opts:OP(n, al), ans:String(n), cls:'txt', ok:fmt(n), dica:'Cada classe tem 3 algarismos. Complete com zeros.' }; }
      return { t:'conta', pic:`<div class="eqbig" style="color:#e8780c">${ext(n)}</div>`, p:'Escreva com algarismos', s:`Escreva com algarismos: ${ext(n)}.`, eq:'{?}', ans:n, ok:fmt(n), dica:'Depois do "mil" vêm sempre três algarismos.' }; } });
  const ord5 = U({ ano, id:'ord5', title:'Reta numerada com milhares', bncc:'EF05MA01', color:'#00897b',
    intro:[ { p:'De 10 mil em 10 mil', s:'Nesta reta, cada marca vale dez mil a mais. Do zero até cem mil são dez pulos.', html:D.retaN(0,10000,10,-1,'todos',fmt) } ],
    gen(l){ const passo = [10000,1000,1000,100000][l-1], ini = l===4 ? 0 : rnd(0,8)*passo*10, k = rnd(1,9);
      return { t:'conta', pic:D.retaN(ini, passo, 10, k, 'pontas', fmt), p:`Cada marca vale ${fmt(passo)} a mais. Que número está na seta?`, s:`Cada marca vale ${passo} a mais. Que número está na seta?`, eq:'{?}', ans:ini+k*passo, ok:fmt(ini+k*passo), dica:`Conte de ${fmt(passo)} em ${fmt(passo)} a partir de ${fmt(ini)}.` }; } });
  const cls5 = U({ ano, id:'cls5', title:'Quantos milhares? Quantas centenas?', bncc:'EF05MA01', color:'#f9a825',
    intro:[ { p:'345.612 tem 345 milhares', s:'Trezentos e quarenta e cinco mil e seiscentos e doze tem trezentos e quarenta e cinco milhares inteiros e sobram seiscentos e doze.', html:D.ordens(345612,6) } ],
    gen(l){ const n = rnd(100000,999999);
      if (l<=2){ const q = l===1 ? 'milhares' : pick(['milhares','centenas']), ans = q==='milhares' ? Math.floor(n/1000) : Math.floor(n/100);
        return { t:'conta', pic:D.ordens(n,6), p:`Quantos ${q} inteiros tem ${fmt(n)}?`, s:`Quantos ${q} inteiros tem o número ${n}?`, eq:'{?}', ans, ok:`${fmt(ans)} ${q}.`, dica:`Cubra os últimos ${q==='milhares'?3:2} algarismos e leia o resto.` }; }
      const k = pick([1000,10000,100000]), ans = Math.floor(n/k)*k + (n%k ? 0 : 0);
      return { t:'conta', p:`Em ${fmt(n)}, mantenha até a casa de ${fmt(k)} e troque as ordens abaixo por zeros.`, s:`Se tirarmos tudo abaixo de ${k} no número ${n}, que número fica?`, eq:`${fmt(n)} → {?}`, ans, ok:fmt(ans), dica:'Mantenha as ordens maiores e zere as menores.' }; } });
  ADD(1, ext5, ord5, cls5);

  /* ---------- Módulo 2 · Números decimais ---------- */
  const din5 = U({ ano, id:'din5', title:'Decimais no dinheiro', bncc:'EF05MA02, EF05MA07', color:'#2e7d32',
    intro:[ { p:'R$ 3,75', s:'Três reais e setenta e cinco centavos. A vírgula separa os reais dos centavos. Os centavos são centésimos do real.', html:`${D.dinheiro([2,1,0.5,0.25])}<div class="eqbig">R$ 3,75</div>` } ],
    gen(l){ const a = rnd(100, 2000)/100, b = rnd(50, 1500)/100, x = pick(NOMES);
      if (l===1){ const c = rnd(1,99); return { t:'conta', virgula:true, p:'Escreva com vírgula', s:`Como se escreve ${Math.floor(a)} reais e ${c} centavos?`, eq:`${Math.floor(a)} reais e ${c} centavos = R$ {?}`, ans:(Math.floor(a)+c/100).toFixed(2).replace('.',','), ok:`R$ ${(Math.floor(a)+c/100).toFixed(2).replace('.',',')}.`, dica:'Centavos ocupam duas casas depois da vírgula.' }; }
      if (l<=3) return { t:'conta', virgula:true, p:`${x} gastou R$ ${a.toFixed(2).replace('.',',')} e depois R$ ${b.toFixed(2).replace('.',',')}. Quanto ao todo?`, s:`${x} gastou ${a.toFixed(2).replace('.',',')} reais e depois ${b.toFixed(2).replace('.',',')}. Quanto gastou ao todo?`, eq:'R$ {?}', ans:(a+b).toFixed(2).replace('.',','), ok:`R$ ${(a+b).toFixed(2).replace('.',',')}.`, dica:'Arme a conta com vírgula embaixo de vírgula.' };
      const p = Math.max(a,b), pago = Math.ceil(p/10)*10 + (p%10===0?10:0); return { t:'conta', virgula:true, p:`Comprou por R$ ${p.toFixed(2).replace('.',',')} e pagou com R$ ${pago}. Troco?`, s:`A compra deu ${p.toFixed(2).replace('.',',')} reais e foi paga com ${pago} reais. Qual é o troco?`, eq:'R$ {?}', ans:(pago-p).toFixed(2).replace('.',','), ok:`R$ ${(pago-p).toFixed(2).replace('.',',')}.`, dica:`Faça ${pago},00 − ${p.toFixed(2).replace('.',',')}.` }; } });
  const x105 = U({ ano, id:'x105', title:'Vezes 10 e dividido por 10 com vírgula', bncc:'EF05MA08', color:'#c62828',
    intro:[ { p:'2,5 × 10 = 25', s:'Multiplicar por dez anda a vírgula uma casa para a direita. Dividir por dez anda uma casa para a esquerda.', html:`<div class="eqbig">2,5 × 10 = 25<br>2,5 ÷ 10 = 0,25</div>` } ],
    gen(l){ const k = pick(l<=2?[10]:[10,100]), mul = l===1 || Math.random()<.5, x = rnd(11, 999)/ (l===1||!mul?10:100), r = mul ? x*k : x/k;
      return { t:'conta', virgula:true, p:'Quanto dá?', s:`Quanto é ${decS(x)} ${mul?'vezes':'dividido por'} ${k}?`, eq:`${decS(x)} ${mul?'×':'÷'} ${k} = {?}`, ans:decS(r), ok:decS(r), dica:`A vírgula anda ${k===10?'uma casa':'duas casas'} para a ${mul?'direita':'esquerda'}.` }; } });
  const arr5 = U({ ano, id:'arr5', title:'Arredondar decimais', bncc:'EF05MA02', color:'#6d4c41',
    intro:[ { p:'3,7 está perto do 4', s:'Na reta de três a quatro, três vírgula sete fica mais perto do quatro. Arredondando para o inteiro mais próximo: quatro.', html:D.retaN(3,0.1,10,7,'pontas',v=>decS(v)) } ],
    gen(l){ const a = rnd(0,20), k = pick([1,2,3,4,6,7,8,9]), x = a + k/10 + (l>=3 ? rnd(1,9)/100 : 0), ans = Math.round(x);
      return { t:'opc', pic: l<=2 ? D.retaN(a,0.1,10,k,'pontas',v=>decS(v)) : `<div class="eqbig">${decS(x)}</div>`, p:`Arredonde ${decS(x)}: fica mais perto de ${a} ou de ${a+1}?`, s:`${decS(x)} fica mais perto de ${a} ou de ${a+1}?`, opts:[O(String(a),String(a)),O(String(a+1),String(a+1))], ans:String(ans), cls:'txt', ok:`${decS(x)} ≈ ${ans}.`, dica:'Olhe os décimos: 5 ou mais sobe.' }; } });
  ADD(2, din5, x105, arr5);

  /* ---------- Módulo 3 · Frações e porcentagem ---------- */
  const fre5 = U({ ano, id:'fre5', title:'Frações na reta', bncc:'EF05MA03, EF05MA04', color:'#ef6c00',
    intro:[ { p:'De 0 a 1 em quartos', s:'Divida o pedaço de zero a um em quatro partes iguais. A seta na terceira marca mostra três quartos.', html:D.retaN(0,1,4,3,'pontas') } ],
    gen(l){ const d = pick(l===1?[2,4]:[3,4,5,6,8,10]), n = rnd(1, l===4 ? 2*d-1 : d-1), ini = 0, tot = l===4 ? 2*d : d;
      return { t:'conta', pic:D.retaN(ini, 1, tot, n, 'pontas', v=> v===0?'0': v%d===0 ? String(v/d) : ''), p:`De 0 a 1 há ${d} partes. Na fração da seta, qual é o número de cima?`, s:`A distância de zero a um foi dividida em ${d} partes. Que fração está na seta? Diga o número de cima.`, eq:`${D.fr('{?}', d)}`, ans:n, ok:`${n}/${d}.`, dica:`Conte quantas partes de ${d} vão do zero até a seta.` }; } });
  const fsm5 = U({ ano, id:'fsm5', title:'Somar frações iguais embaixo', bncc:'EF05MA03', color:'#c2185b',
    intro:[ { p:'2/8 + 3/8 = 5/8', s:'Quando o número de baixo é igual, as partes têm o mesmo tamanho. Junte as de cima: dois oitavos mais três oitavos são cinco oitavos.', html:`${D.barraFr(5,8)}<div class="eqbig">${D.fr(2,8)} + ${D.fr(3,8)} = ${D.fr(5,8)}</div>` } ],
    gen(l){ const d = pick([4,5,6,8,10]), a = rnd(1,d-2), b = rnd(1,d-1-a), sub = l>=3 && Math.random()<.5;
      const [x,y] = sub ? [a+b, b] : [a, b], r = sub ? a : a+b;
      return { t:'conta', pic: l<=2 ? D.barraFr(a+b,d) : '', p:'Quanto dá? Diga o número de cima.', s:`Quanto é ${x} sobre ${d} ${sub?'menos':'mais'} ${y} sobre ${d}? Diga o número de cima.`, eq:`${D.fr(x,d)} ${sub?'−':'+'} ${D.fr(y,d)} = ${D.fr('{?}',d)}`, ans:r, ok:`${r}/${d}.`, dica:'O de baixo fica igual. Só faça a conta com os de cima.' }; } });
  ADD(3, fre5, fsm5);

  /* ---------- Módulo 4 · Operações ---------- */
  const m225 = U({ ano, id:'m225', title:'Multiplicar por dois algarismos', bncc:'EF05MA08', color:'#d84315',
    intro:[ { p:'23 × 14 = 23 × 10 + 23 × 4', s:'Separe o catorze em dez e quatro. Vinte e três vezes dez é duzentos e trinta. Vinte e três vezes quatro é noventa e dois. Juntos: trezentos e vinte e dois.', html:`<div class="eqbig">230 + 92 = 322</div>` } ],
    gen(l){ const a = rnd(12, l<=2?49:99), d = rnd(1, l===1?1:4), u = rnd(1,9), b = d*10+u;
      if (l<=2) return { t:'conta', p:'Junte as partes', s:`${a} vezes ${b} é ${a*d*10} mais ${a} vezes ${u}. Quanto dá?`, eq:`${a} × ${b} = ${a*d*10} + {?}`, ans:a*u, ok:`${a} × ${u} = ${a*u}; total ${fmt(a*b)}.`, dica:`Calcule ${a} × ${u}.` };
      return { t:'conta', p:'Quanto dá?', s:`Quanto é ${a} vezes ${b}?`, eq:`${a} × ${b} = {?}`, ans:a*b, ok:`${a*d*10} + ${a*u} = ${fmt(a*b)}.`, dica:`Separe ${b} em ${d*10} + ${u}.` }; } });
  ADD(4, m225);

  /* ---------- Módulo 5 · Contagem, igualdades e proporção ---------- */
  const rec5 = U({ ano, id:'rec5', title:'Receitas e proporção', bncc:'EF05MA12', color:'#5e35b1',
    intro:[ { p:'Dobrar a receita', s:'A receita leva três ovos para seis pessoas. Para doze pessoas, dobramos tudo: seis ovos.', html:D.tabela(['Pessoas','6','12'],[['Ovos','3','6']]) } ],
    gen(l){ const k = pick(l===1?[2]:l===2?[2,3]:[2,3,4,5]), ing = pick([['ovos',rnd(2,4)],['xícaras de farinha',rnd(2,3)],['colheres de açúcar',rnd(3,6)]]), p = pick([4,5,6]);
      if (l===4){ const m = rnd(1,3)*ing[1]; return { t:'conta', pic:D.tabela(['Pessoas',String(p),'?'],[[ing[0][0].toUpperCase()+ing[0].slice(1),String(ing[1]),String(m*k)]]), p:'Para quantas pessoas?', s:`Com ${ing[1]} ${ing[0]} a receita serve ${p} pessoas. Com ${m*k} ${ing[0]}, serve quantas?`, eq:'{?} pessoas', ans:p*m*k/ing[1], ok:`${m*k} ÷ ${ing[1]} = ${m*k/ing[1]} vezes; ${p*m*k/ing[1]} pessoas.`, dica:'Quantas vezes a quantidade aumentou?' }; }
      return { t:'conta', pic:D.tabela(['Pessoas',String(p),String(p*k)],[[ing[0][0].toUpperCase()+ing[0].slice(1),String(ing[1]),'?']]), p:`Para ${p*k} pessoas, quantos?`, s:`A receita usa ${ing[1]} ${ing[0]} para ${p} pessoas. Para ${p*k} pessoas, quantas?`, eq:`${ing[1]} × ${k} = {?}`, ans:ing[1]*k, ok:`${k} vezes mais: ${ing[1]*k}.`, dica:`As pessoas aumentaram ${k} vezes. Os ingredientes também.` }; } });
  ADD(5, rec5);

  /* ---------- Módulo 6 · Plano cartesiano e figuras ---------- */
  const angS = g => { const r = g*Math.PI/180, x = 30+130*Math.cos(r), y = 150-130*Math.sin(r);
    return `<svg class="dsn" viewBox="0 0 200 170" style="width:calc(150px*var(--z))"><path d="M30 150h150M30 150L${x.toFixed(1)} ${y.toFixed(1)}" stroke="#163040" stroke-width="6" stroke-linecap="round"/>${g===90?'<path d="M30 128h22v22" fill="none" stroke="#e53935" stroke-width="4"/>':`<path d="M64 150A34 34 0 0 0 ${(30+34*Math.cos(r)).toFixed(1)} ${(150-34*Math.sin(r)).toFixed(1)}" fill="none" stroke="#e53935" stroke-width="4"/>`}</svg>`; };
  const ang5 = U({ ano, id:'ang5', title:'Agudo, reto e obtuso', bncc:'EF05MA17', color:'#00838f',
    intro:[ { p:'Três tipos de ângulo', s:'O ângulo reto é como o canto de um caderno. Menor que o reto é agudo. Maior que o reto é obtuso.', html:`<div class="objrow">${angS(45)}${angS(90)}${angS(135)}</div><div class="eqbig">agudo · reto · obtuso</div>` } ],
    gen(l){ const tipo = pick(['agudo','reto','obtuso']), g = tipo==='reto' ? 90 : tipo==='agudo' ? rnd(l>=3?60:20, l>=3?80:60) : rnd(l>=3?100:120, l>=3?120:160);
      if (l===4){ const gs = shuffle([rnd(25,75), 90, rnd(110,160)]), alvo = gs.find(x=> tipo==='reto'?x===90: tipo==='agudo'?x<90:x>90);
        return { t:'opc', p:`Toque no ângulo <em>${tipo}</em>`, s:`Qual destes ângulos é ${tipo}?`, opts:gs.map(x=>O(String(x), angS(x), `ângulo`)), ans:String(alvo), cls:'cenas', ok:`Esse é ${tipo}.`, dica:'Compare com o canto de um caderno (reto).' }; }
      return { t:'opc', pic:angS(g), p:'Que tipo de ângulo é?', s:'Este ângulo é agudo, reto ou obtuso?', opts:['agudo','reto','obtuso'].map(v=>O(v,v[0].toUpperCase()+v.slice(1))), ans:tipo, cls:'txt', ok:`É ${tipo}.`, dica:'Reto = canto do caderno. Menor = agudo. Maior = obtuso.' }; } });
  ADD(6, ang5);

  /* ---------- Módulo 7 · Medidas, área e volume ---------- */
  const tem5 = U({ ano, id:'tem5', title:'Horas, minutos e segundos', bncc:'EF05MA19', color:'#7b1fa2',
    intro:[ { p:'1 hora = 60 minutos', s:'Uma hora tem sessenta minutos. Um minuto tem sessenta segundos. Duas horas e meia são cento e cinquenta minutos.', html:`<div class="eqbig">1 h = 60 min<br>1 min = 60 s</div>` } ],
    gen(l){ if (l===1){ const h = rnd(2,5); return { t:'conta', p:`${h} horas são quantos minutos?`, s:`${h} horas são quantos minutos?`, eq:`${h} h = {?} min`, ans:h*60, ok:`${h} × 60 = ${h*60}.`, dica:'Cada hora tem 60 minutos.' }; }
      if (l===2){ const h = rnd(1,4), m = pick([15,30,45]); return { t:'conta', p:`${h} h ${m} min em minutos`, s:`${h} hora${h>1?'s':''} e ${m} minutos são quantos minutos?`, eq:`${h} h ${m} min = {?} min`, ans:h*60+m, ok:`${h*60} + ${m} = ${h*60+m}.`, dica:`${h} × 60 e depois some ${m}.` }; }
      if (l===3){ const m = rnd(2,9); return { t:'conta', p:`${m} minutos em segundos`, s:`${m} minutos são quantos segundos?`, eq:`${m} min = {?} s`, ans:m*60, ok:`${m} × 60 = ${m*60}.`, dica:'Cada minuto tem 60 segundos.' }; }
      const t = rnd(70, 290); return { t:'conta', p:`${t} minutos: quantas horas inteiras?`, s:`${t} minutos dão quantas horas inteiras?`, eq:`${t} min = {?} h e ${t%60} min`, ans:Math.floor(t/60), ok:`${Math.floor(t/60)} h ${t%60} min.`, dica:'Quantos 60 cabem? O que sobra são os minutos.' }; } });
  ADD(7, tem5);

  /* ---------- Módulo 8 · Probabilidade e gráficos ---------- */
  const linha = (vs, rot) => { const W = 520, H = 200, o = 40, mx = Math.ceil(Math.max(...vs)/5)*5, dx = (W-o-20)/(vs.length-1);
    let b = ''; for (let v=0; v<=mx; v+=5){ const y = 10+H-v/mx*H; b += `<line x1="${o}" y1="${y}" x2="${W}" y2="${y}" stroke="#eceff1" stroke-width="2"/><text x="${o-6}" y="${y+5}" text-anchor="end" font-size="15" font-weight="800" fill="#163040">${v}</text>`; }
    const pts = vs.map((v,i)=>[o+10+i*dx, 10+H-v/mx*H]);
    b += `<polyline points="${pts.map(p=>p.join(',')).join(' ')}" fill="none" stroke="#e53935" stroke-width="4"/>` + pts.map(([x,y],i)=>`<circle cx="${x}" cy="${y}" r="7" fill="#e53935"/><text x="${x}" y="${H+34}" text-anchor="middle" font-size="15" font-weight="800" fill="#163040">${rot[i]}</text>`).join('');
    return `<svg class="dsn barras" viewBox="0 0 ${W+10} ${H+44}" style="width:min(94%,calc(640px*var(--z)))">${b}</svg>`; };
  const DIAS = ['seg','ter','qua','qui','sex','sáb','dom'];
  const lin5 = U({ ano, id:'lin5', title:'Gráfico de linhas', bncc:'EF05MA24, EF05MA25', color:'#00695c',
    intro:[ { p:'Temperatura da semana', s:'O gráfico de linhas mostra como algo muda com o tempo. Cada ponto é a temperatura de um dia. A linha sobe quando esquenta e desce quando esfria.', html:linha([22,25,24,28,30],DIAS) } ],
    gen(l){ const n = l===1?4:5; let vs; do vs = Array.from({length:n},()=>rnd(15,34)); while (new Set(vs).size<n);
      const rot = DIAS.slice(0,n), g = linha(vs, rot), i = rnd(0,n-1);
      if (l===1) return { t:'conta', pic:g, p:`Qual a temperatura na ${rot[i]}?`, s:`Leia o gráfico. Qual foi a temperatura no dia ${rot[i]}?`, eq:'{?} °C', ans:vs[i], ok:`${vs[i]} graus.`, dica:'Ache o ponto do dia e olhe a altura dele no eixo.', ajuda:'As linhas de fundo vão de 5 em 5.' };
      if (l===2){ const k = vs.indexOf(Math.max(...vs)); return { t:'opc', pic:g, p:'Qual foi o dia mais quente?', s:'Em qual dia fez mais calor?', opts:rot.map(r=>O(r,r)), ans:rot[k], cls:'txt', ok:`${rot[k]}: ${vs[k]} °C.`, dica:'O ponto mais alto.' }; }
      const j = Math.min(n-1, i+1), a = Math.max(vs[i],vs[j]), b = Math.min(vs[i],vs[j]); const ii = i===j ? i-1 : i;
      return { t:'conta', pic:g, p:`Diferença entre ${rot[ii]} e ${rot[j]}`, s:`Quantos graus de diferença entre ${rot[ii]} e ${rot[j]}?`, eq:`${Math.max(vs[ii],vs[j])} − ${Math.min(vs[ii],vs[j])} = {?}`, ans:Math.abs(vs[ii]-vs[j]), ok:`${Math.abs(vs[ii]-vs[j])} graus.`, dica:'Leia os dois pontos e tire o menor do maior.' }; } });
  const frp5 = U({ ano, id:'frp5', title:'Que parte da turma?', bncc:'EF05MA25', color:'#ad1457',
    intro:[ { p:'10 de 30 = 1/3', s:'Numa turma de trinta alunos, dez preferem futebol. Dez de trinta é um terço da turma.', html:`${D.barras([['Futebol',10],['Vôlei',12],['Dança',8]])}<div class="eqbig">10 de 30 = ${D.fr(1,3)}</div>` } ],
    gen(l){ const tot = pick([20,24,30,40]), d = pick([2,4,5,10].filter(x=>tot%x===0)), a = tot/d; const b = rnd(1, tot-a-1), c = tot-a-b;
      const g = D.barras([['Futebol',a],['Vôlei',b],['Dança',c]], {passo: tot>24?5:2});
      if (l<=2) return { t:'conta', pic:g, p:'Quantos alunos ao todo?', s:'Some as três barras. Quantos alunos responderam?', eq:`${a} + ${b} + ${c} = {?}`, ans:tot, ok:`${tot} alunos.`, dica:'Leia cada barra e some.' };
      return { t:'opc', pic:g, p:`A turma tem ${tot} alunos. Que fração prefere futebol?`, s:`A turma tem ${tot} alunos. Que fração prefere futebol?`, opts:shuffle([d, d===2?4:2, d===10?5:10]).map(x=>O(String(x), D.fr(1,x))), ans:String(d), cls:'txt', ok:`${a} de ${tot} = 1/${d}.`, dica:`Quantas vezes ${a} cabe em ${tot}?` }; } });
  ADD(8, lin5, frp5);
});

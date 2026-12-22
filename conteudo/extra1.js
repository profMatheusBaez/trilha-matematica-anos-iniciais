/* =====================================================================
   1º ANO · unidades extras para cada módulo ter 4 unidades (20 fases)
   ===================================================================== */
window.TRILHA_CONTEUDO.push(api => {
  const { U, MODULES, rnd, pick, shuffle, D, NUM, FRUIT, FRUITS, NOME, objs } = api;
  const ano = 1;
  const O = (v, h, a) => ({ v, h, a });
  const ADD = (k, ...us) => { const m = MODULES.find(m=>(m.ano||1)===ano && m.n.startsWith(`Módulo ${k} `)); us.forEach(u=>m.units.push(u.id)); };
  const tres = (ans, alts, min=0) => { const s = new Set([ans]); for (const a of shuffle(alts)) if (s.size<3 && a>=min) s.add(a); let k=1; while (s.size<3) s.add(ans+k++); return shuffle([...s]); };
  const cesto = (n, f) => n<=10 ? `<div class="groups"><div class="basket">${objs(n,f)}</div></div>` : `<div class="groups"><div class="basket">${objs(10,f)}</div><div class="basket b">${objs(n-10,f)}</div></div>`;
  const fr = (f, w=44) => `<span style="display:inline-block;width:calc(${w}px*var(--z));vertical-align:middle">${FRUIT[f]}</span>`;
  const NOMES = ['Bia','Léo','Ana','Davi','Lia','Caio'];
  const ORDIN = ['primeiro','segundo','terceiro','quarto','quinto'];

  /* ---------- Módulo 1 · Números ao nosso redor ---------- */
  const qtd1 = U({ ano, id:'qtd1', title:'Quantos tem? Até 20', bncc:'EF01MA02', color:'#e53935',
    intro:[ { p:'Conte tocando', s:'Toque em cada fruta e conte junto: um, dois, três... O último número que você falar é quantas frutas tem.', html:cesto(6,'maca') },
            { p:'Mais de dez', s:'Quando passa de dez, o primeiro cesto fica cheio com dez. Depois continue: onze, doze, treze.', html:cesto(13,'laranja') } ],
    gen(l){ const n = [rnd(3,6), rnd(5,10), rnd(10,15), rnd(11,20)][l-1], f = pick(FRUITS);
      return { t:'conta', pic:cesto(n,f), p:`${f==='morango'?'Quantos':'Quantas'} ${NOME[f][1]}?`, s:`${f==='morango'?'Quantos':'Quantas'} ${NOME[f][1]} tem? Toque e conte.`, eq:'{?}', ans:n, ok:`São ${NUM[n]}.`, dica:'Toque em cada uma e conte devagar. O cesto cheio tem dez.', ajuda: n>10?'Um cesto cheio = 10':'' }; } });
  const pontos = (n, cor) => { const r = Math.ceil(n/5); let b=''; for (let t=0;t<n;t++) b += `<circle cx="${16+(t%5)*28}" cy="${16+Math.floor(t/5)*28}" r="11" fill="${cor}"/>`; return `<svg class="dsn" viewBox="0 0 148 ${r*28+4}" style="width:calc(130px*var(--z))">${b}</svg>`; };
  const num1 = U({ ano, id:'num1', title:'Número e quantidade', bncc:'EF01MA01, EF01MA02', color:'#fb8c00',
    intro:[ { p:'O 4 e as quatro bolinhas', s:'O número quatro mostra quantas coisas tem. Aqui tem quatro bolinhas.', html:`<div class="eqbig">4</div>${D.bolinhas(4)}` } ],
    gen(l){ const n = [rnd(1,5), rnd(3,9), rnd(6,12), rnd(10,20)][l-1];
      const vs = tres(n, [n-1, n+1, n-2, n+2], 1);
      return { t:'opc', pic:`<div class="eqbig">${n}</div>`, p:`Toque no grupo com <em>${n}</em>`, s:`Toque no grupo que tem ${NUM[n]} bolinhas.`, opts:vs.map(v=>O(String(v), pontos(v, pick(['#1e88e5','#e53935','#43a047'])), `${v} bolinhas`)), ans:String(n), cls:'cenas', ok:`Esse grupo tem ${NUM[n]}.`, dica:'Conte as bolinhas de cada grupo. Cada fileira cheia tem 10.' }; } });
  const viz1 = U({ ano, id:'viz1', title:'Antes e depois', bncc:'EF01MA04', color:'#8e24aa',
    intro:[ { p:'Depois do 5 vem o 6', s:'Na reta, cada passo para a direita soma um. Depois do cinco vem o seis. Antes do cinco vem o quatro.', html:D.retaN(0,1,10,6,'todos') } ],
    gen(l){
      if (l<=2){ const ini = l===1?0:10, k = rnd(1,9), v = ini+k, dep = l===1 || Math.random()<.5;
        return { t:'conta', pic:D.retaN(ini,1,10,k,'todos'), p:`Que número vem ${dep?`<em>depois</em> do ${v-1}`:`<em>antes</em> do ${v+1}`}?`, s:`Que número está na seta? Ele vem ${dep?`depois do ${v-1}`:`antes do ${v+1}`}.`, eq:'{?}', ans:v, ok:`${v-1}, ${v}, ${v+1}.`, dica:'Conte a partir do número da esquerda.' }; }
      const n = l===3 ? rnd(2,30) : rnd(20,99), q = pick(['antes','depois','entre']);
      if (q==='entre') return { t:'conta', p:`Qual número fica <em>entre</em> ${n-1} e ${n+1}?`, s:`Qual número fica entre ${n-1} e ${n+1}?`, eq:`${n-1}, {?}, ${n+1}`, ans:n, ok:`${n-1}, ${n}, ${n+1}.`, dica:`Conte: ${n-1}... e o próximo?` };
      return q==='antes' ? { t:'conta', p:`Que número vem antes do ${n}?`, s:`Que número vem logo antes do ${n}?`, eq:`{?}, ${n}`, ans:n-1, ok:`Antes do ${n} vem ${n-1}.`, dica:'Antes = um a menos.' }
                         : { t:'conta', p:`Que número vem depois do ${n}?`, s:`Que número vem logo depois do ${n}?`, eq:`${n}, {?}`, ans:n+1, ok:`Depois do ${n} vem ${n+1}.`, dica:'Depois = um a mais.' };
    } });
  ADD(1, qtd1, num1, viz1);

  /* ---------- Módulo 2 · Contar e comparar ---------- */
  const OBJF = ['bola','lata','caixa','dado','casquinha','chapeu'];
  const ord1 = U({ ano, id:'ord1', title:'Primeiro, segundo, terceiro', bncc:'EF01MA01', color:'#00897b',
    intro:[ { p:'A fila começa na esquerda', s:'Na fila, o primeiro é o da ponta esquerda. Depois vem o segundo, o terceiro, o quarto e o quinto.', html:`<div class="objrow">${OBJF.slice(0,5).map((o,i)=>`<div style="text-align:center">${D.objeto(o,80)}<div style="font-weight:900">${i+1}º</div></div>`).join('')}</div>` } ],
    gen(l){ const n = l===1?3:l===2?4:5, fila = shuffle(OBJF).slice(0,n), k = rnd(0,n-1);
      return { t:'opc', p:`Toque no <em>${ORDIN[k]}</em> da fila (ela começa na esquerda ⬅)`, s:`A fila começa na esquerda. Toque no ${ORDIN[k]}.`, opts:fila.map(o=>O(o, D.objeto(o,80), D.OBJNOME[o])), ans:fila[k], cls:'cenas fila', ok:`O ${ORDIN[k]} é ${D.OBJNOME[fila[k]]}.`, dica:'Comece a contar pela esquerda: primeiro, segundo, terceiro...', ajuda: l===1?'⬅ a fila começa aqui':'' }; } });
  const fileira = (n, cor) => { let b=''; for (let t=0;t<n;t++) b += `<circle cx="${16+(t%10)*30}" cy="${16+Math.floor(t/10)*30}" r="11" fill="${cor}"/>`; return `<svg class="dsn" viewBox="0 0 304 ${Math.ceil(n/10)*30+2}" style="width:min(100%,calc(420px*var(--z)))">${b}</svg>`; };
  const dif1 = U({ ano, id:'dif1', title:'Quantos a mais?', bncc:'EF01MA03', color:'#3949ab',
    intro:[ { p:'Bia tem 5, Léo tem 3', s:'Bia tem cinco bolinhas e Léo tem três. Ligue uma com uma: sobram duas da Bia. Bia tem duas a mais.', html:`<div class="linhas2"><b>Bia</b>${fileira(5,'#e53935')}<b>Léo</b>${fileira(3,'#1e88e5')}</div>` } ],
    gen(l){ const max = [5,8,10,15][l-1], a = rnd(3,max), b = rnd(1,a-1), [x,y] = pick([['Bia','Léo'],['Ana','Davi'],['Lia','Caio']]);
      return { t:'conta', pic:`<div class="linhas2"><b>${x}</b>${fileira(a,'#e53935')}<b>${y}</b>${fileira(b,'#1e88e5')}</div>`, p:`${x} tem ${a} bolinhas; ${y}, ${b}. Quantas ${x} tem a mais?`, s:`${x} tem ${a}. ${y} tem ${b}. Quantas bolinhas ${x} tem a mais que ${y}?`, eq:'{?}', ans:a-b, ok:`${a} − ${b} = ${a-b}.`, dica:'Compare uma com uma. Conte as que sobram.' }; } });
  const est1 = U({ ano, id:'est1', title:'Mais ou menos que 10?', bncc:'EF01MA03', color:'#6d4c41',
    intro:[ { p:'Olhe sem contar uma a uma', s:'Uma fileira inteira tem dez. Se passa da fileira, tem mais de dez. Se não completa, tem menos de dez.', html:`${D.bolinhas(10,'#43a047')}${D.bolinhas(14,'#fb8c00')}` } ],
    gen(l){ let n; do n = [pick([3,4,5,16,17,18]), pick([5,6,7,13,14,15]), rnd(6,14), rnd(8,12)][l-1]; while (n===10);
      const r = n>10?'mais':'menos';
      return { t:'opc', pic:D.bolinhas(n, pick(['#1e88e5','#8e24aa','#e53935'])), p:'Tem mais ou menos que 10?', s:'Olhe as bolinhas. Tem mais de dez ou menos de dez?', opts:[O('menos','Menos de 10'),O('mais','Mais de 10')], ans:r, cls:'txt', ok:`Tem ${n}: ${r} de 10.`, dica:'Uma fileira completa tem 10 bolinhas.' }; } });
  ADD(2, ord1, dif1, est1);

  /* ---------- Módulo 3 · Números até 100 ---------- */
  const du1 = U({ ano, id:'du1', title:'Dezenas e unidades', bncc:'EF01MA07', color:'#f9a825',
    intro:[ { p:'34 = 3 dezenas e 4 unidades', s:'No trinta e quatro, o três mostra três barrinhas de dez. O quatro mostra quatro cubinhos soltos.', html:`<div class="eqbig">34</div>${D.dourado(34)}` } ],
    gen(l){ const n = rnd(11,99), d = Math.floor(n/10), u = n%10;
      if (l===1) return { t:'conta', pic:D.dourado(n), p:'Que número é?', s:'Conte as barrinhas de dez e os cubinhos. Que número é?', eq:'{?}', ans:n, ok:`${d} dezenas e ${u} unidades = ${n}.`, dica:'Cada barrinha vale 10. Conte de 10 em 10 e depois os cubinhos.' };
      if (l===2) return { t:'conta', pic:`<div class="eqbig">${n}</div>`, p:`Quantas dezenas tem o ${n}?`, s:`Quantas dezenas tem o número ${n}?`, eq:'{?} dezenas', ans:d, ok:`${n} tem ${d} dezenas.`, dica:'As dezenas são o número da esquerda.' };
      if (l===3) return { t:'conta', p:'Junte as dezenas e as unidades', s:`${d} dezenas e ${u} unidades formam que número?`, eq:`${d*10} + ${u} = {?}`, ans:n, ok:`${n}.`, dica:`${d} dezenas são ${d*10}.` };
      return { t:'opc', p:`${d} dezenas e ${u} unidades`, s:`Qual número tem ${d} dezenas e ${u} unidades?`, opts:shuffle([n, u*10+d===n?n+10:u*10+d, d+u]).map(v=>O(String(v),String(v))), ans:String(n), cls:'txt', ok:`${n}.`, dica:'Dezenas na esquerda, unidades na direita.' }; } });
  ADD(3, du1);

  /* ---------- Módulo 4 · Juntar e tirar ---------- */
  const prb1 = U({ ano, id:'prb1', title:'Probleminhas de juntar e tirar', bncc:'EF01MA08', color:'#2e7d32',
    intro:[ { p:'Uma historinha com conta', s:'Bia tinha três maçãs e ganhou mais duas. Ela juntou: três mais dois dá cinco maçãs.', html:`<div class="groups"><div class="basket">${objs(3,'maca')}</div><span class="plus">+</span><div class="basket b">${objs(2,'maca')}</div></div>` } ],
    gen(l){ const f = pick(FRUITS), x = pick(NOMES), soma = Math.random()<.5, max = [5,10,10,20][l-1];
      let a = rnd(2,max-1), b = rnd(1,Math.min(max-a, 9)); if (!soma){ b = rnd(1,a-1); }
      const pic = l<=2 ? (soma ? `<div class="groups"><div class="basket">${objs(a,f)}</div><span class="plus">+</span><div class="basket b">${objs(b,f)}</div></div>` : `<div class="groups"><div class="basket">${objs(a-b,f)}${objs(b,f,'gone')}</div></div>`) : '';
      const s = soma ? `${x} tinha ${a} ${NOME[f][a>1?1:0]} e ganhou mais ${b}. Com ${f==='morango'?'quantos':'quantas'} ficou?` : `${x} tinha ${a} ${NOME[f][1]} e comeu ${b}. ${f==='morango'?'Quantos':'Quantas'} sobraram?`;
      return { t:'conta', pic, p:s, s, eq:soma?`${a} + ${b} = {?}`:`${a} − ${b} = {?}`, ans:soma?a+b:a-b, ok:soma?`Juntou: ${a+b}.`:`Tirou: sobraram ${a-b}.`, dica:soma?'Ganhou: junte as duas quantidades.':'Comeu: tire do total.' }; } });
  ADD(4, prb1);

  /* ---------- Módulo 5 · Padrões e grupos ---------- */
  const nsq1 = U({ ano, id:'nsq1', title:'Qual número falta?', bncc:'EF01MA10', color:'#5d4037',
    intro:[ { p:'2, 4, 6, 8...', s:'Nessa sequência, cada número tem dois a mais que o anterior: dois, quatro, seis, oito. O próximo é dez.', html:`<div class="eqbig">2, 4, 6, 8, ?</div>` } ],
    gen(l){ const p = [1,pick([1,2]),pick([2,5,10]),pick([2,5,10,-1,-2])][l-1], a = p<0 ? rnd(8,20) : rnd(0, p===10?20:10), k = rnd(1,4);
      const seq = Array.from({length:5},(_,i)=>a+p*i);
      return { t:'conta', p:'Qual número falta?', s:`Descubra a regra. Qual número falta na sequência?`, eq:seq.map((v,i)=>i===k?'{?}':v).join(', '), ans:seq[k], ok:`A regra é ${p>0?'+':'−'}${Math.abs(p)}.`, dica:'Veja quanto muda de um número para o próximo.' }; } });
  const cg1 = U({ ano, id:'cg1', title:'Contar de 2 em 2 e de 5 em 5', bncc:'EF01MA10', color:'#c2185b',
    intro:[ { p:'Contar grupos', s:'Cada prato tem duas bolinhas. Conte de dois em dois: dois, quatro, seis. Fica mais rápido!', html:D.grupos(3,2) } ],
    gen(l){ const n = [2,pick([2,5]),pick([2,5,10]),pick([5,10])][l-1], k = rnd(2, n===10?5:n===5?4:6);
      return { t:'conta', pic: n===10 ? D.dourado(k*10) : D.grupos(k,n), p:`Conte de ${n} em ${n}`, s:`Cada grupo tem ${n}. Conte de ${n} em ${n}. Quantas tem ao todo?`, eq:'{?}', ans:k*n, ok:Array.from({length:k},(_,i)=>(i+1)*n).join(', ')+'.', dica:`Fale: ${n}, ${2*n}, ${3*n}...` }; } });
  ADD(5, nsq1, cg1);

  /* ---------- Módulo 6 · Onde está? ---------- */
  const perto1 = U({ ano, id:'perto1', title:'Perto e longe', bncc:'EF01MA11', color:'#00838f',
    intro:[ { p:'Perto e longe do menino', s:'A bola está pertinho do menino. A caixa está longe, lá na outra ponta.', html:`<div class="objrow" style="align-items:flex-end">${D.crianca('esq')}${D.objeto('bola',70)}<span style="width:30%"></span>${D.objeto('caixa',70)}</div>` } ],
    gen(l){ const n = l<=2?2:3, it = shuffle(OBJF).slice(0,n), pos = shuffle([0,1,2,3,4,5]).slice(0,n).sort((a,b)=>a-b), q = pick(['perto','longe']);
      const ans = q==='perto' ? it[0] : it[n-1];
      const cel = Array.from({length:6},(_,c)=>{ const i = pos.indexOf(c); return i<0 ? `<span style="flex:1"></span>` : `<button class="gopt" data-v="${it[i]}" aria-label="${D.OBJNOME[it[i]]}" style="flex:1">${D.objeto(it[i],60)}</button>`; }).join('');
      return { t:'opc', pic:`<div class="objrow perto" style="align-items:flex-end;width:100%;flex-wrap:nowrap">${D.crianca('esq')}${cel}</div>`, p:`O que está mais <em>${q}</em> do menino?`, s:`Toque no brinquedo que está mais ${q} do menino.`, ans, ok:`${D.OBJNOME[ans]} está mais ${q}.`, dica: q==='perto'?'Perto é junto do menino.':'Longe é lá na outra ponta.' }; } });
  ADD(6, perto1);

  /* ---------- Módulo 7 · Formas ao redor ---------- */
  const FACE = { cubo:'quadrado', paralelepipedo:'retangulo', cilindro:'circulo', piramide:'triangulo' };
  const face1 = U({ ano, id:'face1', title:'Carimbo das formas', bncc:'EF01MA14', color:'#ef6c00',
    intro:[ { p:'Carimbar a lata', s:'Se você passar tinta no fundo da lata e carimbar no papel, aparece um círculo.', html:`<div class="objrow">${D.solido('cilindro',110)}<div class="eqbig">→</div>${D.plana('circulo','#e57373',100)}</div>` } ],
    gen(l){ const s = pick(Object.keys(FACE)), a = FACE[s], vs = shuffle([a, ...shuffle(['quadrado','retangulo','circulo','triangulo'].filter(x=>x!==a)).slice(0, l===1?1:2)]);
      return { t:'opc', pic:D.solido(s,130), p:'Que forma o carimbo faz?', s:`Se carimbar uma parte reta do ${D.SONOME[s]}, que forma aparece?`, opts:vs.map(v=>O(v, D.plana(v,'#90caf9',80), D.PLNOME[v])), ans:a, cls:'cenas', ok:`Aparece um ${D.PLNOME[a]}.`, dica:'Olhe a parte reta, a de baixo.' }; } });
  const cntf1 = U({ ano, id:'cntf1', title:'Conte as formas', bncc:'EF01MA14', color:'#1565c0',
    intro:[ { p:'Triângulo tem 3 pontas', s:'Procure as formas iguais. O triângulo tem três lados. O quadrado tem quatro lados iguais. O círculo é redondo.', html:`<div class="objrow">${D.plana('triangulo','#ffb74d',80)}${D.plana('quadrado','#81c784',80)}${D.plana('circulo','#e57373',80)}</div>` } ],
    gen(l){ const tipos = ['triangulo','quadrado','circulo','retangulo'].slice(0, l===1?2:l===2?3:4), alvo = pick(tipos), tot = [4,6,8,9][l-1];
      const k = rnd(1, Math.min(5, tot-1)), lista = shuffle([...Array(k).fill(alvo), ...Array.from({length:tot-k},()=>pick(tipos.filter(t=>t!==alvo)))]);
      return { t:'conta', pic:`<div class="objrow" style="flex-wrap:wrap">${lista.map(t=>D.plana(t, pick(['#90caf9','#ffcc80','#a5d6a7','#f48fb1']), 64)).join('')}</div>`, p:`Quantos ${D.PLNOME[alvo]}s?`, s:`Conte. Quantos ${D.PLNOME[alvo]}s tem?`, eq:'{?}', ans:k, ok:`São ${NUM[k]}.`, dica:`Procure só os ${D.PLNOME[alvo]}s, um por um.` }; } });
  ADD(7, face1, cntf1);

  /* ---------- Módulo 8 · Medir e o tempo ---------- */
  const lapis = (n, cor, w=46) => `<svg class="dsn" viewBox="0 0 ${n*w+60} 120" style="width:min(94%,calc(${(n*w+60)*1.4}px*var(--z)))"><rect x="10" y="14" width="${n*w}" height="34" rx="6" fill="${cor}" stroke="#163040" stroke-width="3"/><path d="M${10+n*w} 14l40 17-40 17z" fill="#ffe0b2" stroke="#163040" stroke-width="3"/>${Array.from({length:n},(_,i)=>`<rect x="${12+i*w}" y="70" width="${w-4}" height="22" rx="11" fill="none" stroke="${i%2?'#546e7a':'#90a4ae'}" stroke-width="5"/>`).join('')}</svg>`;
  const clip1 = U({ ano, id:'clip1', title:'Medir com clipes', bncc:'EF01MA15', color:'#7b1fa2',
    intro:[ { p:'O lápis mede 5 clipes', s:'Coloque os clipes um atrás do outro, sem buraco. O lápis tem o tamanho de cinco clipes.', html:lapis(5,'#ffb300') } ],
    gen(l){ const n = [rnd(2,5), rnd(3,7), rnd(4,9), rnd(5,10)][l-1], svg = lapis(n, pick(['#ffb300','#e53935','#43a047','#1e88e5']));
      return { t:'conta', pic:svg, p:'Quantos clipes mede?', s:'Conte os clipes embaixo do lápis. Quantos clipes ele mede?', eq:'{?} clipes', ans:n, ok:`Mede ${NUM[n]} clipes.`, dica:'Conte cada clipe, da esquerda para a direita.' }; } });
  const DIA = [['acordar','tomar café'],['tomar café','almoçar'],['almoçar','jantar'],['jantar','dormir'],['tomar banho','dormir'],['ir à escola','voltar da escola'],['plantar a semente','a flor nascer']];
  const dia1 = U({ ano, id:'dia1', title:'O que vem antes?', bncc:'EF01MA16', color:'#ad1457',
    intro:[ { p:'Manhã, tarde e noite', s:'De manhã a gente acorda e toma café. À tarde, depois do almoço, brinca. À noite janta e dorme.', html:`<div class="eqbig">☀ manhã → tarde → noite ☾</div>` } ],
    gen(l){ const [a,b] = pick(DIA), q = l>=3 && Math.random()<.5 ? 'depois' : 'antes', ans = q==='antes'?a:b;
      return { t:'opc', p:`O que acontece <em>${q}</em>?`, s:`O que acontece ${q}: ${a} ou ${b}?`, opts:shuffle([O(a,a),O(b,b)]), ans, cls:'txt', ok:`Primeiro ${a}, depois ${b}.`, dica:'Pense no seu dia, do começo ao fim.' }; } });
  ADD(8, clip1, dia1);

  /* ---------- Módulo 9 · Dinheiro, chance e gráficos ---------- */
  const tab1 = U({ ano, id:'tab1', title:'Ler a tabela', bncc:'EF01MA21', color:'#00695c',
    intro:[ { p:'A tabela organiza', s:'A tabela mostra quantas frutas tem de cada tipo. Ache a fruta na coluna da esquerda e leia o número ao lado.', html:D.tabela(['Fruta','Quantas'],[[fr('maca'),'4'],[fr('pera'),'2']]) } ],
    gen(l){ const fs = shuffle(FRUITS).slice(0, l===1?2:3), vs = shuffle([1,2,3,4,5,6,7,8,9]).slice(0, fs.length);
      const tb = D.tabela(['Fruta','Quantas'], fs.map((f,i)=>[fr(f), String(vs[i])]));
      if (l<=2){ const i = rnd(0,fs.length-1); return { t:'conta', pic:tb, p:`${fs[i]==='morango'?'Quantos':'Quantas'} ${NOME[fs[i]][1]}?`, s:`Leia a tabela. ${fs[i]==='morango'?'Quantos':'Quantas'} ${NOME[fs[i]][1]} tem?`, eq:'{?}', ans:vs[i], ok:`${vs[i]} ${NOME[fs[i]][1]}.`, dica:'Ache a fruta e olhe o número do lado.' }; }
      if (l===3){ const q = pick(['mais','menos']), i = vs.indexOf(q==='mais'?Math.max(...vs):Math.min(...vs));
        return { t:'opc', pic:tb, p:`De qual fruta tem <em>${q}</em>?`, s:`De qual fruta tem ${q}?`, opts:fs.map(f=>O(f, fr(f,70), NOME[f][0])), ans:fs[i], cls:'cenas', ok:`${NOME[fs[i]][1]}: ${vs[i]}.`, dica:`Compare os números: qual é o ${q==='mais'?'maior':'menor'}?` }; }
      return { t:'conta', pic:tb, p:'Quantas frutas ao todo?', s:'Some todos os números da tabela. Quantas frutas tem ao todo?', eq:`${vs.join(' + ')} = {?}`, ans:vs.reduce((a,b)=>a+b,0), ok:'Somou tudo!', dica:'Some dois números, depois junte o outro.' }; } });
  ADD(9, tab1);
});

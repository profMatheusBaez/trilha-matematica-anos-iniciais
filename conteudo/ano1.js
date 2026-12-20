/* =====================================================================
   1º ANO · módulos 6 a 9 (os módulos 1 a 5 estão no index.html)
   Cada unidade: U({ ano, id, title, bncc, color, intro:[passos], gen(nível 1-4) })
   ===================================================================== */
window.TRILHA_CONTEUDO.push(api => {
  const { U, MOD, rnd, pick, shuffle, D, NUM } = api;
  const ano = 1;
  const O = (v, h, a) => ({ v, h, a });
  const umDe = (arr, n) => shuffle(arr.slice()).slice(0, n);

  /* ---------------- Módulo 6 · Onde está? ---------------- */
  const POS = { cima:'em cima da mesa', baixo:'embaixo da mesa', frente:'na frente da caixa', atras:'atrás da caixa', dentro:'dentro do cesto', fora:'fora do cesto' };
  const POSC = { cima:'Em cima', baixo:'Embaixo', frente:'Na frente', atras:'Atrás', dentro:'Dentro', fora:'Fora' };
  const PAR = { cima:'baixo', baixo:'cima', frente:'atras', atras:'frente', dentro:'fora', fora:'dentro' };
  const pos = U({ ano, id:'pos', title:'Em cima, embaixo, dentro, fora', bncc:'EF01MA11', color:'#00897b',
    intro:[
      { p:'O gato em cima da mesa', s:'O gato subiu na mesa. Ele está em cima da mesa.', html:D.cena(D.gato,'cima') },
      { p:'Agora embaixo', s:'Agora o gato desceu e foi para baixo da mesa. Ele está embaixo da mesa.', html:D.cena(D.gato,'baixo') },
      { p:'Dentro e fora', s:'A bola está dentro do cesto. Se ela sair, fica fora do cesto.', html:`<div class="objrow">${D.cena(D.bolaS,'dentro')}${D.cena(D.bolaS,'fora')}</div>` }
    ],
    gen(l){
      const lista = l===1 ? ['cima','baixo'] : l===2 ? ['cima','baixo','frente','atras'] : ['cima','baixo','frente','atras','dentro','fora'];
      const p = pick(lista), bicho = (p==='dentro'||p==='fora') ? D.bolaS : D.gato, nome = bicho===D.gato ? 'o gato' : 'a bola';
      if (l===4){   // escolher a cena
        const alvos = shuffle([p, PAR[p], pick(lista.filter(x=>x!==p && x!==PAR[p]))]);
        return { t:'opc', p:`Onde ${nome} está <em>${POSC[p].toLowerCase()}</em>?`, s:`Toque na figura em que ${nome} está ${POS[p]}.`,
          opts: alvos.map(x=>O(x, D.cena((x==='dentro'||x==='fora')?D.bolaS:D.gato, x), POS[x])), ans:p, cls:'cenas',
          ok:`${nome[0].toUpperCase()+nome.slice(1)} está ${POS[p]}.`, dica:`Procure ${nome} ${POS[p]}.` };
      }
      const ops = umDe(lista.filter(x=>x!==p), l===1?1:2).concat(p);
      return { t:'opc', pic:D.cena(bicho, p), p:`Onde está ${nome}?`, s:`Onde está ${nome}?`, cls:'txt',
        opts: shuffle(ops).map(x=>O(x, POSC[x])), ans:p, ok:`${nome[0].toUpperCase()+nome.slice(1)} está ${POS[p]}.`,
        dica:`Olhe de novo: ${nome} está ${POS[p]}.` };
    } });

  const OBJS1 = ['bola','lata','caixa','dado','casquinha','chapeu'];
  const lado = U({ ano, id:'lado', title:'Direita e esquerda', bncc:'EF01MA11', color:'#5e35b1',
    intro:[
      { p:'Esquerda e direita', s:'Olhe para a fila de brinquedos. A bola está na ponta da esquerda. A caixa está na ponta da direita.', html:`<div class="objrow fila1">${D.objeto('bola')}${D.objeto('lata')}${D.objeto('caixa')}</div><div class="eqbig">⬅ esquerda · direita ➡</div>` },
      { p:'Entre', s:'A lata está entre a bola e a caixa: ela fica no meio das duas.', html:`<div class="objrow fila1">${D.objeto('bola')}${D.objeto('lata')}${D.objeto('caixa')}</div><div class="eqbig">a lata está entre a bola e a caixa</div>` }
    ],
    gen(l){
      const n = l===1 ? 2 : l===2 ? 3 : 4, fila = umDe(OBJS1, n);
      let viz = [];
      const rowF = () => `<div class="objrow fila1">${fila.map((o,i)=>viz.includes(i)?`<span style="outline:5px dashed #e8780c;outline-offset:4px;border-radius:14px">${D.objeto(o)}</span>`:i===viz[0]+1?`<span style="display:grid;place-items:center;width:min(calc(130px*var(--z)),20vw);font-size:calc(70px*var(--z));font-weight:900;color:#e8780c">?</span>`:D.objeto(o)).join('')}</div>${l<=2?'<div class="eqbig" style="font-size:26px">⬅ esquerda · direita ➡</div>':''}`;
      const nm = o => D.OBJNOME[o];
      let ans, p, s;
      if (l===1){ const lado = pick(['esquerda','direita']); ans = lado==='esquerda'?fila[0]:fila[1]; p = `Qual está à <em>${lado}</em>?`; s = `Qual brinquedo está à ${lado}?`; }
      else if (l===3 && Math.random()<.5){ const i = rnd(1, n-2); ans = fila[i]; viz = [i-1, i+1]; p = `Qual está <em>entre</em> ${artigo(fila[i-1])} e ${artigo(fila[i+1])}?`; s = `Qual brinquedo está entre ${artigo(fila[i-1])} e ${artigo(fila[i+1])}? Ele fica no meio dos dois.`; }
      else { const i = rnd(0, n-2), dir = Math.random()<.5; if (dir){ ans = fila[i+1]; p = `Qual está logo à <em>direita</em> d${artFem(fila[i])} ${nm(fila[i])}?`; s = `Qual brinquedo está logo à direita d${artFem(fila[i])} ${nm(fila[i])}?`; } else { ans = fila[i]; p = `Qual está logo à <em>esquerda</em> d${artFem(fila[i+1])} ${nm(fila[i+1])}?`; s = `Qual brinquedo está logo à esquerda d${artFem(fila[i+1])} ${nm(fila[i+1])}?`; } }
      const ent = viz.length>0; return { t:'opc', pic:rowF(), p, s, opts: shuffle(fila.slice()).map(o=>O(o, D.objeto(o, 90), nm(o))), ans, cls:'mini', ok:`É ${artigo(ans)}.`, dica: ent ? 'Entre quer dizer no meio dos dois marcados.' : 'A esquerda é o lado da seta ⬅. A direita é o lado da seta ➡.' };
    } });
  function artFem(o){ return ['bola','lata','caixa','casquinha'].includes(o) ? 'a' : 'o'; }
  function artigo(o){ return artFem(o) + ' ' + D.OBJNOME[o]; }

  const SETA = { d:'➡', e:'⬅', c:'⬆', b:'⬇' }, SETAN = { d:'direita', e:'esquerda', c:'para cima', b:'para baixo' };
  const MV = { d:[1,0], e:[-1,0], c:[0,-1], b:[0,1] };
  const estrela = '<path d="M60 8l15 32 35 4-26 24 7 35-31-18-31 18 7-35-26-24 35-4z" fill="#ffd54f" stroke="#163040" stroke-width="5"/>';
  const caminho = U({ ano, id:'cam', title:'Caminho de setas', bncc:'EF01MA12', color:'#ef6c00',
    intro:[
      { p:'O Tuca quer a estrela', s:'O gato quer chegar na estrela. Cada seta é um passo: para a direita, para a esquerda, para cima ou para baixo.', html:D.malha(5,3,[],{itens:[{c:0,r:1,svg:D.gato},{c:3,r:1,svg:estrela}]}) },
      { p:'Três passos para a direita', s:'Contando os quadradinhos: um, dois, três passos para a direita. Chegou!', html:`${D.malha(5,3,[[1,1,'#fff59d'],[2,1,'#fff59d'],[3,1,'#fff59d']],{itens:[{c:0,r:1,svg:D.gato},{c:3,r:1,svg:estrela}]})}<div class="eqbig">➡ ➡ ➡</div>` }
    ],
    gen(l){
      const C = 6, R = 4;
      let g = [rnd(0,C-1), rnd(0,R-1)], passos = [];
      const nseg = l<=2 ? 1 : 2;
      let cur = g.slice();
      for (let k=0;k<nseg;k++){
        const dirs = Object.keys(MV).filter(d => !passos.length || (MV[d][0]!==0) !== (MV[passos[passos.length-1]][0]!==0));
        let ok = false, t = 0;
        while (!ok && t++<40){ const d = pick(dirs), n = rnd(1, l===4?3:2); const nx = [cur[0]+MV[d][0]*n, cur[1]+MV[d][1]*n];
          if (nx[0]>=0 && nx[0]<C && nx[1]>=0 && nx[1]<R){ for (let i=0;i<n;i++) passos.push(d); cur = nx; ok = true; } }
      }
      if (!passos.length){ g = [0,0]; passos = ['d','d']; cur = [2,0]; }
      const pic = D.malha(C, R, [], { itens:[{c:g[0], r:g[1], svg:D.gato}, {c:cur[0], r:cur[1], svg:estrela}] });
      const seq = passos.map(d=>SETA[d]).join(' ');
      if (l===1){ const d = passos[0];
        return { t:'opc', pic, p:'Para que lado o gato vai?', s:'Para que lado o gato precisa andar para chegar na estrela?', opts: Object.keys(SETA).map(x=>O(x, SETA[x], SETAN[x])), ans:d, cls:'mini', ok:`Para ${SETAN[d].replace('para ','')}.`, dica:'Olhe onde está a estrela em relação ao gato.' };
      }
      if (l===2){ return { t:'conta', pic, p:`Quantos passos ${SETA[passos[0]]}?`, s:`Quantos passos ${SETAN[passos[0]].startsWith('para')?SETAN[passos[0]]:'para a '+SETAN[passos[0]]} o gato anda até a estrela?`, eq:`${SETA[passos[0]]} = {?}`, ans:passos.length, ok:`${passos.length} passos.`, dica:'Conte os quadradinhos entre o gato e a estrela.' }; }
      const falsos = new Set([seq]);
      const inv = { d:'e', e:'d', c:'b', b:'c' };
      const alt = [passos.map(d=>SETA[inv[d]]).join(' '), passos.slice().reverse().map(d=>SETA[d]).join(' '), passos.concat(passos[passos.length-1]).map(d=>SETA[d]).join(' '), passos.slice(1).map(d=>SETA[d]).join(' ')];
      const opts = [seq]; for (const a of shuffle(alt)) if (a && !falsos.has(a) && opts.length<3){ falsos.add(a); opts.push(a); }
      return { t:'opc', pic, p:'Qual caminho leva à estrela?', s:'Qual sequência de setas leva o gato até a estrela?', opts: shuffle(opts).map(x=>O(x, x)), ans:seq, cls:'txt', ok:`O caminho é ${seq}.`, dica:'Faça o caminho com o dedo, seta por seta.' };
    } });

  MOD(ano, 'Módulo 6 · Onde está?', [pos, lado, caminho]);

  /* ---------------- Módulo 7 · Formas ao redor ---------------- */
  const solidos = U({ ano, id:'sol', title:'Bola, lata e caixa', bncc:'EF01MA13', color:'#d81b60',
    intro:[
      { p:'Bola, lata e caixa', s:'A bola é redonda como uma esfera. A lata parece um cilindro. A caixa parece um bloco retangular.', html:`<div class="objrow">${D.objeto('bola')}${D.objeto('lata')}${D.objeto('caixa')}</div><div class="objrow">${D.solido('esfera')}${D.solido('cilindro')}${D.solido('paralelepipedo')}</div>` },
      { p:'Rola ou não rola?', s:'A esfera e o cilindro rolam. O cubo e o bloco retangular não rolam, porque as faces são retas.', html:`<div class="objrow">${D.solido('esfera')}${D.solido('cilindro')}${D.solido('cubo')}</div>` }
    ],
    gen(l){
      if (l===4){ const rola = pick(['esfera','cilindro','cone']), nao = umDe(['cubo','paralelepipedo','piramide'],2);
        return { t:'opc', p:'Qual destas formas <em>rola</em>?', s:'Qual destas formas rola?', opts: shuffle([rola,...nao]).map(x=>O(x, D.solido(x,110), D.SONOME[x])), ans:rola, ok:`${D.SONOME[rola]} rola porque tem parte arredondada.`, dica:'Procure a forma que tem uma parte arredondada.' }; }
      const objs = l===1 ? ['bola','lata','caixa'] : ['bola','lata','caixa','dado','casquinha','chapeu'];
      const o = pick(objs), sol = D.OBJSOL[o];
      if (l===3){ const ops = umDe(Object.keys(D.SONOME).filter(x=>x!==sol), 2).concat(sol);
        return { t:'opc', pic:D.solido(sol, 150), p:'Que forma é esta?', s:'Qual é o nome desta forma?', opts: shuffle(ops).map(x=>O(x, D.SONOME[x])), ans:sol, cls:'txt', ok:`É ${artSol(sol)}.`, dica:`Esta forma é ${artSol(sol)}.` }; }
      const ops = umDe(Object.keys(D.SONOME).filter(x=>x!==sol && !(sol==='paralelepipedo'&&x==='cubo') && !(sol==='cubo'&&x==='paralelepipedo')), 2).concat(sol);
      return { t:'opc', pic:D.objeto(o, 150), p:`Com que forma a ${D.OBJNOME[o]} parece?`, s:`Com qual forma ${artObj(o)} parece?`, opts: shuffle(ops).map(x=>O(x, D.solido(x,100), D.SONOME[x])), ans:sol, ok:`${artObj(o)} parece ${artSol(sol)}.`, dica:`Compare o contorno: ${artObj(o)} parece ${artSol(sol)}.` };
    } });
  function artSol(s){ return (['esfera','piramide'].includes(s)?'uma ':'um ') + D.SONOME[s]; }
  function artObj(o){ return (['bola','lata','caixa','casquinha'].includes(o)?'a ':'o ') + D.OBJNOME[o]; }

  const CORP = ['#42a5f5','#ef5350','#66bb6a','#ffa726','#ab47bc'];
  const planas = U({ ano, id:'plan', title:'Círculo, quadrado, retângulo, triângulo', bncc:'EF01MA14', color:'#3949ab',
    intro:[
      { p:'Quatro figuras', s:'Estas são figuras planas: círculo, quadrado, retângulo e triângulo.', html:`<div class="objrow">${['circulo','quadrado','retangulo','triangulo'].map((f,i)=>`<div style="text-align:center;font-weight:900;font-size:22px">${D.plana(f,CORP[i],110)}${D.PLNOME[f]}</div>`).join('')}</div>` },
      { p:'Carimbo da caixa', s:'Se a gente passa tinta na base de uma lata e carimba no papel, aparece um círculo. A base da caixa carimba um retângulo.', html:`<div class="objrow">${D.objeto('lata')}<span class="eqbig">→</span>${D.plana('circulo','#26a69a',110)}</div><div class="objrow">${D.objeto('caixa')}<span class="eqbig">→</span>${D.plana('retangulo','#d7a86e',110)}</div>` }
    ],
    gen(l){
      const base = ['circulo','quadrado','retangulo','triangulo'];
      if (l===4){ const pares = [['lata','circulo'],['caixa','retangulo'],['dado','quadrado']]; const [o, f] = pick(pares);
        return { t:'opc', pic:D.objeto(o,140), p:'Que forma o carimbo faz?', s:`Se carimbar a base ${artObj(o).startsWith('a')?'da':'do'} ${D.OBJNOME[o]}, que figura aparece?`, opts: shuffle(base.slice(0,3).concat('triangulo')).map(x=>O(x, D.plana(x, '#90a4ae', 90), D.PLNOME[x])), ans:f, ok:`Aparece um ${D.PLNOME[f]}.`, dica:'Pense na parte de baixo do objeto, a que encosta na mesa.' }; }
      const f = pick(base);
      if (l===3){ return { t:'opc', pic:D.plana(f, pick(CORP), 160), p:'Que figura é esta?', s:'Qual é o nome desta figura?', opts: shuffle(base.slice()).map(x=>O(x, D.PLNOME[x])), ans:f, cls:'txt', ok:`É um ${D.PLNOME[f]}.`, dica:f==='quadrado'?'Os quatro lados são iguais: é um quadrado.':f==='retangulo'?'Tem quatro lados, dois compridos e dois curtos: retângulo.':f==='triangulo'?'Tem três lados: triângulo.':'É redondo: círculo.' }; }
      const ops = l===1 ? umDe(base.filter(x=>x!==f), 2).concat(f) : base.slice();
      return { t:'opc', p:`Qual é o <em>${D.PLNOME[f]}</em>?`, s:`Toque no ${D.PLNOME[f]}.`, opts: shuffle(ops).map((x,i)=>O(x, D.plana(x, CORP[(i+rnd(0,4))%5], 100), D.PLNOME[x])), ans:f, ok:`Esse é o ${D.PLNOME[f]}.`, dica:'Triângulo tem 3 lados. Quadrado tem 4 lados iguais. Retângulo tem 2 lados compridos e 2 curtos. Círculo é redondo.' };
    } });
  MOD(ano, 'Módulo 7 · Formas ao redor', [solidos, planas]);

  /* ---------------- Módulo 8 · Medir e o tempo ---------------- */
  const lapis = (len, cor) => `<svg class="dsn" viewBox="0 0 ${len*30+60} 40" style="width:${len*30+60}px;max-width:90%"><rect x="4" y="6" width="${len*30}" height="28" rx="4" fill="${cor}" stroke="#163040" stroke-width="3"/><path d="M${len*30+4} 6l40 14-40 14z" fill="#ffe0b2" stroke="#163040" stroke-width="3" stroke-linejoin="round"/><path d="M${len*30+34} 16l10 4-10 4z" fill="#163040"/></svg>`;
  const medir = U({ ano, id:'med', title:'Comprido, curto, pesado, leve', bncc:'EF01MA15', color:'#00838f',
    intro:[
      { p:'Qual é mais comprido?', s:'Os dois lápis começam no mesmo lugar. O azul vai mais longe: ele é mais comprido. O vermelho é mais curto.', html:`<div style="display:flex;flex-direction:column;gap:10px;align-items:flex-start">${lapis(8,'#42a5f5')}${lapis(5,'#ef5350')}</div>` },
      { p:'Qual é mais pesado?', s:'Na balança, o lado mais pesado desce. A melancia é mais pesada que a maçã.', html:D.balanca('🍉','🍎',-1) },
      { p:'Medir com quadradinhos', s:'Também dá para medir contando quadradinhos: este lápis mede seis.', html:D.regua(6, 10) }
    ],
    gen(l){
      if (l<=2){ const n = l===1?2:3, ls = umDe([3,4,5,6,7,8,9], n), cores = umDe(CORP, n), quer = l===1 ? 'comprido' : pick(['comprido','curto']);
        const alvo = quer==='comprido' ? Math.max(...ls) : Math.min(...ls), i = ls.indexOf(alvo);
        const CN = { '#42a5f5':'azul', '#ef5350':'vermelho', '#66bb6a':'verde', '#ffa726':'laranja', '#ab47bc':'roxo' };
        return { t:'opc', pic:`<div style="display:flex;flex-direction:column;gap:10px;align-items:flex-start">${ls.map((x,k)=>lapis(x,cores[k])).join('')}</div>`, p:`Qual lápis é mais <em>${quer}</em>?`, s:`Qual lápis é mais ${quer}?`,
          opts: cores.map((c,k)=>O(String(k), `<span style="display:block;width:70px;height:34px;border-radius:8px;background:${c};border:3px solid #163040"></span>`, `lápis ${CN[c]}`)), ans:String(i), cls:'mini', ok:`O lápis ${CN[cores[i]]} é o mais ${quer}.`, dica:'Todos começam no mesmo lugar. Olhe qual termina mais longe ou mais perto.' }; }
      if (l===3){ const pares = [['🍉','🍎'],['🐘','🐭'],['📚','✏️'],['🎃','🍓']]; const [pe, le] = pick(pares), esqP = Math.random()<.5;
        const quer = pick(['pesado','leve']); const ans = quer==='pesado' ? pe : le;
        return { t:'opc', pic:D.balanca(esqP?pe:le, esqP?le:pe, esqP?-1:1), p:`Qual é mais <em>${quer}</em>?`, s:`Olhe a balança. Qual é mais ${quer}?`, opts: shuffle([pe, le]).map(x=>O(x, `<span style="font-size:60px">${x}</span>`)), ans, cls:'mini', ok:'O lado mais pesado desce; o mais leve sobe.', dica:'Na balança, o lado mais pesado desce.' }; }
      const n = rnd(3, 12);
      return { t:'conta', pic:D.regua(n, 14, pick(CORP)), p:'Quanto mede o lápis?', s:'Quantos quadradinhos mede o lápis? Olhe onde ele termina.', eq:'{?} quadradinhos', ans:n, ok:`O lápis mede ${n}.`, dica:'O lápis começa no zero. Veja o número embaixo da ponta.' };
    } });

  const PER = [['manha','🌅','de manhã'],['tarde','☀️','à tarde'],['noite','🌙','à noite']];
  const ROT = [['acordar','manha','acordamos'],['tomar café','manha','tomamos café da manhã'],['almoçar','tarde','almoçamos'],['dormir','noite','dormimos'],['ver a lua','noite','vemos a lua']];
  const tempo = U({ ano, id:'tmp', title:'Dia, semana e calendário', bncc:'EF01MA16, EF01MA17, EF01MA18', color:'#6d4c41',
    intro:[
      { p:'Manhã, tarde e noite', s:'O dia tem manhã, tarde e noite. De manhã a gente acorda. À noite a gente dorme.', html:`<div class="objrow" style="font-size:80px">🌅 ☀️ 🌙</div>` },
      { p:'A semana tem 7 dias', s:'Domingo, segunda, terça, quarta, quinta, sexta e sábado. Depois do sábado, começa tudo de novo.', html:`<div class="ajuda" style="font-size:22px">${D.SEM.join(' → ')}</div>` },
      { p:'O calendário', s:'O calendário mostra os dias do mês. Este dia marcado é o dia quinze.', html:D.calendario(2, 2027, [15]) }
    ],
    gen(l){
      if (l===1){ const [a, per, fala] = pick(ROT);
        return { t:'opc', p:`Quando a gente costuma <em>${a}</em>?`, s:`Quando a gente costuma ${a}?`, opts: PER.map(([v,ic,nm])=>O(v, `${ic}<small>${nm}</small>`, nm)), ans:per, cls:'mini', ok:`Normalmente ${fala} ${PER.find(x=>x[0]===per)[2]}.`, dica:'Pense na sua rotina do dia.' }; }
      if (l===2){ const i = rnd(0,6), dep = Math.random()<.6, ans = dep ? (i+1)%7 : (i+6)%7;
        const ops = shuffle([ans, (ans+2)%7, (ans+4)%7]);
        return { t:'opc', p:`Que dia vem ${dep?'depois':'antes'} de <em>${D.SEM[i]}</em>?`, s:`Que dia da semana vem ${dep?'depois':'antes'} de ${D.SEM[i]}?`, opts: ops.map(x=>O(String(x), D.SEM[x])), ans:String(ans), cls:'txt', ok:`${dep?'Depois':'Antes'} de ${D.SEM[i]} vem ${D.SEM[ans]}.`, dica:D.SEM.join(', ') + '.' }; }
      const mes = rnd(0,11), d = rnd(2, 27);
      if (l===3) return { t:'conta', pic:D.calendario(mes, 2027, [d]), p:'Que dia está marcado?', s:'Que dia do mês está marcado no calendário?', eq:'dia {?}', ans:d, ok:`É o dia ${d} de ${D.MESES[mes]}.`, dica:'Leia o número que está pintado de amarelo.' };
      const am = Math.random()<.5;
      return { t:'conta', pic:D.calendario(mes, 2027, [d]), p:`Hoje é dia ${d}. ${am?'E amanhã':'E ontem'}?`, s:`Hoje é dia ${d}. Que dia ${am?'será amanhã':'foi ontem'}?`, eq:`${am?'amanhã':'ontem'}: dia {?}`, ans:am?d+1:d-1, ok:`${am?'Amanhã':'Ontem'} é dia ${am?d+1:d-1}.`, dica:am?'Amanhã é o dia seguinte: o número logo depois.':'Ontem é o dia anterior: o número logo antes.' };
    } });
  MOD(ano, 'Módulo 8 · Medir e o tempo', [medir, tempo]);

  /* ---------------- Módulo 9 · Dinheiro, chance e gráficos ---------------- */
  const din = U({ ano, id:'din1', title:'Moedas e cédulas', bncc:'EF01MA19', color:'#2e7d32',
    intro:[
      { p:'O nosso dinheiro', s:'O dinheiro do Brasil é o real. Temos cédulas, que são de papel, e moedas.', html:D.dinheiro([2,5,10,20,1,0.5]) },
      { p:'Somando cédulas', s:'Uma cédula de cinco e uma de dois: cinco, seis, sete. São sete reais.', html:`${D.dinheiro([5,2])}<div class="eqbig">5 + 2 = 7 reais</div>` }
    ],
    gen(l){
      if (l===1){ const v = pick([2,5,10,20]), ops = shuffle([2,5,10,20,50].filter(x=>x!==v)).slice(0,2).concat(v);
        return { t:'opc', p:`Qual é a cédula de <em>${v} reais</em>?`, s:`Toque na cédula de ${v} reais.`, opts: shuffle(ops).map(x=>O(String(x), D.dinheiro([x]), `${x} reais`)), ans:String(v), ok:`Essa é a cédula de ${v} reais.`, dica:'Leia o número grande da cédula.' }; }
      let vals, tot, t = 0;
      do { const pool = l===2 ? [2,5] : l===3 ? [1,2,5] : [1,2,5,10]; const n = l===2?2:l===3?3:rnd(3,4);
        vals = Array.from({length:n}, ()=>pick(pool)).sort((a,b)=>b-a); tot = vals.reduce((a,b)=>a+b,0); } while ((tot>(l===4?30:20)) && ++t<30);
      return { t:'conta', pic:D.dinheiro(vals), p:'Quantos reais tem aqui?', s:'Quantos reais tem aqui, ao todo?', eq:'{?} reais', ans:tot, ok:`${vals.join(' + ')} = ${tot} reais.`, dica:'Comece pela cédula maior e vá juntando as outras.', ajuda:'Some uma de cada vez, começando pela maior.' };
    } });

  const COR = { '#ef5350':'vermelha', '#42a5f5':'azul', '#66bb6a':'verde', '#ffca28':'amarela' };
  const chance = U({ ano, id:'chc1', title:'Com certeza, talvez, impossível', bncc:'EF01MA20', color:'#8e24aa',
    intro:[
      { p:'Tirar sem olhar', s:'A Bia vai tirar uma bolinha do saco sem olhar. Aqui só tem bolinhas vermelhas: sair vermelha é com certeza.', html:D.saco(Array(6).fill('#ef5350')) },
      { p:'Talvez', s:'Agora tem vermelhas e azuis. Pode sair vermelha, mas pode sair azul: é talvez.', html:D.saco(['#ef5350','#42a5f5','#ef5350','#42a5f5','#42a5f5']) },
      { p:'Impossível', s:'Aqui só tem azuis. Sair vermelha é impossível.', html:D.saco(Array(5).fill('#42a5f5')) }
    ],
    gen(l){
      const cs = Object.keys(COR);
      if (l===3){ const [a, b] = umDe(cs, 2), na = rnd(4,7), nb = rnd(1,2); const bolas = shuffle([...Array(na).fill(a), ...Array(nb).fill(b)]);
        return { t:'opc', pic:D.saco(bolas), p:'Que cor tem mais chance de sair?', s:'Tirando sem olhar, que cor tem mais chance de sair?', opts: shuffle([a,b]).map(x=>O(x, `<span style="display:block;width:54px;height:54px;border-radius:50%;background:${x};border:3px solid #163040"></span>`, COR[x])), ans:a, cls:'mini', ok:`Tem mais bolinhas ${COR[a]}s, então ela tem mais chance.`, dica:'A cor que aparece mais vezes tem mais chance.' }; }
      const tipos = l===1 ? ['certeza','impossivel'] : ['certeza','talvez','impossivel'];
      const tp = pick(tipos), alvo = pick(cs), outra = pick(cs.filter(x=>x!==alvo)), n = rnd(4,8);
      const bolas = tp==='certeza' ? Array(n).fill(alvo) : tp==='impossivel' ? Array(n).fill(outra) : shuffle([...Array(rnd(1,n-1)).fill(alvo), ...Array(n).fill(outra)].slice(0,n));
      if (tp==='talvez' && !bolas.includes(alvo)) bolas[0] = alvo;
      if (tp==='talvez' && !bolas.includes(outra)) bolas[1] = outra;
      const NM = { certeza:'Com certeza', talvez:'Talvez', impossivel:'Impossível' };
      return { t:'opc', pic:D.saco(bolas), p:`Sair uma bolinha <em>${COR[alvo]}</em> é...`, s:`Tirando sem olhar, sair uma bolinha ${COR[alvo]} é: com certeza, talvez ou impossível?`, opts: tipos.map(x=>O(x, NM[x])), ans:tp, cls:'txt', ok:`${NM[tp]}.`, dica:'Se todas são dessa cor, é com certeza. Se nenhuma é, é impossível. Se tem algumas, é talvez.' };
    } });

  const FRUT = [['maçã','🍎'],['banana','🍌'],['uva','🍇'],['laranja','🍊'],['morango','🍓']];
  const graf = U({ ano, id:'gra1', title:'Ler o gráfico', bncc:'EF01MA21, EF01MA22', color:'#f4511e',
    intro:[
      { p:'A votação da turma', s:'A turma votou na fruta preferida. Cada carinha é uma criança.', html:D.picto([['🍎 maçã',4],['🍌 banana',6],['🍇 uva',2]], '🙂') },
      { p:'Quem ganhou?', s:'A fileira mais comprida é a da banana: seis crianças. A banana ganhou.', html:D.picto([['🍎 maçã',4],['🍌 banana',6],['🍇 uva',2]], '🙂') }
    ],
    gen(l){
      const n = l<=2 ? 3 : 4, fr = umDe(FRUT, n), vs = umDe([1,2,3,4,5,6,7,8,9], n);
      const dados = fr.map((f,i)=>[`${f[1]} ${f[0]}`, vs[i]]);
      const pic = l<=2 ? D.picto(dados, '🙂') : D.barras(fr.map((f,i)=>[f[1], vs[i]]), { passo:1 });
      const imax = vs.indexOf(Math.max(...vs)), imin = vs.indexOf(Math.min(...vs));
      if (l===1 || (l===3 && Math.random()<.5)){ const mais = l===1 || Math.random()<.5, i = mais?imax:imin;
        return { t:'opc', pic, p:`Qual fruta teve <em>${mais?'mais':'menos'}</em> votos?`, s:`Qual fruta teve ${mais?'mais':'menos'} votos?`, opts: fr.map((f,k)=>O(String(k), `${f[1]}<small>${f[0]}</small>`, f[0])), ans:String(i), cls:'mini', ok:`${fr[i][0]}: ${vs[i]} votos.`, dica:mais?'Procure a fileira ou a barra mais comprida.':'Procure a fileira ou a barra mais curta.' }; }
      if (l===4){ const [a, b] = [imax, imin];
        return { t:'conta', pic, p:`${fr[a][1]} teve quantos votos a mais que ${fr[b][1]}?`, s:`Quantos votos ${fr[a][0]} teve a mais que ${fr[b][0]}?`, eq:`${vs[a]} − ${vs[b]} = {?}`, ans:vs[a]-vs[b], ok:`${vs[a]} − ${vs[b]} = ${vs[a]-vs[b]}.`, dica:'Conte quanto a barra maior passa da menor.' }; }
      const i = rnd(0, n-1);
      return { t:'conta', pic, p:`Quantos votos teve ${fr[i][1]}?`, s:`Quantas crianças votaram em ${fr[i][0]}?`, eq:`${fr[i][1]} = {?}`, ans:vs[i], ok:`${vs[i]} crianças votaram em ${fr[i][0]}.`, dica:l<=2?'Conte as carinhas da fileira.':'Siga o topo da barra até os números do lado.' };
    } });
  MOD(ano, 'Módulo 9 · Dinheiro, chance e gráficos', [din, chance, graf]);

  api.SOON.length = 0;   // o 1º ano está completo
});

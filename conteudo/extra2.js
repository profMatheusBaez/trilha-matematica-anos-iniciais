/* =====================================================================
   2º ANO · unidades extras para cada módulo ter 4 unidades (20 fases)
   ===================================================================== */
window.TRILHA_CONTEUDO.push(api => {
  const { U, MODULES, rnd, pick, shuffle, D } = api;
  const ano = 2;
  const O = (v, h, a) => ({ v, h, a });
  const ADD = (k, ...us) => { const m = MODULES.find(m=>(m.ano||1)===ano && m.n.startsWith(`Módulo ${k} `)); us.forEach(u=>m.units.push(u.id)); };
  const tres = (ans, alts, min=0) => { const s = new Set([ans]); for (const a of shuffle(alts)) if (s.size<3 && a>=min) s.add(a); let k=1; while (s.size<3) s.add(ans+k++); return shuffle([...s]); };
  const OP = (ans, alts, min=0) => tres(ans, alts, min).map(v=>O(String(v), String(v)));
  const NOMES = ['Bia','Léo','Ana','Davi','Lia','Caio','Nina','Théo'];
  const UN = ['zero','um','dois','três','quatro','cinco','seis','sete','oito','nove','dez','onze','doze','treze','catorze','quinze','dezesseis','dezessete','dezoito','dezenove'];
  const DZ = ['','','vinte','trinta','quarenta','cinquenta','sessenta','setenta','oitenta','noventa'];
  const CT = ['','cento','duzentos','trezentos','quatrocentos','quinhentos','seiscentos','setecentos','oitocentos','novecentos'];
  const ext = n => { if (n===100) return 'cem'; const c = Math.floor(n/100), r = n%100, p = [];
    if (c) p.push(CT[c]); if (r) p.push(r<20 ? UN[r] : DZ[Math.floor(r/10)] + (r%10 ? ' e ' + UN[r%10] : '')); return p.join(' e ') || 'zero'; };

  /* ---------- Módulo 1 · Números até 1000 ---------- */
  const esc2 = U({ ano, id:'esc2', title:'Do nome para o número', bncc:'EF02MA02', color:'#3949ab',
    intro:[ { p:'Trezentos e quarenta e cinco', s:'Trezentos são três centenas. Quarenta são quatro dezenas. Cinco são cinco unidades. Escreve-se três, quatro, cinco.', html:`<div class="eqbig">trezentos e quarenta e cinco = 345</div>` } ],
    gen(l){ const n = [rnd(20,99), rnd(100,199), rnd(200,999), rnd(101,999)][l-1];
      if (l===4){ const c = Math.floor(n/100), d = Math.floor(n/10)%10, u = n%10; const al = [c*100+u*10+d, c*100+u, c*10+d, n+100, n-100].filter(v=>v!==n && v>0);
        return { t:'opc', pic:`<div class="eqbig" style="color:#e8780c">${ext(n)}</div>`, p:'Qual é este número?', s:`Qual é o número ${ext(n)}?`, opts:OP(n, al), ans:String(n), cls:'txt', ok:`${ext(n)} = ${n}.`, dica:'Centenas, depois dezenas, depois unidades.' }; }
      return { t:'conta', pic:`<div class="eqbig" style="color:#e8780c">${ext(n)}</div>`, p:'Escreva com algarismos', s:`Escreva com algarismos: ${ext(n)}.`, eq:'{?}', ans:n, ok:`${n}.`, dica:'Primeiro as centenas, depois as dezenas, depois as unidades.' }; } });
  const cre2 = U({ ano, id:'cre2', title:'Do menor para o maior', bncc:'EF02MA01', color:'#00897b',
    intro:[ { p:'Ordem crescente', s:'Na ordem crescente, começamos pelo menor e vamos até o maior, como uma escada que sobe: 125, 210, 340.', html:`<div class="eqbig">125 → 210 → 340</div>` } ],
    gen(l){ const max = [99,300,999,999][l-1]; let ns; do ns = [rnd(10,max), rnd(10,max), rnd(10,max)]; while (new Set(ns).size<3);
      if (l===4){ const c = rnd(1,8)*100; ns = [c+rnd(10,99), c+rnd(10,99), c+rnd(10,99)]; if (new Set(ns).size<3) ns[2] += 1; }
      const q = pick(['menor','maior']), ans = q==='menor'?Math.min(...ns):Math.max(...ns);
      return { t:'opc', p:`Do menor para o maior: qual vem ${q==='menor'?'<em>primeiro</em>':'por <em>último</em>'}?`, s:`Na ordem crescente, do menor para o maior, qual número vem ${q==='menor'?'primeiro':'por último'}?`, opts:ns.map(v=>O(String(v),String(v))), ans:String(ans), cls:'txt', ok:`O ${q} é ${ans}.`, dica:'Compare as centenas primeiro. Se forem iguais, olhe as dezenas.' }; } });
  ADD(1, esc2, cre2);

  /* ---------- Módulo 2 · Montar e desmontar números ---------- */
  const tro2 = U({ ano, id:'tro2', title:'Trocar 10 por 1', bncc:'EF02MA04', color:'#f9a825',
    intro:[ { p:'10 cubinhos = 1 barrinha', s:'Dez cubinhos juntos viram uma barrinha de dez. Então duas dezenas e doze unidades são trinta e dois.', html:`${D.dourado(32)}<div class="eqbig">2 dezenas + 12 unidades = 32</div>` } ],
    gen(l){ const d = rnd(1,7), u = rnd(10,19), n = d*10+u;
      if (l===1) return { t:'conta', pic:D.dourado(n), p:'Que número é?', s:'Conte as barrinhas e os cubinhos. Que número é?', eq:'{?}', ans:n, ok:`${n}.`, dica:'Cada barrinha vale 10.' };
      if (l===2) return { t:'conta', p:`${d} dezenas e ${u} unidades`, s:`${d} dezenas e ${u} unidades formam que número?`, eq:`${d*10} + ${u} = {?}`, ans:n, ok:`Os ${u} viram 1 dezena e ${u-10} unidades: ${n}.`, dica:'10 unidades viram 1 dezena.' };
      const c = rnd(1,8), dd = rnd(10,15), m = c*100+dd*10+rnd(0,9);
      if (l===3) return { t:'conta', p:`${c} centena${c>1?'s':''}, ${dd} dezenas e ${m%10} unidades`, s:`${c} centena${c>1?'s':''}, ${dd} dezenas e ${m%10} unidades formam que número?`, eq:`${c*100} + ${dd*10} + ${m%10} = {?}`, ans:m, ok:`${m}.`, dica:'10 dezenas viram 1 centena.' };
      return { t:'conta', p:`${n} = ${Math.floor(n/10)-1} dezenas e quantas unidades?`, s:`${n} pode ser ${Math.floor(n/10)-1} dezenas e quantas unidades?`, eq:`${n} = ${(Math.floor(n/10)-1)*10} + {?}`, ans:n%10+10, ok:`${n%10+10} unidades.`, dica:'Desmanche uma dezena: ela vira 10 unidades.' }; } });
  const est2 = U({ ano, id:'est2', title:'Estimar sem contar', bncc:'EF02MA02', color:'#6d4c41',
    intro:[ { p:'Mais ou menos quantas?', s:'Estimar é dar um palpite esperto. Cada fileira cheia tem dez. Olhe quantas fileiras e escolha o número mais perto.', html:D.bolinhas(38) } ],
    gen(l){ const alvo = pick([20,30,40,50,60]), n = alvo + rnd(-2,2) * (l>=3?1:0), d = l>=3?10:20;
      return { t:'opc', pic:D.bolinhas(n, pick(['#1e88e5','#e53935','#8e24aa'])), p:'Mais ou menos quantas bolinhas?', s:'Sem contar uma a uma: mais ou menos quantas bolinhas tem?', opts:OP(alvo, [alvo-d, alvo+d, alvo+2*d], 10), ans:String(alvo), cls:'txt', ok:`Tem ${n}, perto de ${alvo}.`, dica:'Cada fileira cheia tem 10. Conte as fileiras.' }; } });
  ADD(2, tro2, est2);

  /* ---------- Módulo 3 · Cálculo mental ---------- */
  const som2 = U({ ano, id:'som2', title:'Somar dezenas e unidades', bncc:'EF02MA05', color:'#2e7d32',
    intro:[ { p:'34 + 25', s:'Some as dezenas: trinta mais vinte é cinquenta. Some as unidades: quatro mais cinco é nove. Total: cinquenta e nove.', html:`<div class="eqbig">30 + 20 = 50<br>4 + 5 = 9<br>34 + 25 = 59</div>` } ],
    gen(l){ let a, b;
      if (l<=2){ a = rnd(1,7)*10 + rnd(0,4); b = rnd(1,9-Math.floor(a/10))*10 + rnd(0,5); if (l===1) b = rnd(1,9-Math.floor(a/10))*10; }
      else { a = rnd(15,69); b = rnd(11,99-a); }
      return { t:'conta', p:'Quanto dá?', s:`Quanto é ${a} mais ${b}?`, eq:`${a} + ${b} = {?}`, ans:a+b, ok:`Dezenas com dezenas, unidades com unidades: ${a+b}.`, dica:'Some primeiro as dezenas, depois as unidades.', ajuda:'dezenas + dezenas, unidades + unidades' }; } });
  const sub2 = U({ ano, id:'sub2', title:'Tirar dezenas e unidades', bncc:'EF02MA05', color:'#c62828',
    intro:[ { p:'58 − 23', s:'Tire as dezenas: cinquenta menos vinte é trinta. Tire as unidades: oito menos três é cinco. Resultado: trinta e cinco.', html:`<div class="eqbig">50 − 20 = 30<br>8 − 3 = 5<br>58 − 23 = 35</div>` } ],
    gen(l){ let a, b;
      if (l<=2){ a = rnd(3,9)*10 + rnd(3,9); b = rnd(1,Math.floor(a/10)-1)*10 + (l===1?0:rnd(0,a%10)); }
      else { a = rnd(30,99); b = rnd(11,a-5); }
      return { t:'conta', p:'Quanto sobra?', s:`Quanto é ${a} menos ${b}?`, eq:`${a} − ${b} = {?}`, ans:a-b, ok:`${a-b}.`, dica:'Tire primeiro as dezenas, depois as unidades. Se faltar, desmanche uma dezena.' }; } });
  ADD(3, som2, sub2);

  /* ---------- Módulo 4 · Problemas de mais e menos ---------- */
  const fal2 = U({ ano, id:'fal2', title:'Quanto falta?', bncc:'EF02MA06', color:'#ef6c00',
    intro:[ { p:'Tenho 35, quero 50', s:'Bia tem trinta e cinco figurinhas e quer completar cinquenta. Conte a partir do trinta e cinco até o cinquenta: faltam quinze.', html:D.retaN(35,1,15,-1,'pontas') } ],
    gen(l){ const meta = [10,20,pick([50,60,80,100]),rnd(5,99)+rnd(1,9)*10][l-1], tem = rnd(Math.max(1, meta-(l<=2?9:45)), meta-1), x = pick(NOMES);
      const it = pick(['figurinhas','reais','páginas','pontos']);
      return { t:'conta', pic: l<=2 ? D.retaN(tem,1,meta-tem,-1,'pontas') : '', p:`${x} tem ${tem} ${it} e quer ${meta}. Quanto falta?`, s:`${x} tem ${tem} ${it} e quer chegar a ${meta}. Quantos faltam?`, eq:`${tem} + {?} = ${meta}`, ans:meta-tem, ok:`Faltam ${meta-tem}.`, dica:`Conte do ${tem} até o ${meta}, ou faça ${meta} − ${tem}.` }; } });
  const cpp2 = U({ ano, id:'cpp2', title:'Quem tem mais? Quanto a mais?', bncc:'EF02MA06', color:'#5e35b1',
    intro:[ { p:'Comparar é tirar', s:'Léo fez quarenta pontos e Ana fez vinte e cinco. Para saber quanto Léo fez a mais, tire: quarenta menos vinte e cinco é quinze.', html:`<div class="eqbig">40 − 25 = 15</div>` } ],
    gen(l){ const [x,y] = shuffle(NOMES).slice(0,2), max = [20,50,99,99][l-1], a = rnd(10,max), b = rnd(3,a-2);
      const s = l===4 ? `${y} tem ${b}. ${x} tem ${a-b} a mais. Quantos ${x} tem?` : `${x} tem ${a} pontos. ${y} tem ${b}. Quantos pontos ${x} tem a mais?`;
      return { t:'conta', p:s, s, eq: l===4 ? `${b} + ${a-b} = {?}` : `${a} − ${b} = {?}`, ans: l===4 ? a : a-b, ok: l===4 ? `${x} tem ${a}.` : `${a-b} a mais.`, dica: l===4 ? '"A mais" aqui é juntar.' : 'Para comparar, tire o menor do maior.' }; } });
  ADD(4, fal2, cpp2);

  /* ---------- Módulo 5 · Grupos iguais ---------- */
  const lin2 = U({ ano, id:'lin2', title:'Linhas e colunas', bncc:'EF02MA07', color:'#d84315',
    intro:[ { p:'3 linhas de 4', s:'São três linhas e cada linha tem quatro. Conte de quatro em quatro: quatro, oito, doze.', html:D.arranjo(3,4) } ],
    gen(l){ const r = rnd(2, l===1?3:5), c = l===1?pick([2,5,10]):rnd(2,l===4?6:5);
      return { t:'conta', pic:D.arranjo(r,c,pick(['#ff7043','#42a5f5','#66bb6a','#ab47bc'])), p:`${r} linhas de ${c}. Quantos ao todo?`, s:`Tem ${r} linhas com ${c} em cada. Quantas bolinhas ao todo?`, eq: l>=3 ? `${r} × ${c} = {?}` : `${Array(r).fill(c).join(' + ')} = {?}`, ans:r*c, ok:`${r} vezes ${c} = ${r*c}.`, dica:`Conte de ${c} em ${c}, uma linha por vez.` }; } });
  const rep2 = U({ ano, id:'rep2', title:'Repartir igualmente', bncc:'EF02MA08', color:'#00838f',
    intro:[ { p:'12 balas para 3 crianças', s:'Doze balas repartidas entre três crianças: dê uma para cada, de novo e de novo, até acabar. Cada uma fica com quatro.', html:D.grupos(3,4) } ],
    gen(l){ const k = pick(l===1?[2]:l===2?[2,3]:[2,3,4,5]), q = rnd(2, l===4?8:5), n = k*q, x = pick(['balas','figurinhas','lápis','biscoitos']);
      return { t:'conta', pic: l<=2 ? D.grupos(k,q) : '', p:`${n} ${x} divididos igualmente entre ${k} crianças. Quanto cada uma ganha?`, s:`${n} ${x} repartidos igualmente entre ${k} crianças. Quanto cada uma ganha?`, eq:`${n} ÷ ${k} = {?}`, ans:q, ok:`Cada uma ganha ${q}.`, dica:`Que número vezes ${k} dá ${n}?` }; } });
  ADD(5, lin2, rep2);

  /* ---------- Módulo 6 · Sequências e padrões ---------- */
  const fsq2 = U({ ano, id:'fsq2', title:'O número que falta', bncc:'EF02MA09', color:'#5d4037',
    intro:[ { p:'Descubra o pulo', s:'Olhe dois números vizinhos e veja quanto muda. Aqui o pulo é de três: três, seis, nove, doze.', html:`<div class="eqbig">3, 6, 9, 12, ?</div>` } ],
    gen(l){ const p = pick([[2,5,10],[3,4,5],[3,4,6,25,50],[-2,-3,-5,-10]][l-1]), a = p<0 ? rnd(40,100) : rnd(0,30), k = rnd(1,4);
      const seq = Array.from({length:5},(_,i)=>a+p*i);
      return { t:'conta', p:'Qual número falta?', s:'Descubra a regra. Qual número falta na sequência?', eq:seq.map((v,i)=>i===k?'{?}':v).join(', '), ans:seq[k], ok:`A regra é ${p>0?'+':'−'}${Math.abs(p)}.`, dica:'Veja quanto muda de um número para o próximo.' }; } });
  const cre62 = U({ ano, id:'cre62', title:'Figuras que crescem', bncc:'EF02MA10, EF02MA11', color:'#c2185b',
    intro:[ { p:'Cada figura ganha 2', s:'A primeira figura tem duas bolinhas, a segunda tem quatro, a terceira tem seis. A próxima vai ter oito.', html:`<div class="objrow">${D.bolinhas(2)}${D.bolinhas(4)}${D.bolinhas(6)}</div>` } ],
    gen(l){ const p = pick([[1,2],[2,3],[2,3,4],[3,4,5]][l-1]), a = rnd(1,3), cor = pick(['#1e88e5','#e53935','#43a047']);
      const t = [a, a+p, a+2*p];
      return { t:'conta', pic:`<div class="objrow" style="align-items:flex-start">${t.map((n,i)=>`<div style="text-align:center"><b>${i+1}ª</b>${D.bolinhas(n,cor)}</div>`).join('')}<div class="eqbig">?</div></div>`, p:'Quantas bolinhas na próxima?', s:'Cada figura cresce do mesmo jeito. Quantas bolinhas vai ter a próxima figura?', eq:`${t.join(', ')}, {?}`, ans:a+3*p, ok:`Cresce ${p} de cada vez: ${a+3*p}.`, dica:'Quantas bolinhas a figura ganha de uma para a outra?' }; } });
  ADD(6, fsq2, cre62);

  /* ---------- Módulo 7 · Caminhos e plantas ---------- */
  const LET = ['A','B','C','D','E'];
  const quad = (cols, rows, alvo, icone) => `<table class="dtab quad"><tr><th></th>${LET.slice(0,cols).map(x=>`<th>${x}</th>`).join('')}</tr>${Array.from({length:rows},(_,r)=>`<tr><th>${r+1}</th>${Array.from({length:cols},(_,c)=>`<td style="width:calc(56px*var(--z));height:calc(56px*var(--z));font-size:calc(34px*var(--z))">${alvo[0]===c&&alvo[1]===r?icone:''}</td>`).join('')}</tr>`).join('')}</table>`;
  const mal2 = U({ ano, id:'mal2', title:'Letra e número na malha', bncc:'EF02MA12', color:'#1565c0',
    intro:[ { p:'A estrela está em C2', s:'Para achar a casa, procure a letra em cima e o número do lado. A estrela está na coluna C, linha dois: C2.', html:quad(4,3,[2,1],'★') } ],
    gen(l){ const cols = l===1?3:l===2?4:5, rows = l===1?3:4, c = rnd(0,cols-1), r = rnd(0,rows-1), ic = pick(['★','♥','●','▲']), ans = LET[c]+(r+1);
      const al = [LET[r%cols]+(c+1), LET[(c+1)%cols]+(r+1), LET[c]+((r+1)%rows+1)].filter(v=>v!==ans);
      return { t:'opc', pic:quad(cols,rows,[c,r],ic), p:`Em que casa está o <em>${ic}</em>? (letra e depois número)`, s:'Em que casa está o desenho? Diga a letra e depois o número.', opts:shuffle([ans, ...[...new Set(al)].slice(0,2)]).map(v=>O(v,v)), ans, cls:'txt', ok:`Coluna ${LET[c]}, linha ${r+1}: ${ans}.`, dica:'A letra fica em cima; o número, do lado.' }; } });
  const filaG = (n,p1,p2) => `<div class="objrow" style="flex-wrap:nowrap;gap:4px;width:100%">${Array.from({length:n},(_,i)=>`<div style="flex:1;aspect-ratio:1;border:3px solid #b0bec5;border-radius:10px;display:grid;place-items:center;max-width:calc(90px*var(--z))">${i===p1?`<svg class="dsn" viewBox="0 0 120 110" style="width:90%">${D.gato}</svg>`:i===p2?`<svg class="dsn" viewBox="0 0 120 110" style="width:90%">${D.bolaS}</svg>`:''}</div>`).join('')}</div>`;
  const pas2 = U({ ano, id:'pas2', title:'Quantos passos?', bncc:'EF02MA12', color:'#00695c',
    intro:[ { p:'Do gato até a bola', s:'Conte as casas que o gato anda até chegar na bola. Cada casa é um passo. Aqui são três passos.', html:filaG(6,1,4) } ],
    gen(l){ const n = l<=2?7:9, g = rnd(0,2), b = rnd(g+2, n-1), dir = l>=3 && Math.random()<.5;
      const [p1,p2] = dir ? [n-1-g, n-1-b] : [g,b];
      const fila = filaG(n,p1,p2);
      const _x = `<div class="objrow" style="flex-wrap:nowrap;gap:4px;width:100%">${Array.from({length:n},(_,i)=>`<div style="flex:1;aspect-ratio:1;border:3px solid #b0bec5;border-radius:10px;display:grid;place-items:center;max-width:calc(90px*var(--z))">${i===p1?`<svg class="dsn" viewBox="0 0 120 110" style="width:90%">${D.gato}</svg>`:i===p2?`<svg class="dsn" viewBox="0 0 120 110" style="width:90%">${D.bolaS}</svg>`:''}</div>`).join('')}</div>`;
      return { t:'conta', pic:fila, p:`Quantos passos para a ${p2>p1?'direita':'esquerda'} até a bola?`, s:`O gato vai andar para a ${p2>p1?'direita':'esquerda'} até a bola. Quantos passos ele dá?`, eq:'{?} passos', ans:b-g, ok:`${b-g} passos para a ${p2>p1?'direita':'esquerda'}.`, dica:'Conte as casas a partir da casa do lado do gato.' }; } });
  ADD(7, mal2, pas2);

  /* ---------- Módulo 8 · Formas ---------- */
  const OBS = Object.keys(D.OBJSOL);
  const obj2 = U({ ano, id:'obj2', title:'Sólidos no dia a dia', bncc:'EF02MA14', color:'#ef6c00',
    intro:[ { p:'A lata parece um cilindro', s:'Muitos objetos parecem sólidos geométricos. A lata parece um cilindro. O dado parece um cubo. A bola parece uma esfera.', html:`<div class="objrow">${D.objeto('lata',100)}${D.solido('cilindro',100)}</div>` } ],
    gen(l){ const o = pick(OBS), a = D.OBJSOL[o], al = shuffle(Object.keys(D.SONOME).filter(x=>x!==a)).slice(0, l===1?1:2);
      return l<=2 ? { t:'opc', pic:D.objeto(o,130), p:`A ${D.OBJNOME[o]} parece qual sólido?`, s:`Que sólido geométrico parece ${D.OBJNOME[o]}?`, opts:shuffle([a,...al]).map(v=>O(v, D.solido(v,90), D.SONOME[v])), ans:a, cls:'cenas', ok:`Parece ${D.SONOME[a]}.`, dica:'Ela rola? Tem pontas? Tem partes retas?' }
                  : { t:'opc', pic:D.objeto(o,130), p:'Qual é o nome do sólido?', s:`Que sólido geométrico parece ${D.OBJNOME[o]}? Escolha o nome.`, opts:shuffle([a,...al]).map(v=>O(v, D.SONOME[v])), ans:a, cls:'txt', ok:`Parece ${D.SONOME[a]}.`, dica:'Esfera é redonda; cilindro tem duas tampas redondas; cubo tem quadrados.' }; } });
  const tl2 = U({ ano, id:'tl2', title:'Quantos lados ao todo?', bncc:'EF02MA15', color:'#1565c0',
    intro:[ { p:'Triângulo 3, quadrado 4', s:'O triângulo tem três lados. O quadrado tem quatro. Juntos, são sete lados.', html:`<div class="objrow">${D.plana('triangulo','#ffb74d',90)}${D.plana('quadrado','#81c784',90)}</div><div class="eqbig">3 + 4 = 7</div>` } ],
    gen(l){ const tipos = l<=2 ? ['triangulo','quadrado','retangulo'] : ['triangulo','quadrado','retangulo','pentagono','hexagono'], k = l===1?2:3;
      const fs = Array.from({length:k},()=>pick(tipos)), tot = fs.reduce((a,f)=>a+D.LADOS[f],0);
      return { t:'conta', pic:`<div class="objrow">${fs.map(f=>D.plana(f,pick(['#90caf9','#ffcc80','#a5d6a7','#f48fb1']),90)).join('')}</div>`, p:'Quantos lados ao todo?', s:'Conte os lados de cada figura e junte tudo. Quantos lados ao todo?', eq: l<=2 ? `${fs.map(f=>D.LADOS[f]).join(' + ')} = {?}` : '{?}', ans:tot, ok:`${fs.map(f=>D.LADOS[f]).join(' + ')} = ${tot}.`, dica:'Conte os lados de uma figura de cada vez.' }; } });
  ADD(8, obj2, tl2);

  /* ---------- Módulo 9 · Medidas, tempo e dinheiro ---------- */
  const dcm2 = U({ ano, id:'dcm2', title:'Quanto é maior?', bncc:'EF02MA16', color:'#7b1fa2',
    intro:[ { p:'Comparar dois lápis', s:'Um lápis mede doze centímetros e o outro mede oito. O primeiro é quatro centímetros maior.', html:`${D.regua(12,15,'#42a5f5')}${D.regua(8,15,'#ff7043')}` } ],
    gen(l){ const a = rnd(5, 15), b = rnd(2, a-1);
      return { t:'conta', pic: l<=3 ? `${D.regua(a,15,'#42a5f5')}${D.regua(b,15,'#ff7043')}` : '', p: l<=3 ? 'Quantos centímetros o azul é maior?' : `Uma fita mede ${a} cm e outra ${b} cm. Quanto a maior tem a mais?`, s: l<=3 ? 'Leia as duas réguas. Quantos centímetros o lápis azul é maior que o laranja?' : `Uma fita mede ${a} centímetros e outra mede ${b}. Quantos centímetros a maior tem a mais?`, eq: l>=2 ? `${a} − ${b} = {?}` : '{?} cm', ans:a-b, ok:`${a} − ${b} = ${a-b} cm.`, dica:'Leia a medida de cada um e tire a menor da maior.' }; } });
  ADD(9, dcm2);

  /* ---------- Módulo 10 · Chance e gráficos ---------- */
  const pic2 = U({ ano, id:'pic2', title:'Pictograma', bncc:'EF02MA22', color:'#00897b',
    intro:[ { p:'Cada ● vale 1 voto', s:'No pictograma, cada bolinha é um voto. Conte as bolinhas de cada linha para saber quantos votos teve.', html:D.picto([['Pipa',4],['Bola',6]],'●') } ],
    gen(l){ const nomes = shuffle(['Pipa','Bola','Boneca','Pião','Bicicleta']).slice(0, l===1?2:3), vale = l===4?2:1, vs = nomes.map(()=>rnd(1,6)*vale);
      const g = D.picto(nomes.map((n,i)=>[n,vs[i]]), '●', vale);
      if (l<=2 || l===4){ const i = rnd(0,nomes.length-1); return { t:'conta', pic:g, p:`Quantos votos teve ${nomes[i]}?`, s:`Leia o pictograma${vale>1?'. Cada bolinha vale dois':''}. Quantos votos teve ${nomes[i]}?`, eq:'{?}', ans:vs[i], ok:`${nomes[i]}: ${vs[i]} votos.`, dica: vale>1 ? 'Cada bolinha vale 2: conte de 2 em 2.' : 'Conte as bolinhas da linha.' }; }
      const tot = vs.reduce((a,b)=>a+b,0); return { t:'conta', pic:g, p:'Quantos votos ao todo?', s:'Quantas crianças votaram ao todo?', eq:`${vs.join(' + ')} = {?}`, ans:tot, ok:`${tot} votos.`, dica:'Some os votos de todas as linhas.' }; } });
  const pes2 = U({ ano, id:'pes2', title:'Marcar votos com tracinhos', bncc:'EF02MA22, EF02MA23', color:'#ad1457',
    intro:[ { p:'Tracinhos de 5 em 5', s:'Em uma pesquisa, cada voto vira um tracinho. A cada cinco, fazemos um grupo cortado. Assim fica fácil contar de cinco em cinco.', html:D.tabela(['Fruta','Votos','Total'],[['Banana','<b style="font-family:monospace"><s>||||</s> ||</b>','7']]) } ],
    gen(l){ const nomes = shuffle(['Banana','Maçã','Uva','Pera']).slice(0,3), vs = nomes.map(()=>rnd(l===1?1:3, l===1?5:14));
      const rot = n => '<b style="font-family:monospace;letter-spacing:1px">' + Array.from({length:Math.floor(n/5)},()=>'<s>||||</s>').join(' ') + ' ' + '|'.repeat(n%5) + '</b>';
      const tb = D.tabela(['Fruta','Votos'], nomes.map((n,i)=>[n, rot(vs[i])]));
      if (l<=3){ const i = rnd(0,2); return { t:'conta', pic:tb, p:`Quantos votos teve ${nomes[i]}?`, s:`Cada grupo cortado vale cinco. Quantos votos teve ${nomes[i]}?`, eq:'{?}', ans:vs[i], ok:`${nomes[i]}: ${vs[i]}.`, dica:'Conte de 5 em 5 os grupos cortados, depois os tracinhos soltos.' }; }
      const i = vs.indexOf(Math.max(...vs)); if (vs.filter(v=>v===vs[i]).length>1) vs[i]++;
      const tb2 = D.tabela(['Fruta','Votos'], nomes.map((n,k)=>[n, rot(vs[k])]));
      return { t:'opc', pic:tb2, p:'Qual fruta teve mais votos?', s:'Qual fruta teve mais votos?', opts:nomes.map(n=>O(n,n)), ans:nomes[i], cls:'txt', ok:`${nomes[i]} ganhou com ${vs[i]}.`, dica:'Conte os votos de cada fruta e compare.' }; } });
  ADD(10, pic2, pes2);
});

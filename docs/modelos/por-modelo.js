/* =====================================================================
   MODELO TESTADO de arquivo de Português (veja docs/PLANO-PORTUGUES.md, seção 2).
   Copie para conteudo/por1.js (ou por2.js...), troque o ano e as unidades.
   Este arquivo NÃO é carregado pelo index.html: é só referência.
   Testado em 20/12/2026: carregado no app, fuzz (35 mil questões) e jogador PC + celular: errors none, cortes 0.
   ===================================================================== */
window.TRILHA_CONTEUDO.push(api => {
  const { U, MOD, rnd, pick, shuffle, D } = api;   // mesmo começo de conteudo/ano5.js:4-5
  const ano = 1, DISC = 'por';
  const O = (v, h, a) => ({ v, h, a });             // opção de botão (igual a ano5.js:7)
  // Figura da palavra: usa D.fig (conteudo/figuras.js, a criar). Enquanto não existir, mostra a palavra.
  const FIG = (nome, tam=110) => D.fig ? D.fig(nome, tam) : `<div class="eqbig">${nome}</div>`;
  // No pic de questão que pergunta a sílaba, a palavra escrita entregaria a resposta: só mostre se houver desenho.
  const FIGQ = (nome, tam=110) => D.fig ? D.fig(nome, tam) : '';
  // Palavra em cartões de sílaba; k = índice da sílaba trocada por "?" (a criar como D.palavra em desenhos.js)
  const CART = (sils, k=-1) => `<div class="eqbig">${sils.map((s,i)=>i===k?'<u>&nbsp;?&nbsp;</u>':s).join('·')}</div>`;
  // 3 opções sem repetir, sempre com a certa (mesma ideia de tres() em ano5.js:13)
  const tresTxt = (certa, erradas) => shuffle([certa, ...shuffle(erradas.filter(x=>x!==certa)).slice(0,2)]).map(x=>O(x,x));

  /* ---------- 1) Família silábica: UMA função para todas as famílias (padrão da seção 3) ---------- */
  const FAMILIAS = {
    b:{ sil:['ba','be','bi','bo','bu'], pal:[['bo','la'],['ba','na','na'],['bi','co'],['be','bê'],['bu','le']] },
    p:{ sil:['pa','pe','pi','po','pu'], pal:[['pa','to'],['pi','pa'],['pe','ra'],['po','te'],['pu','lo']] },
    m:{ sil:['ma','me','mi','mo','mu'], pal:[['ma','la'],['me','sa'],['mi','lho'],['mo','la'],['mu','ro']] }
  };
  const TODAS = Object.values(FAMILIAS).flatMap(f=>f.sil);
  function familia(c, cor){
    const F = FAMILIAS[c], C = c.toUpperCase();
    return U({ ano, id:`f${c}${ano}p`, title:`Família do ${C}`, bncc:'EF01LP05, EF01LP08', color:cor,
      intro:[
        { p:`${C} de ${F.pal[0].join('')}`, s:`Esta é a letra ${C}. ${F.pal[0].join('')} começa com ${C}.`, html:`${FIG(F.pal[0].join(''))}${CART(F.pal[0])}` },
        { p:`Família do ${C}: ${F.sil.join(' · ')}`, s:`Com as vogais, o ${C} forma a família: ${F.sil.join(', ')}.`, html:CART(F.sil) }
      ],
      gen(l){
        const w = pick(F.pal), nome = w.join(''), s0 = w[0];
        if (l===1){ const outras = shuffle(Object.values(FAMILIAS).flatMap(f=>f.pal).filter(x=>x[0][0]!==c)).slice(0,2);
          const ops = shuffle([w, ...outras]).map(x=>O(x.join(''), FIG(x.join(''),80), x.join('')));
          return { t:'opc', p:`Qual palavra começa com ${s0.toUpperCase()}?`, s:`Qual palavra começa com ${s0}?`, opts:ops, ans:nome, cls:'cenas', ok:`${nome}: ${w.join('-')}.`, dica:`Fale devagar: ${w.join('-')}.`, ajuda:`${s0.toUpperCase()} → ${CART(w,-1)}` }; }
        if (l===2) return { t:'opc', pic:FIGQ(nome), p:`Com que sílaba começa ${nome.toUpperCase()}?`, s:`${nome}. Com que sílaba começa?`, opts:tresTxt(s0, F.sil), ans:s0, cls:'txt', ok:`${w.join('-')}.`, dica:`A primeira parte de ${nome} é ${s0}.` };
        if (l===3) return { t:'opc', pic:`${FIGQ(nome)}${CART(w,0)}`, p:`Complete: ${'_'.repeat(2)}${w.slice(1).join('')}`, s:`Que sílaba falta em ${nome}?`, opts:tresTxt(s0, TODAS), ans:s0, cls:'txt', ok:nome, dica:`Leia em voz baixa: ${w.join('-')}.` };
        const viz = shuffle(Object.values(FAMILIAS).flatMap(f=>f.pal).filter(x=>x.join('')!==nome)).slice(0,2);
        return { t:'opc', p:`Toque no desenho de: ${nome.toUpperCase()}`, s:'Leia a palavra e toque no desenho certo.', opts:shuffle([w,...viz]).map(x=>O(x.join(''),FIG(x.join(''),80),x.join(''))), ans:nome, cls:'cenas', ok:nome, dica:'Leia sílaba por sílaba.' };
      } });
  }
  const fb = familia('b','#e65100'), fp = familia('p','#e65100'), fm = familia('m','#e65100');

  /* ---------- 2) Ortografia "s ou ss" (padrão de N1-N4 de ortografia, seção 4) ---------- */
  const SS = [['pá','ss','aro'],['ca','s','a'],['me','s','a'],['pa','ss','eio'],['o','ss','o'],['ro','s','a'],['va','ss','oura'],['ca','s','aco']];
  const ss = U({ ano, id:`ss${ano}p`, title:'S ou SS?', bncc:'EF02LP03', color:'#e65100',
    intro:[ { p:'Entre vogais: S tem som de Z (casa). SS tem som de S (pássaro).', s:'Entre duas vogais, um S tem som de Z, como em casa. Para o som de S, usamos dois: pássaro.', html:`<div class="eqbig">ca<b>s</b>a · pá<b>ss</b>aro</div>` } ],
    gen(l){
      const [a,x,b] = pick(SS), pal = a+x+b;
      if (l<=2) return { t:'opc', p:`Complete: ${a}<u>&nbsp;?&nbsp;</u>${b}`, s:`Qual completa a palavra ${pal}: s ou ss?`, opts:[O('s','s'),O('ss','ss')], ans:x, cls:'txt', ok:pal, dica:x==='s'?'Som de Z entre vogais: um S só.':'Som de S entre vogais: dois S.', ajuda:l===1?'Som de Z → S · som de S → SS':'' };
      const errado = a+(x==='s'?'ss':'s')+b, outro = a+(x==='s'?'z':'ç')+b;
      return { t:'opc', p:'Qual palavra está escrita certo?', s:`Qual destas palavras está escrita do jeito certo?`, opts:shuffle([pal,errado,outro]).map(v=>O(v,v)), ans:pal, cls:'txt', ok:pal, dica:'Fale a palavra: o som é de S ou de Z?' };
    } });

  /* ---------- 3) "Toque na palavra da frase" (classes e sintaxe, seções 5 e 9) ---------- */
  const FRASES = [ { f:['O','gato','dormiu','no','sofá'], sub:1, ver:2 }, { f:['Bia','comeu','a','maçã'], sub:0, ver:1 }, { f:['A','chuva','molhou','a','rua'], sub:1, ver:2 } ];
  const cls = U({ ano, id:`cls${ano}p`, title:'Nome e ação', bncc:'EF03LP08', color:'#e65100',
    intro:[ { p:'Substantivo = nome. Verbo = ação.', s:'A palavra que dá nome é o substantivo. A palavra que mostra a ação é o verbo.', html:`<div class="eqbig">O <b>gato</b> <u>dormiu</u>.</div>` } ],
    gen(l){
      const F = pick(FRASES), alvo = l%2 ? 'sub' : 'ver', nomeAlvo = alvo==='sub' ? 'o NOME (substantivo)' : 'a AÇÃO (verbo)';
      return { t:'opc', p:`Toque na palavra que é ${nomeAlvo}`, s:`Toque na palavra que é ${alvo==='sub'?'o nome':'a ação'} da frase.`,
        opts:F.f.map((w,i)=>O(String(i), w, w)), ans:String(F[alvo]), cls:F.f.length>4?'txt':'fila',
        ok:`${F.f[F[alvo]]} é ${alvo==='sub'?'substantivo':'verbo'}.`, dica:alvo==='sub'?'Pergunte: quem? o quê?':'Pergunte: o que fez?' };
    } });

  MOD(ano, 'Módulo 1 · MODELO (não publicar)', [fb, fp, fm, ss], DISC);
  MOD(ano, 'Módulo 2 · MODELO (não publicar)', [cls], DISC);
});

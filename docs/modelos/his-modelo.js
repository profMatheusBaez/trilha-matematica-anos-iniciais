/* =====================================================================
   MODELO TESTADO de arquivo de História (veja docs/PLANO-HISTORIA.md, seção 2).
   Copie para conteudo/his1.js (ou his2.js...), troque o ano e as unidades.
   Este arquivo NÃO é carregado pelo index.html: é só referência.
   Os desenhos daqui (pessoa, linhaTempo) devem ir para conteudo/desenhos.js
   quando o primeiro arquivo de História for publicado (como D.pessoa, D.linhaTempo).
   REGRA: tudo que o aluno toca é <button data-v> HTML (o jogador usa el.click(), que não existe em SVG).
   ===================================================================== */
window.TRILHA_CONTEUDO.push(api => {
  const { U, MOD, rnd, pick, shuffle, D } = api;   // mesmo começo de conteudo/ano5.js:4-5
  const DISC = 'his';
  const O = (v, h, a) => ({ v, h, a });
  const INK = '#163040';
  const tres = (certa, todas) => shuffle([certa, ...shuffle(todas.filter(x=>x!==certa)).slice(0,2)]);
  const ROMANO = n => [[10,'X'],[9,'IX'],[5,'V'],[4,'IV'],[1,'I']].reduce((s,[v,r])=>{ while(n>=v){ s+=r; n-=v; } return s; }, '');
  const SECULO = a => Math.floor((a-1)/100)+1;      // 1500 → 15 (XV), 1501 → 16 (XVI), 1822 → 19 (XIX)

  /* ---------- Desenhos (mover para desenhos.js) ---------- */
  // Fases da vida: 0 bebê, 1 criança, 2 adulto, 3 idoso (cabelo branco e bengala). Altura muda com a idade.
  const FASE = ['bebê','criança','adulto','idoso'];
  const pessoa = (f, tam=90) => {
    const h = [70,120,170,160][f], y0 = 180-h, cab = [26,22,20,20][f], corC = f===3 ? '#eceff1' : '#6d4c41';
    let b = `<g stroke="${INK}" stroke-width="4" stroke-linejoin="round" stroke-linecap="round">`;
    if (f===0) b += `<ellipse cx="60" cy="${y0+52}" rx="30" ry="22" fill="#fff59d"/><circle cx="60" cy="${y0+22}" r="${cab}" fill="#ffcc80"/>`;
    else { const tr = y0+cab*2;
      b += `<rect x="40" y="${tr}" width="40" height="${h*0.42}" rx="10" fill="${['','#ef5350','#42a5f5','#8d6e63'][f]}"/>`;
      b += `<path d="M48 ${tr+h*0.42}V178M72 ${tr+h*0.42}V178" stroke-width="8"/>`;
      b += `<circle cx="60" cy="${y0+cab}" r="${cab}" fill="#ffcc80"/><path d="M${60-cab} ${y0+cab-4}q${cab} -${cab*1.4} ${cab*2} 0" fill="${corC}"/>`;
      if (f===3) b += `<path d="M86 ${tr+20}v${178-tr-20}" stroke="#795548" stroke-width="6"/><path d="M80 ${tr+16}l6 4" />`; }
    return `<svg class="dsn" viewBox="0 0 120 184" style="width:calc(${tam}px*var(--z))" aria-hidden="true">${b}</g></svg>`;
  };
  // Linha do tempo: evs = [[ano, 'texto curto'], ...] em ordem; marca = índice destacado
  // Linha do tempo: evs = [[ano, 'texto curto'], ...] em ordem; marca = índice destacado.
  // Fonte grande e texto quebrado em 2 linhas para caber no celular (testado em 390 px).
  const linhaTempo = (evs, marca=-1) => {
    const w = 640, x = i => 112 + i*(w-224)/Math.max(1, evs.length-1);
    const duas = t => { const p = t.split(' '); if (p.length<2) return [t]; const m = Math.ceil(p.length/2); return [p.slice(0,m).join(' '), p.slice(m).join(' ')]; };
    let b = `<line x1="20" y1="70" x2="${w-10}" y2="70" stroke="${INK}" stroke-width="6"/><path d="M${w-6} 70l-20-12v24z" fill="${INK}"/>`;
    evs.forEach(([a,t],i) => { const cor = i===marca ? '#e53935' : '#0097a7';
      b += `<circle cx="${x(i)}" cy="70" r="14" fill="${cor}" stroke="${INK}" stroke-width="3"/><text x="${x(i)}" y="44" text-anchor="middle" font-size="32" font-weight="900" fill="${INK}">${a}</text>`;
      duas(t).forEach((ln,j) => { b += `<text x="${x(i)}" y="${116+j*30}" text-anchor="middle" font-size="24" font-weight="800" fill="${INK}">${ln}</text>`; }); });
    return `<svg class="dsn" viewBox="0 0 ${w} 160" style="width:min(98%,calc(680px*var(--z)))" aria-hidden="true">${b}</svg>`;
  };

  /* ---------- 1) 1º ano · Fases da vida: antes e depois (EF01HI01, EF02HI06) ---------- */
  const vida = U({ ano:1, id:'vid1h', title:'Eu cresço: antes e depois', bncc:'EF01HI01, EF02HI06', color:'#6d4c41',
    intro:[
      { p:'Bebê → criança → adulto → idoso', s:'Todo mundo cresce. Primeiro é bebê, depois criança, depois adulto e, por fim, idoso.', html:`<div class="objrow" style="align-items:flex-end">${[0,1,2,3].map(f=>pessoa(f,80)).join('')}</div>` },
      { p:'Você já foi bebê. ANTES de ser criança, você era bebê.', s:'Você já foi bebê. Antes de ser criança, você era um bebê. Depois, vai ser adulto.', html:`<div class="objrow" style="align-items:flex-end">${pessoa(0,80)}${pessoa(1,80)}</div>` }
    ],
    gen(l){
      const bt = f => O(String(f), pessoa(f,80), FASE[f]);
      if (l===1){ const [a,b] = shuffle([0,1,2,3]).slice(0,2), velho = Math.max(a,b);
        return { t:'opc', p:'Quem é MAIS VELHO?', s:'Toque em quem é mais velho.', opts:[bt(a),bt(b)], ans:String(velho), cls:'cenas', ok:`O ${FASE[velho]} é mais velho.`, dica:'Quem vive há mais tempo é mais velho.', ajuda:'Ordem: bebê → criança → adulto → idoso' }; }
      if (l===2){ const fs = shuffle([0,1,2,3]).slice(0,3), prim = Math.min(...fs);
        return { t:'opc', p:'Quem vem PRIMEIRO na vida?', s:'Destas pessoas, qual fase vem primeiro na vida?', opts:fs.map(bt), ans:String(prim), cls:'cenas', ok:`Primeiro: ${FASE[prim]}.`, dica:'Todo mundo começa pequeno.' }; }
      const depois = l===3 || rnd(0,1)===0, f = depois ? rnd(0,2) : rnd(1,3), ans = depois ? f+1 : f-1;
      return { t:'opc', pic:`<div class="objrow" style="align-items:flex-end">${depois?pessoa(f,80):''}<div class="eqbig">?</div>${depois?'':pessoa(f,80)}</div>`,
        p:`O que vem ${depois?'DEPOIS':'ANTES'} de ${FASE[f]==='idoso'?'idoso':FASE[f]}?`, s:`O que vem ${depois?'depois':'antes'} de ${FASE[f]}?`,
        opts:shuffle([0,1,2,3].filter(x=>x!==f)).map(bt), ans:String(ans), cls:'cenas', ok:`${depois?'Depois':'Antes'} de ${FASE[f]}: ${FASE[ans]}.`, dica:'Bebê → criança → adulto → idoso.' };
    } });

  /* ---------- 2) 5º ano · Linha do tempo: ordem, anos e séculos (EF05HI08, EF04HI01) ---------- */
  const EVS = [ [1494,'Tratado de Tordesilhas'], [1500,'Chegada dos portugueses'], [1534,'Capitanias hereditárias'], [1549,'Governo-geral em Salvador'],
    [1630,'Holandeses em Pernambuco'], [1789,'Inconfidência Mineira'], [1808,'Família real no Brasil'], [1822,'Independência'], [1888,'Lei Áurea'], [1889,'Proclamação da República'] ];
  const crono = U({ ano:5, id:'cro5h', title:'Linha do tempo do Brasil', bncc:'EF05HI08, EF04HI01', color:'#6d4c41',
    intro:[
      { p:'Na linha do tempo, o mais antigo fica à esquerda.', s:'Na linha do tempo, os fatos ficam em ordem. O mais antigo fica à esquerda e o mais recente à direita.', html:linhaTempo([[1500,'Portugueses'],[1822,'Independência'],[1889,'República']]) },
      { p:'Século = 100 anos. 1822 está no século XIX (19).', s:'Um século tem cem anos. O ano mil oitocentos e vinte e dois está no século dezenove, escrito em números romanos: X I X.', html:`<div class="eqbig">1822 → 18 + 1 = 19 → XIX</div>` }
    ],
    gen(l){
      if (l===1 || l===4){ const evs = shuffle(EVS).slice(0, l===1?2:3).sort((a,b)=>a[0]-b[0]), prim = evs[0];
        return { t:'opc', pic: l===1 ? linhaTempo(evs) : '', p:'Qual aconteceu PRIMEIRO?', s:'Qual destes fatos aconteceu primeiro?',
          opts:shuffle(evs).map(([a,t])=>O(t, l===1?`${t} (${a})`:t, t)), ans:prim[1], cls:'txt', ok:`${prim[1]}: ${prim[0]}.`, dica:'O ano menor é o mais antigo.', ajuda: l===1 ? 'O mais antigo fica à esquerda.' : '' }; }
      if (l===2){ const [a,b] = shuffle(EVS).slice(0,2).sort((x,y)=>x[0]-y[0]);
        return { t:'conta', pic:linhaTempo([a,b]), p:`Quantos anos se passaram de ${a[0]} (${a[1]}) até ${b[0]} (${b[1]})?`, s:`Quantos anos se passaram do ano ${a[0]} até o ano ${b[0]}?`,
          eq:`${b[0]} − ${a[0]} = {?}`, ans:b[0]-a[0], ok:`${b[0]-a[0]} anos.`, dica:'Faça o ano maior menos o ano menor.' }; }
      const [a,t] = pick(EVS), s = SECULO(a), op = tres(s, [s-2,s-1,s+1,s+2]);
      return { t:'opc', p:`${t} foi em ${a}. Em que século?`, s:`${t} aconteceu no ano ${a}. Em que século foi?`, opts:op.map(n=>O(String(n), `${ROMANO(n)} (${n})`, `século ${n}`)), ans:String(s), cls:'txt',
        ok:`${a} é do século ${ROMANO(s)}.`, dica:`Tire os dois últimos números e some 1: ${String(a).slice(0,2)} + 1 = ${s}${a%100===0?' (ano terminado em 00 não soma)':''}.` };
    } });

  /* ---------- 3) Banco de conceitos: o padrão de quase todo o 4º ao 9º ano ----------
     Cobre "O que foi / Responda", "Relacione as colunas", "Complete" e "V ou F" dos livros.
     Troque só o BANCO: { k:'termo', d:'explicação curta (até ~60 letras)' }. Mínimo 6 itens por unidade. */
  function conceitos({ ano, id, title, bncc, color='#6d4c41', BANCO, intro }){
    return U({ ano, id, title, bncc, color, intro: intro || BANCO.slice(0,2).map(c=>({ p:`${c.k}: ${c.d}`, s:`${c.k}: ${c.d}.`, html:`<div class="eqbig" style="font-size:clamp(24px,3vw,44px)">${c.k}</div>` })),
      gen(l){
        const c = pick(BANCO), ks = BANCO.map(x=>x.k), ds = BANCO.map(x=>x.d);
        if (l===1 || l===4) return { t:'opc', p:`O que é: ${c.d}?`, s:`Qual é o nome disto: ${c.d}?`, opts:tres(c.k, ks).map(k=>O(k,k)), ans:c.k, cls:'txt', ok:`${c.k}: ${c.d}.`, dica:`Releia: ${c.d}.`, ajuda: l===1 ? `Começa com "${c.k.slice(0,3)}…"` : '' };
        if (l===2){ const ver = rnd(0,1)===1, d = ver ? c.d : pick(ds.filter(x=>x!==c.d));
          return { t:'opc', p:`Verdadeiro ou falso? ${c.k}: ${d}.`, s:`Verdadeiro ou falso? ${c.k}: ${d}.`, opts:[O('V','Verdadeiro'),O('F','Falso')], ans:ver?'V':'F', cls:'txt', ok:`${c.k}: ${c.d}.`, dica:`${c.k} é: ${c.d}.` }; }
        return { t:'opc', p:`${c.k} é…`, s:`O que é ${c.k}?`, opts:tres(c.d, ds).map(d=>O(d,d)), ans:c.d, cls:'txt', ok:`${c.k}: ${c.d}.`, dica:'Pense no que você viu no Conheça.' };
      } });
  }
  const col = conceitos({ ano:5, id:'col5h', title:'Brasil Colônia', bncc:'EF05HI01, EF04HI10', BANCO:[
    { k:'Pau-brasil', d:'madeira vermelha, o primeiro produto explorado' },
    { k:'Capitanias hereditárias', d:'faixas de terra dadas a donatários' },
    { k:'Governo-geral', d:'governo central criado em Salvador' },
    { k:'Engenho', d:'fazenda onde se fazia açúcar de cana' },
    { k:'Jesuítas', d:'padres que catequizavam os indígenas' },
    { k:'Quilombo', d:'comunidade de pessoas escravizadas que fugiram' },
    { k:'Bandeirantes', d:'paulistas que iam ao sertão atrás de ouro' },
    { k:'Tordesilhas', d:'tratado que dividiu as terras entre Portugal e Espanha' } ] });

  MOD(1, 'Módulo 1 · MODELO (não publicar)', [vida], DISC);
  MOD(5, 'Módulo 1 · MODELO (não publicar)', [crono, col], DISC);
});

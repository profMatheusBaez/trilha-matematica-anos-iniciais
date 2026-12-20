/* =====================================================================
   MODELO TESTADO de arquivo de Ciências (veja docs/PLANO-CIENCIAS.md, seção 2).
   Copie para conteudo/cie1.js (ou cie2.js...), troque o ano e as unidades.
   Este arquivo NÃO é carregado pelo index.html: é só referência.
   Os desenhos daqui (ser, corpo, cicloAgua) devem ir para conteudo/desenhos.js
   quando o primeiro arquivo de Ciências for publicado (como D.ser, D.corpo, D.cicloAgua).
   REGRA: tudo que o aluno toca é <button data-v> HTML (o jogador usa el.click(), que não existe em SVG).
   ===================================================================== */
window.TRILHA_CONTEUDO.push(api => {
  const { U, MOD, rnd, pick, shuffle, D } = api;   // mesmo começo de conteudo/ano5.js:4-5
  const DISC = 'cie';
  const O = (v, h, a) => ({ v, h, a });
  const INK = '#163040';
  const tres = (certa, todas) => shuffle([certa, ...shuffle(todas.filter(x=>x!==certa)).slice(0,2)]);
  const sv = (vb, body, w) => `<svg class="dsn" viewBox="${vb}" style="width:calc(${w}px*var(--z))" aria-hidden="true"><g stroke="${INK}" stroke-width="4" stroke-linejoin="round" stroke-linecap="round">${body}</g></svg>`;

  /* ---------- Desenhos (mover para desenhos.js) ---------- */
  // Seres vivos e elementos não vivos, para o 1º ano (que não lê). Os objetos de D.objeto também servem como "não vivos".
  const SER = {
    arvore: ['árvore', true,  '<rect x="52" y="70" width="16" height="42" fill="#8d6e63"/><circle cx="60" cy="50" r="36" fill="#66bb6a"/>'],
    flor:   ['flor', true,    '<path d="M60 112V60" stroke="#2e7d32" stroke-width="6"/><circle cx="60" cy="44" r="12" fill="#ffca28"/>' + [0,72,144,216,288].map(a=>`<circle cx="${60+22*Math.cos(a*Math.PI/180)}" cy="${44+22*Math.sin(a*Math.PI/180)}" r="11" fill="#ec407a"/>`).join('')],
    peixe:  ['peixe', true,   '<path d="M20 60q40-40 80 0q-40 40-80 0z" fill="#42a5f5"/><path d="M96 60l20-18v36z" fill="#42a5f5"/><circle cx="40" cy="55" r="4" fill="#fff"/>'],
    passaro:['pássaro', true, '<ellipse cx="60" cy="66" rx="34" ry="24" fill="#ffa726"/><circle cx="88" cy="46" r="16" fill="#ffa726"/><path d="M102 46l14 5-14 5z" fill="#ffee58"/><circle cx="92" cy="42" r="3" fill="#fff"/><path d="M40 66q14-26 30 0" fill="#fb8c00"/><path d="M52 90v18M68 90v18"/>'],
    pedra:  ['pedra', false,  '<path d="M18 96q-6-30 22-46q30-14 54 6q20 18 8 40z" fill="#9e9e9e"/>'],
    nuvem:  ['nuvem', false,  '<path d="M26 84q-18 0-18-18q2-18 22-16q6-24 32-20q22 4 24 24q22-2 24 16q0 14-16 14z" fill="#eceff1"/>']
  };
  const ser = (k, tam=90) => sv('0 0 120 120', SER[k][2], tam);

  // Corpo humano em esquema, com um botão "?" sobre cada órgão (posição em % da figura).
  const ORG = { cerebro:['cérebro',50,13], pulmoes:['pulmões',35,40], coracao:['coração',58,43], figado:['fígado',36,55], estomago:['estômago',63,55], rins:['rins',27,66], intestino:['intestino',53,70], bexiga:['bexiga',50,85] };
  const corpo = (quais, rotulo=false) => {
    const fig = `<svg viewBox="0 0 200 300" style="position:absolute;inset:0;width:100%;height:100%" aria-hidden="true"><g stroke="${INK}" stroke-width="3" stroke-linejoin="round">
      <circle cx="100" cy="40" r="34" fill="#ffcc80"/><ellipse cx="100" cy="36" rx="22" ry="16" fill="#f8bbd0"/>
      <rect x="88" y="72" width="24" height="14" fill="#ffcc80"/><rect x="40" y="84" width="120" height="196" rx="40" fill="#ffe0b2"/>
      <ellipse cx="72" cy="122" rx="18" ry="28" fill="#f48fb1"/><ellipse cx="128" cy="122" rx="18" ry="28" fill="#f48fb1"/><path d="M110 120q12-10 18 2q2 14-14 22q-14-10-10-20q2-8 6-4z" fill="#e53935"/>
      <path d="M50 150q30-10 46 6q-10 18-46 12z" fill="#8d6e63"/><path d="M112 150q28-6 32 14q-10 14-30 8z" fill="#ffa726"/>
      <ellipse cx="56" cy="198" rx="9" ry="14" fill="#c62828"/><ellipse cx="144" cy="198" rx="9" ry="14" fill="#c62828"/>
      <path d="M78 190q44-12 46 14q-2 22-44 14q-14-14-2-28z" fill="#ffab91"/><path d="M86 200q20 6 30 0M86 212q22 4 30-2" fill="none" stroke-width="2"/>
      <ellipse cx="100" cy="252" rx="16" ry="12" fill="#fff59d"/></g></svg>`;
    const bts = quais.map(k => `<button class="gopt" data-v="${k}" aria-label="${ORG[k][0]}" style="position:absolute;left:${ORG[k][1]}%;top:${ORG[k][2]}%;transform:translate(-50%,-50%);min-width:0;min-height:0;padding:2px 6px;font-size:clamp(13px,1.4vw,20px);opacity:.92">${rotulo?ORG[k][0]:'?'}</button>`).join('');
    return `<div style="position:relative;width:min(66vw,calc(300px*var(--z)));aspect-ratio:2/3">${fig}${bts}</div>`;
  };

  // Ciclo da água: cena própria com 4 botões nas etapas.
  const ETAPA = { evaporacao:['evaporação',28,58], condensacao:['condensação',52,16], precipitacao:['precipitação',72,46], infiltracao:['infiltração',84,86] };
  const cicloAgua = (rotulo=false) => {
    const fig = `<svg viewBox="0 0 400 260" style="position:absolute;inset:0;width:100%;height:100%" aria-hidden="true"><g stroke="${INK}" stroke-width="3" stroke-linejoin="round">
      <rect x="0" y="0" width="400" height="260" fill="#e1f5fe" stroke="none"/><circle cx="40" cy="40" r="24" fill="#ffca28"/>
      <path d="M0 200q100-20 200 0v60H0z" fill="#42a5f5"/><path d="M200 200l70-90 60 60 70-40v130H200z" fill="#8d6e63"/><path d="M200 230h200v30H200z" fill="#6d4c41"/>
      <path d="M150 52q-16 0-16-14q2-14 18-12q6-18 28-14q16 4 18 18q18-2 20 12q0 10-12 10z" fill="#fff"/><path d="M262 60q-14 0-14-12q2-12 16-10q6-16 26-12q14 4 16 16q16-2 18 10q0 8-10 8z" fill="#b0bec5"/>
      <path d="M90 180v-90M84 100l6-12 6 12" fill="none" stroke="#0277bd" stroke-dasharray="6 6"/>
      <path d="M270 80l-8 24M290 80l-8 24M310 80l-8 24" stroke="#0277bd"/><path d="M330 244v-26M324 236l6 10 6-10" stroke="#0277bd" fill="none"/></g></svg>`;
    const bts = Object.keys(ETAPA).map(k => `<button class="gopt" data-v="${k}" aria-label="${ETAPA[k][0]}" style="position:absolute;left:${ETAPA[k][1]}%;top:${ETAPA[k][2]}%;transform:translate(-50%,-50%);min-width:0;min-height:0;padding:2px 8px;font-size:clamp(13px,1.4vw,20px)">${rotulo?ETAPA[k][0]:'?'}</button>`).join('');
    return `<div style="position:relative;width:min(94vw,calc(520px*var(--z)));aspect-ratio:400/260">${fig}${bts}</div>`;
  };

  /* ---------- Funções-padrão (iguais às de his-modelo.js; levar para conteudo/hg-comum.js ou cie-comum.js) ---------- */
  // C · banco de conceitos { k:'termo', d:'explicação curta' }
  function conceitos({ ano, id, title, bncc, color='#43a047', BANCO, intro }){
    return U({ ano, id, title, bncc, color, intro: intro || BANCO.slice(0,2).map(c=>({ p:`${c.k}: ${c.d}`, s:`${c.k}: ${c.d}.`, html:`<div class="eqbig" style="font-size:clamp(24px,3vw,44px)">${c.k}</div>` })),
      gen(l){
        const c = pick(BANCO), ks = BANCO.map(x=>x.k), ds = BANCO.map(x=>x.d);
        if (l===1 || l===4) return { t:'opc', p:`O que é: ${c.d}?`, s:`Qual é o nome disto: ${c.d}?`, opts:tres(c.k, ks).map(k=>O(k,k)), ans:c.k, cls:'txt', ok:`${c.k}: ${c.d}.`, dica:`Releia: ${c.d}.`, ajuda: l===1 ? `Começa com "${c.k.slice(0,3)}…"` : '' };
        if (l===2){ const ver = rnd(0,1)===1, d = ver ? c.d : pick(ds.filter(x=>x!==c.d));
          return { t:'opc', p:`Verdadeiro ou falso? ${c.k}: ${d}.`, s:`Verdadeiro ou falso? ${c.k}: ${d}.`, opts:[O('V','Verdadeiro'),O('F','Falso')], ans:ver?'V':'F', cls:'txt', ok:`${c.k}: ${c.d}.`, dica:`${c.k} é: ${c.d}.` }; }
        return { t:'opc', p:`${c.k} é…`, s:`O que é ${c.k}?`, opts:tres(c.d, ds).map(d=>O(d,d)), ans:c.d, cls:'txt', ok:`${c.k}: ${c.d}.`, dica:'Pense no que você viu no Conheça.' };
      } });
  }
  // K · classificar: BANCO = [['item','grupo'], ...]; GRUPOS = { grupo:'pista curta' }. É o "classifique / separe nas colunas / pinte os…" do livro.
  function classifica({ ano, id, title, bncc, color='#43a047', BANCO, GRUPOS, intro }){
    const gs = Object.keys(GRUPOS);
    return U({ ano, id, title, bncc, color, intro, gen(l){
      const [it, g] = pick(BANCO);
      if (l<=2){ const ops = l===1 && gs.length>2 ? tres(g, gs).slice(0,2).concat(g).filter((x,i,a)=>a.indexOf(x)===i) : tres(g, gs);
        return { t:'opc', p:`${it.toUpperCase()}: em que grupo fica?`, s:`Em que grupo fica: ${it}?`, opts:shuffle(ops).map(x=>O(x,x)), ans:g, cls:'txt', ok:`${it}: ${g}.`, dica:`${g}: ${GRUPOS[g]}.`, ajuda: l===1 ? `${g}: ${GRUPOS[g]}` : '' }; }
      if (l===3){ const outros = shuffle(BANCO.filter(x=>x[1]!==g)).slice(0,2).map(x=>x[0]);
        return { t:'opc', p:`Qual destes é ${g.toUpperCase()}?`, s:`Qual destes é ${g}?`, opts:shuffle([it, ...outros]).map(x=>O(x,x)), ans:it, cls:'txt', ok:`${it}: ${g}.`, dica:`${g}: ${GRUPOS[g]}.` }; }
      const ver = rnd(0,1)===1, gg = ver ? g : pick(gs.filter(x=>x!==g));
      return { t:'opc', p:`Verdadeiro ou falso? ${it}: ${gg}.`, s:`Verdadeiro ou falso? ${it} é do grupo ${gg}.`, opts:[O('V','Verdadeiro'),O('F','Falso')], ans:ver?'V':'F', cls:'txt', ok:`${it}: ${g}.`, dica:`${g}: ${GRUPOS[g]}.` };
    } });
  }

  /* ---------- 1) 1º ano · Vivo ou não vivo (EF01CI... / natureza; com desenhos, sem leitura) ---------- */
  const VIVO = Object.keys(SER).filter(k=>SER[k][1]), NVIVO = Object.keys(SER).filter(k=>!SER[k][1]);
  const OBJ = Object.keys(D.OBJNOME);   // bola, lata, caixa, dado...: também não vivos
  const vivo = U({ ano:1, id:'viv1c', title:'Vivo ou não vivo', bncc:'EF01CI01, EF02CI04', color:'#43a047',
    intro:[
      { p:'Seres vivos nascem, crescem e morrem.', s:'A árvore, a flor, o peixe e o pássaro são seres vivos: eles nascem, crescem, se alimentam e morrem.', html:`<div class="objrow">${VIVO.map(k=>ser(k,80)).join('')}</div>` },
      { p:'Pedra, nuvem e bola não são vivos.', s:'A pedra, a nuvem e a bola não nascem nem crescem. Elas não são seres vivos.', html:`<div class="objrow">${ser('pedra',80)}${ser('nuvem',80)}${D.objeto('bola',80)}</div>` }
    ],
    gen(l){
      const btV = k => O(k, ser(k,80), SER[k][0]), btN = k => SER[k] ? btV(k) : O(k, D.objeto(k,80), D.OBJNOME[k]);
      const nomeN = k => SER[k] ? SER[k][0] : D.OBJNOME[k];
      const querVivo = l===2 ? false : l===4 ? rnd(0,1)===1 : true;
      const n = l>=3 ? 3 : 2;
      const certo = pick(querVivo ? VIVO : [...NVIVO, ...OBJ]);
      const resto = shuffle(querVivo ? [...NVIVO, ...OBJ] : VIVO).slice(0, n-1);
      return { t:'opc', p: querVivo ? 'Toque no SER VIVO' : 'Toque no que NÃO é vivo', s: querVivo ? 'Qual destes é um ser vivo? Toque nele.' : 'Qual destes não é um ser vivo? Toque nele.',
        opts:shuffle([certo, ...resto]).map(btN), ans:certo, cls:'cenas', ok: querVivo ? `${SER[certo][0]}: ser vivo. Nasce, cresce e morre.` : `${nomeN(certo)}: não é vivo.`,
        dica:'Ser vivo nasce, cresce, se alimenta e morre.', ajuda: l===1 ? 'Plantas e animais são seres vivos.' : '' };
    } });

  /* ---------- 2) 3º ano · Grupos de animais (K, EF03CI04 / EF03CI06) ---------- */
  const ani = classifica({ ano:3, id:'ani3c', title:'Grupos de animais', bncc:'EF03CI04, EF03CI06',
    GRUPOS:{ 'mamífero':'tem pelos e mama quando filhote', 'ave':'tem penas e bico', 'réptil':'tem escamas secas ou casco', 'anfíbio':'pele úmida; vive na água e na terra', 'peixe':'tem nadadeiras e respira na água' },
    BANCO:[['cachorro','mamífero'],['baleia','mamífero'],['morcego','mamífero'],['galinha','ave'],['pinguim','ave'],['beija-flor','ave'],['jacaré','réptil'],['tartaruga','réptil'],['cobra','réptil'],['sapo','anfíbio'],['perereca','anfíbio'],['salamandra','anfíbio'],['tubarão','peixe'],['lambari','peixe'],['cavalo-marinho','peixe']],
    intro:[
      { p:'Vertebrados: mamíferos, aves, répteis, anfíbios e peixes.', s:'Os animais com coluna vertebral formam cinco grupos: mamíferos, aves, répteis, anfíbios e peixes.', html:`<div class="objrow">${ser('peixe',70)}${ser('passaro',70)}</div>` },
      { p:'Cuidado: a baleia é mamífero e o morcego também!', s:'Cuidado com as pegadinhas: a baleia vive na água, mas mama quando filhote. Ela é mamífero. O morcego voa, mas também é mamífero.', html:'<div class="eqbig">baleia → mamífero</div>' }
    ] });

  /* ---------- 3) 4º/5º ano · Ciclo da água e mudanças de estado (EF05CI02, EF04CI02) ---------- */
  const MUD = [['sólido','líquido','fusão'],['líquido','sólido','solidificação'],['líquido','gasoso','vaporização'],['gasoso','líquido','condensação']];
  const agua = U({ ano:5, id:'agu5c', title:'Ciclo da água', bncc:'EF05CI02, EF04CI02', color:'#43a047',
    intro:[
      { p:'Evaporação → condensação → precipitação → infiltração', s:'O Sol aquece a água, que evapora. O vapor esfria e forma as nuvens: condensação. A chuva cai: precipitação. A água entra no solo: infiltração.', html:cicloAgua(true) },
      { p:'Gelo → água: fusão. Água → vapor: vaporização.', s:'Quando o gelo derrete, vira água líquida: é a fusão. Quando a água vira vapor, é a vaporização.', html:'<div class="eqbig" style="font-size:clamp(22px,3vw,40px)">sólido → líquido → gasoso</div>' }
    ],
    gen(l){
      if (l<=2){ const k = pick(Object.keys(ETAPA));
        return { t:'opc', pic:cicloAgua(false), p:`Toque na etapa: ${ETAPA[k][0].toUpperCase()}`, s:`Toque na etapa do ciclo da água: ${ETAPA[k][0]}.`, ans:k, ok:`Isso é a ${ETAPA[k][0]}.`,
          dica:{evaporacao:'A água sobe do mar, aquecida pelo Sol.',condensacao:'O vapor esfria lá no alto e forma nuvens.',precipitacao:'A água cai da nuvem: chuva.',infiltracao:'A água entra no chão.'}[k],
          ajuda: l===1 ? 'Evaporação sobe do mar · condensação forma nuvens · precipitação é a chuva · infiltração entra no solo' : '' }; }
      const [de, para, nome] = pick(MUD);
      if (l===3) return { t:'opc', p:`De ${de.toUpperCase()} para ${para.toUpperCase()}: que nome tem?`, s:`Quando a matéria passa de ${de} para ${para}, que nome tem essa mudança?`, opts:tres(nome, MUD.map(m=>m[2])).map(x=>O(x,x)), ans:nome, cls:'txt', ok:`${de} → ${para}: ${nome}.`, dica:'Fusão derrete; solidificação congela; vaporização vira vapor; condensação vira gotinhas.' };
      const ex = { 'fusão':'O sorvete derrete no sol.', 'solidificação':'A água vira gelo no congelador.', 'vaporização':'A roupa molhada seca no varal.', 'condensação':'O copo gelado fica molhado por fora.' };
      return { t:'opc', p:`${ex[nome]} Que mudança é essa?`, s:`${ex[nome]} Que mudança de estado é essa?`, opts:tres(nome, MUD.map(m=>m[2])).map(x=>O(x,x)), ans:nome, cls:'txt', ok:`${nome}: ${de} → ${para}.`, dica:'Pense: virou o quê? Líquido, sólido ou vapor?' };
    } });

  /* ---------- 4) 5º ano · Órgãos do corpo (toque no corpo, EF05CI06 / EF04CI…) ---------- */
  const FUN = { cerebro:'comanda o corpo', pulmoes:'trocam o ar: entra oxigênio', coracao:'bombeia o sangue', figado:'produz a bile', estomago:'começa a digerir a comida', rins:'filtram o sangue e fazem a urina', intestino:'absorve os nutrientes', bexiga:'guarda a urina' };
  const orgaos = U({ ano:5, id:'org5c', title:'Órgãos do corpo', bncc:'EF05CI06, EF05CI07', color:'#43a047',
    intro:[
      { p:'Cada órgão tem um trabalho no corpo.', s:'Dentro do corpo, cada órgão tem um trabalho. O coração bombeia o sangue e os pulmões trocam o ar.', html:corpo(Object.keys(ORG), true) }
    ],
    gen(l){
      const k = pick(Object.keys(ORG));
      if (l<=2) return { t:'opc', pic:corpo(Object.keys(ORG), false), p:`Toque no ${ORG[k][0].toUpperCase()}`, s:`Toque no órgão: ${ORG[k][0]}.`, ans:k, ok:`${ORG[k][0]}: ${FUN[k]}.`, dica:`O ${ORG[k][0]} ${FUN[k]}.`, ajuda: l===1 ? `${ORG[k][0]}: ${FUN[k]}` : '' };
      if (l===3) return { t:'opc', pic:corpo(Object.keys(ORG), false), p:`Toque no órgão que ${FUN[k]}.`, s:`Qual órgão ${FUN[k]}? Toque nele.`, ans:k, ok:`${ORG[k][0]}.`, dica:`É o ${ORG[k][0]}.` };
      return { t:'opc', p:`Qual órgão ${FUN[k]}?`, s:`Qual órgão ${FUN[k]}?`, opts:tres(k, Object.keys(ORG)).map(x=>O(x, ORG[x][0], ORG[x][0])), ans:k, cls:'txt', ok:`${ORG[k][0]}.`, dica:`Lembre do Conheça: ${ORG[k][0]}.` };
    } });

  /* ---------- 5) 8º ano · Consumo de energia (N, EF08CI04 / EF08CI05) ---------- */
  const APAR = [['lâmpada de LED',10],['ventilador',60],['televisão',100],['computador',200],['geladeira',150],['chuveiro elétrico',5000]];
  const ener = U({ ano:8, id:'ene8c', title:'Quanto gasta?', bncc:'EF08CI04, EF08CI05', color:'#43a047',
    intro:[
      { p:'Energia (Wh) = potência (W) × tempo (h)', s:'A energia gasta é a potência do aparelho, em watts, vezes o tempo ligado, em horas. O resultado é em watt-hora.', html:'<div class="eqbig" style="font-size:clamp(22px,3vw,40px)">60 W × 3 h = 180 Wh</div>' },
      { p:'1 kWh = 1000 Wh. A conta de luz cobra por kWh.', s:'Mil watts-hora são um quilowatt-hora. A conta de luz cobra cada quilowatt-hora.', html:'<div class="eqbig">1000 Wh = 1 kWh</div>' }
    ],
    gen(l){
      const [ap, w] = pick(l<=2 ? APAR.slice(0,5) : APAR), h = rnd(1, l===1 ? 4 : 8);
      if (l<=2) return { t:'conta', p:`${ap}: ${w} W, ligado ${h} h. Quantos Wh?`, s:`A ${ap} tem ${w} watts e fica ligada ${h} horas. Quantos watts-hora ela gasta?`, eq:`${w} × ${h} = {?} Wh`, ans:w*h, ok:`${w*h} Wh.`, dica:`Potência vezes tempo: ${w} × ${h}.`, ajuda: l===1 ? 'watts × horas' : '' };
      if (l===3){ const d = rnd(2,6)*5, wh = 1000*rnd(1,3), hh = wh/1000;
        return { t:'conta', p:`Gastou ${wh} Wh. Quantos kWh?`, s:`Um aparelho gastou ${wh} watts-hora. Quantos quilowatts-hora são?`, eq:`${wh} ÷ 1000 = {?} kWh`, ans:hh, ok:`${hh} kWh.`, dica:'1 kWh = 1000 Wh: divida por mil.' }; }
      const kwh = rnd(2,9), preco = pick([1,2]);
      return { t:'conta', p:`${kwh} kWh a R$ ${preco} cada. Quanto custa?`, s:`O consumo foi de ${kwh} quilowatts-hora, e cada um custa ${preco} ${preco>1?'reais':'real'}. Quanto custa?`, eq:`${kwh} × ${preco} = R$ {?}`, ans:kwh*preco, ok:`R$ ${kwh*preco}.`, dica:'Multiplique os kWh pelo preço de cada um.' };
    } });

  const sis = conceitos({ ano:5, id:'sis5c', title:'Sistemas do corpo', bncc:'EF05CI06, EF05CI07', BANCO:[
    { k:'Sistema digestório', d:'transforma o alimento em nutrientes' },
    { k:'Sistema respiratório', d:'leva o oxigênio do ar para o sangue' },
    { k:'Sistema circulatório', d:'leva o sangue a todo o corpo' },
    { k:'Sistema urinário', d:'filtra o sangue e elimina a urina' },
    { k:'Sistema nervoso', d:'recebe informações e comanda o corpo' },
    { k:'Sistema locomotor', d:'ossos e músculos que movem o corpo' } ] });

  MOD(1, 'Módulo 1 · MODELO (não publicar)', [vivo], DISC);
  MOD(3, 'Módulo 1 · MODELO (não publicar)', [ani], DISC);
  MOD(5, 'Módulo 1 · MODELO (não publicar)', [agua, orgaos, sis], DISC);
  MOD(8, 'Módulo 1 · MODELO (não publicar)', [ener], DISC);
});

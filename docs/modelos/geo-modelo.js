/* =====================================================================
   MODELO TESTADO de arquivo de Geografia (veja docs/PLANO-GEOGRAFIA.md, seção 2).
   Copie para conteudo/geo1.js (ou geo2.js...), troque o ano e as unidades.
   Este arquivo NÃO é carregado pelo index.html: é só referência.
   Os desenhos daqui (costas, rosa, mapaBR, quadra) devem ir para conteudo/desenhos.js
   quando o primeiro arquivo de Geografia for publicado (como D.costas, D.rosa, D.mapaBR, D.quadra).
   REGRA: tudo que o aluno toca é <button data-v> HTML (o jogador usa el.click(), que não existe em SVG).
   ===================================================================== */
window.TRILHA_CONTEUDO.push(api => {
  const { U, MOD, rnd, pick, shuffle, D } = api;   // mesmo começo de conteudo/ano5.js:4-5
  const DISC = 'geo';
  const O = (v, h, a) => ({ v, h, a });             // opção de botão (igual a ano5.js:7)
  const INK = '#163040';
  const tres = (certa, todas) => shuffle([certa, ...shuffle(todas.filter(x=>x!==certa)).slice(0,2)]);

  /* ---------- Desenhos (mover para desenhos.js) ---------- */
  // Criança DE COSTAS: a direita dela é a direita de quem olha a tela. Braço direito levantado quando marca=true.
  const costas = (marca=false) => `<svg class="dsn" viewBox="0 0 120 170" style="width:calc(110px*var(--z))" aria-hidden="true"><g stroke="${INK}" stroke-width="4" stroke-linejoin="round" stroke-linecap="round">
    <rect x="35" y="62" width="50" height="62" rx="14" fill="#29b6f6"/>
    <path d="M38 124v34M82 124v34" stroke-width="10"/>
    <path d="M36 72l-20 40" stroke-width="9"/>
    ${marca ? '<path d="M84 72l20-46" stroke-width="9"/><circle cx="105" cy="22" r="9" fill="#ffca28"/>' : '<path d="M84 72l20 40" stroke-width="9"/>'}
    <circle cx="60" cy="36" r="26" fill="#6d4c41"/><path d="M38 44q22 14 44 0" fill="none"/></g></svg>`;

  // Rosa dos ventos com 8 botões HTML por cima (só = 'cardeais' mostra 4).
  const PONTOS = { N:'Norte', S:'Sul', L:'Leste', O:'Oeste', NE:'Nordeste', NO:'Noroeste', SE:'Sudeste', SO:'Sudoeste' };
  const POS = { N:[50,6], S:[50,94], L:[94,50], O:[6,50], NE:[82,18], NO:[18,18], SE:[82,82], SO:[18,82] };
  const rosa = (quais, rotulo=true) => {
    const estrela = `<svg viewBox="0 0 200 200" style="position:absolute;inset:14%" aria-hidden="true"><g stroke="${INK}" stroke-width="3" stroke-linejoin="round">
      <path d="M100 8l16 76 76 16-76 16-16 76-16-76-76-16 76-16z" fill="#fff"/><path d="M100 8l16 76h-32zM100 192l-16-76h32z" fill="#e53935"/>
      <path d="M100 40l10 50 50 10-50 10-10 50-10-50-50-10 50-10z" fill="#ffca28" transform="rotate(45 100 100)"/><circle cx="100" cy="100" r="10" fill="${INK}"/></g></svg>`;
    const bts = quais.map(k => `<button class="gopt" data-v="${k}" aria-label="${PONTOS[k]}" style="position:absolute;left:${POS[k][0]}%;top:${POS[k][1]}%;transform:translate(-50%,-50%);min-width:0;min-height:0;padding:4px 8px;font-size:clamp(16px,1.8vw,26px)">${rotulo?k:'?'}</button>`).join('');
    return `<div style="position:relative;width:min(78vw,calc(300px*var(--z)));aspect-ratio:1">${estrela}${bts}</div>`;
  };

  // Quadra 3x3: a casa no meio e 8 lugares em volta; norte para cima.
  const LUGARES = ['Escola','Praça','Mercado','Hospital','Padaria','Igreja','Farmácia','Parque'];
  const DIR3 = { NO:[0,0], N:[1,0], NE:[2,0], O:[0,1], L:[2,1], SO:[0,2], S:[1,2], SE:[2,2] };
  const quadra = (mapa, tocavel) => {   // mapa: {N:'Escola', ...}
    const cel = (c,r) => { if (c===1 && r===1) return `<div style="display:grid;place-items:center;background:#ffe0b2;border:3px solid ${INK};border-radius:10px;font-weight:900">CASA</div>`;
      const k = Object.keys(DIR3).find(d=>DIR3[d][0]===c && DIR3[d][1]===r), nome = mapa[k];
      return tocavel ? `<button class="gopt" data-v="${nome}" style="min-width:0;min-height:0;padding:4px;font-size:clamp(14px,1.5vw,22px)">${nome}</button>` : `<div style="display:grid;place-items:center;border:2px dashed #90a4ae;border-radius:10px;font-weight:800">${nome}</div>`; };
    let g = ''; for (let r=0;r<3;r++) for (let c=0;c<3;c++) g += cel(c,r);
    return `<div style="display:flex;align-items:center;gap:10px"><div style="display:grid;grid-template-columns:repeat(3,clamp(84px,10vw,150px));grid-auto-rows:clamp(56px,7vw,96px);gap:6px">${g}</div><div style="font-weight:900;font-size:22px;text-align:center">N<br>▲</div></div>`;
  };

  // Brasil em quadradinhos (cartograma): 1 quadrado por estado, na posição aproximada. Não é mapa em escala.
  const UF = {
    RR:[2,0,'N','Roraima','Boa Vista'], AP:[4,0,'N','Amapá','Macapá'],
    AM:[1,1,'N','Amazonas','Manaus'], PA:[3,1,'N','Pará','Belém'], MA:[5,1,'NE','Maranhão','São Luís'], CE:[6,1,'NE','Ceará','Fortaleza'], RN:[7,1,'NE','Rio Grande do Norte','Natal'],
    AC:[0,2,'N','Acre','Rio Branco'], RO:[1,2,'N','Rondônia','Porto Velho'], TO:[4,2,'N','Tocantins','Palmas'], PI:[5,2,'NE','Piauí','Teresina'], PE:[6,2,'NE','Pernambuco','Recife'], PB:[7,2,'NE','Paraíba','João Pessoa'],
    MT:[2,3,'CO','Mato Grosso','Cuiabá'], GO:[3,3,'CO','Goiás','Goiânia'], DF:[4,3,'CO','Distrito Federal','Brasília'], BA:[5,3,'NE','Bahia','Salvador'], SE:[6,3,'NE','Sergipe','Aracaju'], AL:[7,3,'NE','Alagoas','Maceió'],
    MS:[2,4,'CO','Mato Grosso do Sul','Campo Grande'], MG:[4,4,'SE','Minas Gerais','Belo Horizonte'], ES:[5,4,'SE','Espírito Santo','Vitória'],
    SP:[3,5,'SE','São Paulo','São Paulo'], RJ:[4,5,'SE','Rio de Janeiro','Rio de Janeiro'],
    PR:[3,6,'S','Paraná','Curitiba'], SC:[3,7,'S','Santa Catarina','Florianópolis'], RS:[3,8,'S','Rio Grande do Sul','Porto Alegre']
  };
  const REG = { N:['Norte','#66bb6a'], NE:['Nordeste','#ffa726'], CO:['Centro-Oeste','#ffee58'], SE:['Sudeste','#42a5f5'], S:['Sul','#ab47bc'] };
  // cor: true pinta por região; marca: sigla destacada; tocavel: cada estado vira botão
  const mapaBR = ({ cor=false, marca='', tocavel=false } = {}) => {
    const t = Object.entries(UF).map(([s,[c,r,g]]) => {
      const bg = s===marca ? '#e53935' : cor ? REG[g][1] : '#cfd8dc', fg = s===marca ? '#fff' : INK;
      const st = `grid-column:${c+1};grid-row:${r+1};background:${bg};color:${fg};border:2px solid ${INK};border-radius:6px;font-weight:900;font-size:clamp(11px,1.2vw,18px);min-width:0;min-height:0;padding:0`;
      return tocavel ? `<button class="gopt" data-v="${s}" aria-label="${UF[s][3]}" style="${st}">${s}</button>` : `<div style="${st};display:grid;place-items:center">${s}</div>`; }).join('');
    const leg = cor ? `<div style="display:flex;flex-wrap:wrap;gap:4px 10px;justify-content:center;font-weight:800;font-size:clamp(12px,1.2vw,18px)">${Object.values(REG).map(([n,c])=>`<span><b style="display:inline-block;width:14px;height:14px;background:${c};border:2px solid ${INK};vertical-align:middle"></b> ${n}</span>`).join('')}</div>` : '';
    return `<div style="display:flex;flex-direction:column;align-items:center;gap:6px"><div style="display:grid;grid-template-columns:repeat(8,clamp(30px,3.6vw,56px));grid-template-rows:repeat(9,clamp(26px,3.2vw,50px));gap:3px">${t}</div>${leg}</div>`;
  };

  /* ---------- 1) 1º ano · Direita e esquerda (corpo como referência, EF01GE09) ---------- */
  const lado = U({ ano:1, id:'lad1g', title:'Direita e esquerda', bncc:'EF01GE09', color:'#2e7d32',
    intro:[
      { p:'A menina está de costas. A mão levantada é a DIREITA dela.', s:'A menina está de costas para você. A mão que ela levantou é a mão direita dela.', html:costas(true) },
      { p:'A bola está à DIREITA dela. A caixa está à ESQUERDA.', s:'A bola está do lado da mão direita: à direita. A caixa está do outro lado: à esquerda.', html:`<div class="objrow">${D.objeto('caixa',80)}${costas(true)}${D.objeto('bola',80)}</div>` }
    ],
    gen(l){
      const objs = shuffle(Object.keys(D.OBJNOME)).slice(0, l>=3 ? 4 : 2);
      const nomes = { dir:'à DIREITA', esq:'à ESQUERDA', cima:'EM CIMA', baixo:'EMBAIXO' };
      const pos = l>=3 ? ['esq','dir','cima','baixo'] : ['esq','dir'];
      const onde = {}; pos.forEach((p,i)=> onde[p]=objs[i]);
      const q = pick(pos), ans = onde[q];
      const bt = p => onde[p] ? `<button class="gopt" data-v="${onde[p]}" aria-label="${D.OBJNOME[onde[p]]}">${D.objeto(onde[p],64)}</button>` : '<span></span>';
      const pic = `<div style="display:grid;grid-template-columns:auto auto auto;align-items:center;justify-items:center;gap:6px">
        <span></span>${bt('cima')}<span></span>${bt('esq')}${costas(l===1)}${bt('dir')}<span></span>${bt('baixo')}<span></span></div>`;
      return { t:'opc', pic, p:`A menina está de costas. O que está ${nomes[q]} dela?`, s:`A menina está de costas para você. Toque no que está ${nomes[q].toLowerCase()} dela.`,
        ans, ok:`${D.OBJNOME[ans]}: ${nomes[q].toLowerCase()}.`, dica: q==='dir'?'Direita é o lado da mão que ela levantou.':q==='esq'?'Esquerda é o lado da outra mão.':q==='cima'?'Em cima é acima da cabeça.':'Embaixo é perto dos pés.',
        ajuda: l===1 ? 'Ela levantou a mão DIREITA.' : '' };
    } });

  /* ---------- 2) 4º ano · Pontos cardeais e colaterais (EF04GE09) ---------- */
  const rosaU = U({ ano:4, id:'ros4g', title:'Rosa dos ventos', bncc:'EF04GE09', color:'#2e7d32',
    intro:[
      { p:'N = Norte, S = Sul, L = Leste, O = Oeste', s:'A rosa dos ventos mostra as direções. N é norte, S é sul, L é leste e O é oeste.', html:rosa(['N','S','L','O']) },
      { p:'Entre eles: NE, NO, SE, SO (colaterais)', s:'Entre os pontos cardeais ficam os colaterais: nordeste, noroeste, sudeste e sudoeste.', html:rosa(Object.keys(PONTOS)) }
    ],
    gen(l){
      if (l<=2){ const lista = l===1 ? ['N','S','L','O'] : Object.keys(PONTOS), k = pick(l===1 ? lista : ['NE','NO','SE','SO']);
        return { t:'opc', pic:rosa(lista), p:`Toque no ${PONTOS[k].toUpperCase()}`, s:`Toque no ${PONTOS[k]} da rosa dos ventos.`, ans:k, ok:`${k} = ${PONTOS[k]}.`,
          dica: k.length===2 ? 'Junte as letras: N ou S primeiro, depois L ou O.' : 'Norte fica em cima, sul embaixo, leste à direita, oeste à esquerda.', ajuda: l===1 ? 'L = Leste · O = Oeste' : '' }; }
      const nomes = shuffle(LUGARES), mapa = {}; Object.keys(DIR3).forEach((d,i)=> mapa[d]=nomes[i]);
      const d = pick(l===3 ? ['N','S','L','O'] : Object.keys(DIR3));
      if (l===3) return { t:'opc', pic:quadra(mapa, true), p:`O que fica a ${PONTOS[d].toUpperCase()} da casa?`, s:`O norte está para cima. Toque no lugar que fica a ${PONTOS[d]} da casa.`, ans:mapa[d], ok:`${mapa[d]} fica a ${PONTOS[d].toLowerCase()} da casa.`, dica:'Norte em cima, sul embaixo, leste à direita, oeste à esquerda.' };
      return { t:'opc', pic:quadra(mapa, false), p:`A ${mapa[d]} fica em que direção da casa?`, s:`O norte está para cima. Em que direção da casa fica a ${mapa[d]}?`,
        opts:tres(d, Object.keys(DIR3)).map(k=>O(k, PONTOS[k], PONTOS[k])), ans:d, cls:'txt', ok:`${PONTOS[d]}.`, dica:'Nos cantos, junte as duas direções: norte + leste = nordeste.' };
    } });

  /* ---------- 3) 5º ano · Regiões e estados do Brasil (EF05GE09 / EF04GE05) ---------- */
  const SIG = Object.keys(UF);
  const regU = U({ ano:5, id:'reg5g', title:'Regiões do Brasil', bncc:'EF04GE05, EF05GE09', color:'#2e7d32',
    intro:[
      { p:'O Brasil tem 26 estados e o Distrito Federal, em 5 regiões.', s:'O Brasil tem vinte e seis estados e o Distrito Federal. Eles formam cinco regiões, cada uma com uma cor.', html:mapaBR({ cor:true }) },
      { p:'Cada quadradinho é um estado. SP = São Paulo.', s:'Neste mapa de quadradinhos, cada quadrado é um estado, com a sigla. SP é São Paulo, na região Sudeste.', html:mapaBR({ cor:true, marca:'SP' }) }
    ],
    gen(l){
      const s = pick(SIG), [,, g, nome, cap] = UF[s];
      if (l<=2) return { t:'opc', pic:mapaBR({ cor:l===1, marca:s }), p:`${nome} (${s}, em vermelho) é de que região?`, s:`O estado em vermelho é ${nome}. De que região ele é?`,
        opts:tres(g, Object.keys(REG)).map(k=>O(k, REG[k][0], REG[k][0])), ans:g, cls:'txt', ok:`${nome} fica na região ${REG[g][0]}.`, dica:'Olhe onde ele fica: em cima é Norte, à direita em cima é Nordeste, embaixo é Sul.', ajuda: l===1 ? 'Compare a cor dos vizinhos com a legenda.' : '' };
      if (l===3) return { t:'opc', pic:mapaBR({ cor:true, tocavel:true }), p:`Toque no estado: ${nome.toUpperCase()} (${s})`, s:`Toque no quadradinho do estado ${nome}. A sigla é ${s.split('').join(' ')}.`, ans:s, ok:`${s} = ${nome}.`, dica:`Procure a sigla ${s}.` };
      if (rnd(0,2)===0){ const r = pick(Object.keys(REG)), n = SIG.filter(x=>UF[x][2]===r).length;
        return { t:'conta', pic:mapaBR({ cor:true }), p:`Quantos quadradinhos (estados e DF) tem a região ${REG[r][0]}?`, s:`Conte: quantos estados tem a região ${REG[r][0]}? O Distrito Federal conta junto.`, eq:'{?} estados', ans:n, ok:`A região ${REG[r][0]} tem ${n}.`, dica:`Conte os quadrados da cor da região ${REG[r][0]}.` }; }
      const caps = SIG.filter(x=>UF[x][2]===g).map(x=>UF[x][4]);
      return { t:'opc', p:`Qual é a capital de ${nome} (${s})?`, s:`Qual é a capital do estado de ${nome}?`, opts:tres(cap, caps.length>=3?caps:SIG.map(x=>UF[x][4])).map(c=>O(c,c)), ans:cap, cls:'txt', ok:`A capital de ${nome} é ${cap}.`, dica:`${nome} fica na região ${REG[g][0]}.` };
    } });

  /* ---------- 4) 6º ano · Escala do mapa (EF06GE08) · resposta numérica ---------- */
  const escU = U({ ano:6, id:'esc6g', title:'Escala do mapa', bncc:'EF06GE08', color:'#2e7d32',
    intro:[
      { p:'Escala: 1 cm no mapa = 10 km de verdade', s:'A escala diz quanto vale cada centímetro do mapa. Aqui, um centímetro vale dez quilômetros.', html:D.regua(1, 8) },
      { p:'3 cm no mapa = 3 × 10 = 30 km', s:'Se a estrada mede três centímetros no mapa, de verdade ela tem três vezes dez: trinta quilômetros.', html:D.regua(3, 8) }
    ],
    gen(l){
      const cm = rnd(2, l>=3?9:6), k = l===1 ? 10 : pick([20,25,50,100]);
      if (l<=2) return { t:'conta', pic:D.regua(cm, 10), p:`Escala: 1 cm = ${k} km. A estrada mede ${cm} cm no mapa. Quantos km de verdade?`, s:`Cada centímetro vale ${k} quilômetros. A estrada mede ${cm} centímetros. Quantos quilômetros ela tem de verdade?`,
        eq:`${cm} × ${k} = {?} km`, ans:cm*k, ok:`${cm} × ${k} = ${cm*k} km.`, dica:`Multiplique os centímetros pela escala: ${cm} × ${k}.`, ajuda: l===1 ? `${cm} vezes ${k}` : '' };
      if (l===3){ const kmPorCm = pick([1,2,5,10]), esc = (kmPorCm*100000).toLocaleString('pt-BR');
        return { t:'conta', p:`Escala 1 : ${esc}. Quantos km valem ${cm} cm?`, s:`Na escala um para ${esc}, um centímetro vale ${kmPorCm} quilômetro${kmPorCm>1?'s':''}, porque cem mil centímetros são um quilômetro. Quantos quilômetros valem ${cm} centímetros?`,
          eq:`${cm} × ${kmPorCm} = {?} km`, ans:cm*kmPorCm, ok:`${cm*kmPorCm} km.`, dica:'100 000 cm = 1 km. Corte cinco zeros da escala para achar os km de 1 cm.' }; }
      return { t:'conta', p:`Escala: 1 cm = ${k} km. Duas cidades estão a ${cm*k} km. Quantos cm no mapa?`, s:`Cada centímetro vale ${k} quilômetros. As cidades ficam a ${cm*k} quilômetros. Quantos centímetros isso dá no mapa?`,
        eq:`${cm*k} ÷ ${k} = {?} cm`, ans:cm, ok:`${cm*k} ÷ ${k} = ${cm} cm.`, dica:`Divida a distância real pela escala: ${cm*k} ÷ ${k}.` };
    } });

  MOD(1, 'Módulo 1 · MODELO (não publicar)', [lado], DISC);
  MOD(4, 'Módulo 1 · MODELO (não publicar)', [rosaU], DISC);
  MOD(5, 'Módulo 1 · MODELO (não publicar)', [regU], DISC);
  MOD(6, 'Módulo 1 · MODELO (não publicar)', [escU], DISC);
});

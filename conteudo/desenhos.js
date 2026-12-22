/* =====================================================================
   DESENHOS (SVG próprio) usados pelo conteúdo do 1º ao 5º ano.
   Cada função devolve um texto HTML/SVG. Nada aqui vem do GCompris.
   Registra api.D antes dos arquivos de cada ano.
   ===================================================================== */
window.TRILHA_CONTEUDO.push(api => {
  const D = {};
  const INK = '#163040';
  const svg = (vb, body, cls='', style='') => `<svg class="dsn ${cls}" viewBox="${vb}" style="${style}" aria-hidden="true">${body}</svg>`;
  const esc = t => String(t).replace(/&/g,'&amp;').replace(/</g,'&lt;');

  /* --- quantidades --------------------------------------------------- */
  // arranjo retangular de bolinhas (multiplicação): r linhas × c colunas
  D.arranjo = (r, c, cor='#ff7043') => {
    const g = 34, w = c*g+8, h = r*g+8;
    let b = '';
    for (let i=0;i<r;i++) for (let j=0;j<c;j++) b += `<circle cx="${4+g/2+j*g}" cy="${4+g/2+i*g}" r="12" fill="${cor}"/>`;
    return svg(`0 0 ${w} ${h}`, b, 'arranjo', `width:min(92%,calc(${Math.max(140,w*1.4)}px*var(--z)))`);
  };
  // k grupos (pratinhos) com n bolinhas cada
  D.grupos = (k, n, cor='#7c4dff') => {
    const pl = i => {
      const cols = Math.ceil(Math.sqrt(n)), g = 22, rows = Math.ceil(n/cols);
      let b = `<ellipse cx="60" cy="60" rx="56" ry="56" fill="#fff" stroke="#cfd8dc" stroke-width="5"/>`;
      for (let t=0;t<n;t++){ const rr = Math.floor(t/cols), cc = t%cols; b += `<circle cx="${60-(cols-1)*g/2+cc*g}" cy="${60-(rows-1)*g/2+rr*g}" r="8.5" fill="${cor}"/>`; }
      return svg('0 0 120 120', b, 'prato');
    };
    return `<div class="dgrupos">${Array.from({length:k},(_,i)=>pl(i)).join('')}</div>`;
  };
  // bolinhas soltas (até ~40), em fileiras de 10
  D.bolinhas = (n, cor='#1e88e5') => {
    const c = Math.min(10, n), r = Math.ceil(n/10), g = 30;
    let b = ''; for (let t=0;t<n;t++) b += `<circle cx="${18+(t%10)*g}" cy="${18+Math.floor(t/10)*g}" r="11" fill="${cor}"/>`;
    return svg(`0 0 ${c*g+6} ${r*g+6}`, b, 'bolas', `width:min(92%,calc(${c*g*1.5}px*var(--z)))`);
  };

  /* --- material dourado e quadro de ordens ---------------------------- */
  D.dourado = (n) => {
    const m = Math.floor(n/1000), c = Math.floor(n/100)%10, d = Math.floor(n/10)%10, u = n%10;
    const cubo = `<svg viewBox="0 0 60 60" class="dm-m"><path d="M8 18L26 6h28v36L36 54H8z" fill="#ffca28" stroke="#b28704" stroke-width="2"/><path d="M8 18h28v36M36 18L54 6" fill="none" stroke="#b28704" stroke-width="2"/></svg>`;
    const placa = `<span class="dm-c">${'<i></i>'.repeat(100)}</span>`;
    const barra = `<span class="dm-d">${'<i></i>'.repeat(10)}</span>`;
    return `<div class="dourado">${m?`<div class="dm-g">${cubo.repeat(m)}</div>`:''}${c?`<div class="dm-g">${placa.repeat(c)}</div>`:''}${d?`<div class="dm-g">${barra.repeat(d)}</div>`:''}${u?`<div class="dm-g dm-us">${'<span class="dm-u"></span>'.repeat(u)}</div>`:''}</div>`;
  };
  const ORD = ['U','D','C','UM','DM','CM'];
  const ORDN = { U:'unidades', D:'dezenas', C:'centenas', UM:'unidades de milhar', DM:'dezenas de milhar', CM:'centenas de milhar' };
  D.ordens = (n, k, oculto=-1) => {     // quadro de ordens com k colunas; oculto = índice da ordem com "?"
    const ds = String(n).padStart(k,'0').split('');
    const heads = ORD.slice(0,k).reverse();
    return `<table class="ordens"><tr>${heads.map(h=>`<th>${h}</th>`).join('')}</tr><tr>${ds.map((x,i)=>`<td>${k-1-i===oculto?'?':x}</td>`).join('')}</tr></table>`;
  };
  D.ORDN = ORDN;

  /* --- frações -------------------------------------------------------- */
  D.pizza = (n, d, cor='#ff7043', tam=170) => {
    let b = '';
    if (d===1) b = `<circle cx="60" cy="60" r="54" fill="${n?cor:'#fff'}" stroke="${INK}" stroke-width="3"/>`;
    else for (let i=0;i<d;i++){
      const a0 = -Math.PI/2 + i*2*Math.PI/d, a1 = a0 + 2*Math.PI/d;
      const x0 = 60+54*Math.cos(a0), y0 = 60+54*Math.sin(a0), x1 = 60+54*Math.cos(a1), y1 = 60+54*Math.sin(a1);
      b += `<path d="M60 60L${x0.toFixed(2)} ${y0.toFixed(2)}A54 54 0 ${d===1?1:0} 1 ${x1.toFixed(2)} ${y1.toFixed(2)}Z" fill="${i<n?cor:'#fff'}" stroke="${INK}" stroke-width="3" stroke-linejoin="round"/>`;
    }
    return svg('0 0 120 120', b, 'pizza', `width:calc(${tam}px*var(--z));max-width:40vw`);
  };
  D.barraFr = (n, d, cor='#42a5f5', w=420) => {
    let b = ''; const pw = 400/d;
    for (let i=0;i<d;i++) b += `<rect x="${10+i*pw}" y="8" width="${pw}" height="54" fill="${i<n?cor:'#fff'}" stroke="${INK}" stroke-width="3"/>`;
    return svg('0 0 420 70', b, 'barrafr', `width:min(92%,calc(${w}px*var(--z)))`);
  };
  D.fr = (n, d) => `<span class="fr"><b>${n}</b><i></i><b>${d}</b></span>`;

  /* --- relógio, calendário, termômetro -------------------------------- */
  D.relogio = (h, m=0, tam=200) => {
    let b = `<circle cx="100" cy="100" r="92" fill="#fff" stroke="${INK}" stroke-width="7"/>`;
    for (let i=1;i<=12;i++){ const a = i*Math.PI/6 - Math.PI/2; b += `<text x="${100+72*Math.cos(a)}" y="${100+72*Math.sin(a)+9}" text-anchor="middle" font-size="24" font-weight="800" fill="${INK}">${i}</text>`; }
    for (let i=0;i<60;i++){ const a = i*Math.PI/30, r0 = i%5?86:82; b += `<line x1="${100+r0*Math.cos(a)}" y1="${100+r0*Math.sin(a)}" x2="${100+89*Math.cos(a)}" y2="${100+89*Math.sin(a)}" stroke="${INK}" stroke-width="${i%5?1.5:3}"/>`; }
    const ah = ((h%12)+m/60)*Math.PI/6 - Math.PI/2, am = m*Math.PI/30 - Math.PI/2;
    b += `<line x1="100" y1="100" x2="${100+46*Math.cos(ah)}" y2="${100+46*Math.sin(ah)}" stroke="#e53935" stroke-width="10" stroke-linecap="round"/>`;
    b += `<line x1="100" y1="100" x2="${100+70*Math.cos(am)}" y2="${100+70*Math.sin(am)}" stroke="#1e88e5" stroke-width="6" stroke-linecap="round"/><circle cx="100" cy="100" r="7" fill="${INK}"/>`;
    return svg('0 0 200 200', b, 'relogio', `width:calc(${tam}px*var(--z));max-width:46vw`);
  };
  D.digital = (h, m) => `<span class="digital">${String(h).padStart(2,'0')}:${String(m).padStart(2,'0')}</span>`;
  const MESES = ['janeiro','fevereiro','março','abril','maio','junho','julho','agosto','setembro','outubro','novembro','dezembro'];
  const SEM = ['domingo','segunda-feira','terça-feira','quarta-feira','quinta-feira','sexta-feira','sábado'];
  D.MESES = MESES; D.SEM = SEM;
  D.calendario = (mes, ano, marca=[], tocar=false) => {
    const ini = new Date(ano, mes, 1).getDay(), dias = new Date(ano, mes+1, 0).getDate();
    let cel = ['D','S','T','Q','Q','S','S'].map(x=>`<b>${x}</b>`).join('') + '<span></span>'.repeat(ini);
    for (let d=1; d<=dias; d++) cel += tocar ? `<button data-v="${d}" class="${marca.includes(d)?'mk':''}">${d}</button>` : `<span class="${marca.includes(d)?'mk':''}">${d}</span>`;
    return `<div class="calend"><div class="cal-t">${MESES[mes]} de ${ano}</div><div class="cal-g">${cel}</div></div>`;
  };
  D.termometro = (t) => {
    const y = 170 - (t+10)*3;   // -10 a 40 °C
    let b = `<rect x="38" y="10" width="24" height="170" rx="12" fill="#fff" stroke="${INK}" stroke-width="4"/><circle cx="50" cy="190" r="20" fill="#e53935" stroke="${INK}" stroke-width="4"/>`;
    b += `<rect x="44" y="${y}" width="12" height="${185-y}" fill="#e53935"/>`;
    for (let v=-10; v<=40; v+=10){ const yy = 170-(v+10)*3; b += `<line x1="62" y1="${yy}" x2="74" y2="${yy}" stroke="${INK}" stroke-width="3"/><text x="78" y="${yy+6}" font-size="16" font-weight="800" fill="${INK}">${v}</text>`; }
    return svg('0 0 110 215', b, 'termo', 'width:calc(120px*var(--z))');
  };

  /* --- dinheiro (real) ------------------------------------------------- */
  const NOTA = { 2:'#4f8fc0', 5:'#9c6fb6', 10:'#d9534f', 20:'#e0a526', 50:'#c77b3b', 100:'#3d7fc4', 200:'#8d8d8d' };
  D.dinheiro = (vals, tocar=false) => `<div class="grana">${vals.map((v,i)=>{
    const at = tocar ? `data-v="${i}"` : '';
    const tag = tocar ? 'button' : 'span';
    if (v>=2) return `<${tag} class="nota" ${at} style="--nc:${NOTA[v]}"><b>${v}</b><small>REAIS</small></${tag}>`;
    const cents = Math.round(v*100);
    return `<${tag} class="moeda ${cents===100?'m1':cents>=25?'m50':'m10'}" ${at}><b>${cents===100?'1':cents}</b><small>${cents===100?'REAL':'CENTAVOS'}</small></${tag}>`;
  }).join('')}</div>`;
  D.reais = (v) => 'R$ ' + v.toFixed(2).replace('.', ',');
  D.reaisFala = (v) => { const r = Math.floor(v+1e-9), c = Math.round((v-r)*100); return (r?`${r} ${r===1?'real':'reais'}`:'') + (r&&c?' e ':'') + (c?`${c} centavos`:'') || 'zero reais'; };

  /* --- medidas --------------------------------------------------------- */
  D.regua = (cm, max=15, cor='#ff7043') => {
    const s = 26, w = max*s+40;
    let b = `<rect x="20" y="70" width="${max*s}" height="50" fill="#fff3c4" stroke="${INK}" stroke-width="3" rx="4"/>`;
    for (let i=0;i<=max;i++){ const x = 20+i*s; b += `<line x1="${x}" y1="70" x2="${x}" y2="${i%5?92:100}" stroke="${INK}" stroke-width="2.5"/><text x="${x}" y="116" text-anchor="middle" font-size="14" font-weight="800" fill="${INK}">${i}</text>`;
      if (i<max) b += `<line x1="${x+s/2}" y1="70" x2="${x+s/2}" y2="81" stroke="${INK}" stroke-width="1.5"/>`; }
    b += `<rect x="20" y="22" width="${cm*s}" height="34" rx="10" fill="${cor}" stroke="${INK}" stroke-width="3"/><path d="M${20+cm*s} 22l18 17-18 17" fill="#ffe0b2" stroke="${INK}" stroke-width="3" stroke-linejoin="round"/>`;
    return svg(`0 0 ${w+20} 130`, b, 'regua', `width:min(96%,calc(${(w+20)*1.6}px*var(--z)))`);
  };
  D.balanca = (esq, dir, pende=0) => {    // pende: -1 esquerda desce, 1 direita desce, 0 equilíbrio
    const dy = pende*14;
    const b = `<path d="M110 160h60l-30-120z" fill="#90a4ae" stroke="${INK}" stroke-width="4" stroke-linejoin="round"/>
      <line x1="30" y1="${44+dy}" x2="250" y2="${44-dy}" stroke="${INK}" stroke-width="7" stroke-linecap="round"/>
      <path d="M0 ${84+dy}h100l-12 22H12z" fill="#ffcc80" stroke="${INK}" stroke-width="4"/><path d="M180 ${84-dy}h100l-12 22H192z" fill="#ffcc80" stroke="${INK}" stroke-width="4"/>
      <line x1="30" y1="${44+dy}" x2="12" y2="${84+dy}" stroke="${INK}" stroke-width="2"/><line x1="30" y1="${44+dy}" x2="88" y2="${84+dy}" stroke="${INK}" stroke-width="2"/>
      <line x1="250" y1="${44-dy}" x2="192" y2="${84-dy}" stroke="${INK}" stroke-width="2"/><line x1="250" y1="${44-dy}" x2="268" y2="${84-dy}" stroke="${INK}" stroke-width="2"/>
      <text x="50" y="${76+dy}" text-anchor="middle" font-size="26" font-weight="900" fill="${INK}">${esc(esq)}</text><text x="230" y="${76-dy}" text-anchor="middle" font-size="26" font-weight="900" fill="${INK}">${esc(dir)}</text>`;
    return svg('-10 0 300 170', b, 'balanca', 'width:min(92%,calc(460px*var(--z)))');
  };

  /* --- formas ---------------------------------------------------------- */
  const PL = {
    circulo:'<circle cx="60" cy="60" r="48"/>', quadrado:'<rect x="14" y="14" width="92" height="92" rx="4"/>',
    retangulo:'<rect x="4" y="30" width="112" height="60" rx="4"/>', triangulo:'<path d="M60 10l52 92H8z"/>',
    pentagono:'<path d="M60 8l51 37-19 60H28L9 45z"/>', hexagono:'<path d="M32 12h56l28 48-28 48H32L4 60z"/>',
    losango:'<path d="M60 6l40 54-40 54-40-54z"/>', trapezio:'<path d="M32 26h56l26 66H6z"/>', oval:'<ellipse cx="60" cy="60" rx="54" ry="34"/>'
  };
  D.PLNOME = { circulo:'círculo', quadrado:'quadrado', retangulo:'retângulo', triangulo:'triângulo', pentagono:'pentágono', hexagono:'hexágono', losango:'losango', trapezio:'trapézio', oval:'oval' };
  D.LADOS = { triangulo:3, quadrado:4, retangulo:4, losango:4, trapezio:4, pentagono:5, hexagono:6, circulo:0 };
  D.plana = (nome, cor='#42a5f5', tam=120) => svg('0 0 120 120', `<g fill="${cor}" stroke="${INK}" stroke-width="4" stroke-linejoin="round">${PL[nome]}</g>`, 'plana', `width:calc(${tam}px*var(--z))`);
  const SO = {
    cubo:`<path d="M20 40l40-20 40 20v50l-40 20-40-20z" fill="#ffb74d"/><path d="M20 40l40 20 40-20M60 60v50" fill="none"/><path d="M20 40l40-20 40 20-40 20z" fill="#ffe0b2"/>`,
    paralelepipedo:`<path d="M10 50l30-16h70v52l-30 16H10z" fill="#81c784"/><path d="M10 50h70l30-16M80 50v52" fill="none"/><path d="M10 50l30-16h70l-30 16z" fill="#c8e6c9"/>`,
    esfera:`<circle cx="60" cy="62" r="46" fill="#4fc3f7"/><ellipse cx="60" cy="62" rx="46" ry="14" fill="none" stroke-dasharray="6 6"/><circle cx="44" cy="44" r="10" fill="#fff" opacity=".5" stroke="none"/>`,
    cilindro:`<path d="M24 28v64a36 12 0 0 0 72 0V28" fill="#e57373"/><ellipse cx="60" cy="28" rx="36" ry="12" fill="#ffcdd2"/>`,
    cone:`<path d="M60 10L24 94a36 12 0 0 0 72 0z" fill="#ba68c8"/><path d="M24 94a36 12 0 0 1 72 0" fill="none" stroke-dasharray="6 6"/>`,
    piramide:`<path d="M60 10L14 88l46 20 46-20z" fill="#ffd54f"/><path d="M60 10v98" fill="none"/><path d="M60 10L14 88l46 20z" fill="#ffecb3"/>`
  };
  D.SONOME = { cubo:'cubo', paralelepipedo:'bloco retangular', esfera:'esfera', cilindro:'cilindro', cone:'cone', piramide:'pirâmide' };
  D.solido = (nome, tam=130) => svg('0 0 120 120', `<g stroke="${INK}" stroke-width="3.5" stroke-linejoin="round">${SO[nome]}</g>`, 'solido', `width:calc(${tam}px*var(--z))`);
  // objetos do dia a dia que lembram sólidos
  const OBJ = {
    bola:`<circle cx="60" cy="60" r="46" fill="#ef5350" stroke="${INK}" stroke-width="4"/><path d="M18 46c28 12 56 12 84 0M18 74c28-12 56-12 84 0" stroke="#fff" stroke-width="6" fill="none"/>`,
    lata:`<path d="M30 24v72a30 10 0 0 0 60 0V24" fill="#26a69a" stroke="${INK}" stroke-width="4"/><ellipse cx="60" cy="24" rx="30" ry="10" fill="#b2dfdb" stroke="${INK}" stroke-width="4"/><rect x="30" y="48" width="60" height="26" fill="#fff" opacity=".8"/>`,
    caixa:`<path d="M14 44l26-16h66v56l-26 16H14z" fill="#d7a86e" stroke="${INK}" stroke-width="4" stroke-linejoin="round"/><path d="M14 44h66l26-16M80 44v56" fill="none" stroke="${INK}" stroke-width="4"/><path d="M40 44l26-16" stroke="#8d6e63" stroke-width="6"/>`,
    dado:`<path d="M22 40l38-18 38 18v46l-38 20-38-20z" fill="#fff" stroke="${INK}" stroke-width="4" stroke-linejoin="round"/><path d="M22 40l38 18 38-18M60 58v48" fill="none" stroke="${INK}" stroke-width="4"/><circle cx="60" cy="38" r="5"/><circle cx="40" cy="62" r="5"/><circle cx="48" cy="84" r="5"/><circle cx="72" cy="70" r="5"/><circle cx="86" cy="62" r="5"/><circle cx="80" cy="82" r="5"/>`,
    casquinha:`<path d="M60 112L36 50h48z" fill="#e0a060" stroke="${INK}" stroke-width="4" stroke-linejoin="round"/><circle cx="60" cy="42" r="26" fill="#f48fb1" stroke="${INK}" stroke-width="4"/>`,
    chapeu:`<path d="M60 8L26 100h68z" fill="#7e57c2" stroke="${INK}" stroke-width="4" stroke-linejoin="round"/><circle cx="60" cy="10" r="8" fill="#ffd54f" stroke="${INK}" stroke-width="3"/><path d="M40 62h40M33 82h54" stroke="#ffd54f" stroke-width="6"/>`
  };
  D.OBJNOME = { bola:'bola', lata:'lata', caixa:'caixa', dado:'dado', casquinha:'casquinha de sorvete', chapeu:'chapéu de festa' };
  D.OBJSOL = { bola:'esfera', lata:'cilindro', caixa:'paralelepipedo', dado:'cubo', casquinha:'cone', chapeu:'cone' };
  D.objeto = (nome, tam=130) => svg('0 0 120 120', OBJ[nome], 'objeto', `width:calc(${tam}px*var(--z))`);

  /* --- malha quadriculada (área, perímetro, simetria, localização) ----- */
  // células: lista de [c, r] pintadas
  D.malha = (cols, rows, cel=[], opts={}) => {
    const s = opts.s || 34, W = cols*s, H = rows*s, ox = opts.rotulos ? 34 : 4, oy = 4;
    let b = '';
    for (const [c,r,cor] of cel) b += `<rect x="${ox+c*s}" y="${oy+r*s}" width="${s}" height="${s}" fill="${cor||opts.cor||'#81d4fa'}"/>`;
    for (let i=0;i<=cols;i++) b += `<line x1="${ox+i*s}" y1="${oy}" x2="${ox+i*s}" y2="${oy+H}" stroke="#b0bec5" stroke-width="1.5"/>`;
    for (let j=0;j<=rows;j++) b += `<line x1="${ox}" y1="${oy+j*s}" x2="${ox+W}" y2="${oy+j*s}" stroke="#b0bec5" stroke-width="1.5"/>`;
    if (opts.eixo!=null) b += `<line x1="${ox+opts.eixo*s}" y1="0" x2="${ox+opts.eixo*s}" y2="${oy+H+4}" stroke="#e53935" stroke-width="4" stroke-dasharray="8 6"/>`;
    if (opts.rotulos){
      for (let i=0;i<cols;i++) b += `<text x="${ox+i*s+s/2}" y="${oy+H+24}" text-anchor="middle" font-size="18" font-weight="800" fill="${INK}">${'ABCDEFGHIJ'[i]}</text>`;
      for (let j=0;j<rows;j++) b += `<text x="16" y="${oy+j*s+s/2+6}" text-anchor="middle" font-size="18" font-weight="800" fill="${INK}">${rows-j}</text>`;
    }
    for (const it of (opts.itens||[])) b += `<g transform="translate(${ox+it.c*s},${oy+it.r*s}) scale(${s/120})">${it.svg}</g>`;
    return svg(`0 0 ${ox+W+4} ${oy+H+(opts.rotulos?30:4)}`, b, 'malha', `width:min(94%,calc(${(ox+W)*(opts.zoom||1.5)}px*var(--z)))`);
  };
  // plano cartesiano (1º quadrante) com pontos {x,y,svg|cor,rot}
  D.plano = (max, pts=[]) => {
    const s = 36, o = 34, W = max*s;
    let b = '';
    for (let i=0;i<=max;i++){ b += `<line x1="${o+i*s}" y1="6" x2="${o+i*s}" y2="${6+W}" stroke="#cfd8dc" stroke-width="1.5"/><line x1="${o}" y1="${6+i*s}" x2="${o+W}" y2="${6+i*s}" stroke="#cfd8dc" stroke-width="1.5"/>`;
      b += `<text x="${o+i*s}" y="${W+30}" text-anchor="middle" font-size="16" font-weight="800" fill="${INK}">${i}</text>`;
      if (i) b += `<text x="${o-14}" y="${6+W-i*s+6}" text-anchor="middle" font-size="16" font-weight="800" fill="${INK}">${i}</text>`; }
    b += `<line x1="${o}" y1="${6+W}" x2="${o+W+10}" y2="${6+W}" stroke="${INK}" stroke-width="3"/><line x1="${o}" y1="${6+W}" x2="${o}" y2="0" stroke="${INK}" stroke-width="3"/>`;
    for (const p of pts){ const x = o+p.x*s, y = 6+W-p.y*s;
      b += p.svg ? `<g transform="translate(${x-18},${y-18}) scale(.3)">${p.svg}</g>` : `<circle cx="${x}" cy="${y}" r="9" fill="${p.cor||'#e53935'}" stroke="${INK}" stroke-width="2"/>`;
      if (p.rot) b += `<text x="${x+12}" y="${y-10}" font-size="18" font-weight="900" fill="${INK}">${p.rot}</text>`; }
    return svg(`0 0 ${o+W+20} ${W+40}`, b, 'plano', `width:min(92%,calc(${(o+W)*1.25}px*var(--z)))`);
  };

  /* --- dados: gráfico de barras, pictograma, tabela --------------------- */
  D.barras = (dados, opts={}) => {   // dados: [[rótulo, valor, cor?]]
    const max = opts.max || Math.max(...dados.map(d=>d[1])), passo = opts.passo || (max>20?5:max>10?2:1);
    const topo = Math.ceil(max/passo)*passo, H = 220, bw = 60, gap = 26, W = dados.length*(bw+gap)+gap, o = 44;
    let b = '';
    for (let v=0; v<=topo; v+=passo){ const y = 10+H-v/topo*H; b += `<line x1="${o}" y1="${y}" x2="${o+W}" y2="${y}" stroke="#eceff1" stroke-width="2"/><text x="${o-8}" y="${y+6}" text-anchor="end" font-size="16" font-weight="800" fill="${INK}">${v}</text>`; }
    const cs = ['#42a5f5','#ef5350','#66bb6a','#ffa726','#ab47bc','#26c6da'];
    dados.forEach(([r,v,c],i) => { const h = v/topo*H, x = o+gap+i*(bw+gap);
      b += `<rect x="${x}" y="${10+H-h}" width="${bw}" height="${h}" rx="6" fill="${c||cs[i%cs.length]}"/><text x="${x+bw/2}" y="${H+36}" text-anchor="middle" font-size="17" font-weight="800" fill="${INK}">${esc(r)}</text>`; });
    b += `<line x1="${o}" y1="${10+H}" x2="${o+W}" y2="${10+H}" stroke="${INK}" stroke-width="3"/><line x1="${o}" y1="10" x2="${o}" y2="${10+H}" stroke="${INK}" stroke-width="3"/>`;
    return svg(`0 0 ${o+W+10} ${H+48}`, b, 'barras', `width:min(94%,calc(${(o+W)*1.5}px*var(--z)))`);
  };
  D.tabela = (cab, linhas) => `<table class="dtab"><tr>${cab.map(c=>`<th>${c}</th>`).join('')}</tr>${linhas.map(l=>`<tr>${l.map(c=>`<td>${c}</td>`).join('')}</tr>`).join('')}</table>`;
  D.picto = (dados, icone, vale=1) => `<div class="picto">${dados.map(([r,v])=>`<div><b>${r}</b><span>${icone.repeat(Math.round(v/vale))}</span></div>`).join('')}${vale>1?`<p>cada ${icone} vale ${vale}</p>`:''}</div>`;

  /* --- chance: saco com bolinhas ---------------------------------------- */
  D.saco = (bolas) => {   // bolas: lista de cores
    let b = `<path d="M30 40Q20 150 70 160h80q50-10 40-120z" fill="#d7ccc8" stroke="${INK}" stroke-width="4"/><path d="M40 40q70-30 140 0" fill="none" stroke="${INK}" stroke-width="4"/>`;
    bolas.forEach((c,i) => { const col = i%5, row = Math.floor(i/5); b += `<circle cx="${62+col*24}" cy="${140-row*24}" r="11" fill="${c}" stroke="${INK}" stroke-width="2"/>`; });
    return svg('0 0 220 170', b, 'saco', 'width:min(70%,calc(260px*var(--z)))');
  };

  /* --- personagens e cena de posição ----------------------------------- */
  D.gato = `<g stroke="${INK}" stroke-width="4" stroke-linejoin="round"><path d="M22 96c0-30 14-46 38-46s38 16 38 46z" fill="#ffb74d"/><circle cx="60" cy="44" r="26" fill="#ffb74d"/><path d="M38 30l-4-22 18 12M82 30l4-22-18 12" fill="#ffb74d"/><circle cx="51" cy="42" r="3" fill="${INK}"/><circle cx="69" cy="42" r="3" fill="${INK}"/><path d="M56 52q4 4 8 0" fill="none"/></g>`;
  D.bolaS = `<circle cx="60" cy="70" r="34" fill="#ef5350" stroke="${INK}" stroke-width="4"/><path d="M30 60c20 8 40 8 60 0" stroke="#fff" stroke-width="5" fill="none"/>`;
  D.cena = (obj, pos) => {   // pos: 'cima' | 'baixo' | 'frente' | 'atras' | 'dentro' | 'fora' — em relação a uma mesa/caixa
    const mesa = `<rect x="40" y="120" width="220" height="16" rx="4" fill="#8d6e63" stroke="${INK}" stroke-width="4"/><rect x="58" y="136" width="14" height="80" fill="#8d6e63" stroke="${INK}" stroke-width="4"/><rect x="228" y="136" width="14" height="80" fill="#8d6e63" stroke="${INK}" stroke-width="4"/>`;
    const o = s => `<g transform="translate(${s[0]},${s[1]}) scale(${s[2]||.75})">${obj}</g>`;
    if (pos==='cima')  return svg('0 0 300 230', mesa + o([105,30]), 'cena');
    if (pos==='baixo') return svg('0 0 300 230', mesa + o([105,140]), 'cena');
    const caixa = (fr) => `<rect x="90" y="90" width="120" height="110" rx="6" fill="#d7a86e" stroke="${INK}" stroke-width="4" ${fr?'':'opacity=".95"'}/>`;
    if (pos==='frente') return svg('0 0 300 230', `<line x1="0" y1="200" x2="300" y2="200" stroke="#b0bec5" stroke-width="4"/>` + caixa() + o([110,120,.75]), 'cena');
    if (pos==='atras')  return svg('0 0 300 230', `<line x1="0" y1="200" x2="300" y2="200" stroke="#b0bec5" stroke-width="4"/>` + o([110,26,.75]) + caixa(), 'cena');
    if (pos==='dentro') return svg('0 0 300 230', `<path d="M70 100h160l-14 110H84z" fill="#a5d6a7" stroke="${INK}" stroke-width="4"/>` + o([115,74,.6]) + `<path d="M70 130h160l-10 80H80z" fill="#a5d6a7" stroke="${INK}" stroke-width="4"/>`, 'cena');
    return svg('0 0 300 230', `<path d="M40 100h120l-12 110H52z" fill="#a5d6a7" stroke="${INK}" stroke-width="4"/>` + o([180,120,.75]), 'cena');
  };
  // menino/menina de frente com braço levantado (direita/esquerda)
  D.crianca = (lado) => svg('0 0 160 200', `<g stroke="${INK}" stroke-width="4" stroke-linejoin="round" stroke-linecap="round">
      <rect x="50" y="76" width="60" height="70" rx="20" fill="#42a5f5"/><circle cx="80" cy="46" r="28" fill="#ffcc80"/><path d="M52 40q28-30 56 0" fill="#6d4c41"/>
      <circle cx="70" cy="46" r="3" fill="${INK}"/><circle cx="90" cy="46" r="3" fill="${INK}"/><path d="M72 58q8 6 16 0" fill="none"/>
      <path d="M62 146v40M98 146v40" /><path d="${lado==='esq'?'M110 90l30-40':'M110 90l24 40'}"/><path d="${lado==='dir'?'M50 90l-30-40':'M50 90l-24 40'}"/></g>`, 'crianca', 'width:calc(170px*var(--z))');


  /* --- reta numerada genérica, conta armada, dado e moeda -------------- */
  // marcas de ini até ini+passo*n; seta na marca k (ou -1); rot: 'todos' | 'pontas' | 'alguns'
  D.retaN = (ini, passo, n, k=-1, rot='pontas', fmt=(v=>v)) => {
    const W = 640, dx = (W-60)/n;
    let b = `<line x1="20" y1="70" x2="${W-10}" y2="70" stroke="${INK}" stroke-width="4"/><path d="M${W-10} 62l14 8-14 8z" fill="${INK}"/>`;
    for (let i=0;i<=n;i++){ const x = 30+i*dx, v = ini+i*passo, mostra = rot==='todos' || i===0 || i===n || (rot==='alguns' && i%5===0);
      b += `<line x1="${x}" y1="56" x2="${x}" y2="84" stroke="${INK}" stroke-width="${i%5?3:4}"/>`;
      if (mostra && i!==k) b += `<text x="${x}" y="112" text-anchor="middle" font-size="20" font-weight="800" fill="${INK}">${fmt(v)}</text>`; }
    if (k>=0){ const x = 30+k*dx; b += `<path d="M${x} 50l-12-24h24z" fill="#e53935" stroke="${INK}" stroke-width="2"/><text x="${x}" y="114" text-anchor="middle" font-size="24" font-weight="900" fill="#e53935">?</text>`; }
    return svg(`0 0 ${W+20} 124`, b, 'retan', 'width:min(96%,calc(640px*var(--z)))');
  };
  // conta armada (vertical): números alinhados à direita
  D.armada = (nums, op) => {
    const L = Math.max(...nums.map(n=>String(n).length)) + 1;
    const lin = (t, o='') => `<tr><td class="op">${o}</td>${String(t).padStart(L,' ').split('').map(c=>`<td>${c===' '?'':c}</td>`).join('')}</tr>`;
    return `<table class="armada">${nums.map((n,i)=>lin(n, i===nums.length-1?op:'')).join('')}<tr class="res"><td></td>${'<td>?</td>'.repeat(0)}${Array(L).fill('<td></td>').join('')}</tr></table>`;
  };
  D.dado = (n, tam=90) => { const P = {1:[[50,50]],2:[[28,28],[72,72]],3:[[26,26],[50,50],[74,74]],4:[[28,28],[72,28],[28,72],[72,72]],5:[[26,26],[74,26],[50,50],[26,74],[74,74]],6:[[28,24],[72,24],[28,50],[72,50],[28,76],[72,76]]}[n];
    return svg('0 0 100 100', `<rect x="6" y="6" width="88" height="88" rx="16" fill="#fff" stroke="${INK}" stroke-width="5"/>${P.map(([x,y])=>`<circle cx="${x}" cy="${y}" r="8" fill="${INK}"/>`).join('')}`, 'dado', `width:calc(${tam}px*var(--z))`); };
  D.moedaCK = (lado, tam=90) => svg('0 0 100 100', `<circle cx="50" cy="50" r="44" fill="#ffd54f" stroke="${INK}" stroke-width="5"/><text x="50" y="62" text-anchor="middle" font-size="34" font-weight="900" fill="#6d4c41">${lado==='cara'?'☺':'1'}</text>`, 'moedack', `width:calc(${tam}px*var(--z))`);

  api.D = D;
});

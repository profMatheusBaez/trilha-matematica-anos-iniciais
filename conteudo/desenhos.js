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

/* Ciências: ícones vetoriais próprios no mesmo estilo dos desenhos existentes.
   Os nomes estáveis permitem trocar apenas a arte na futura identidade visual. */
window.TRILHA_CONTEUDO.push(api => {
  const D=api.D, ink='#163040';
  const icon=(body,tam)=>`<svg class="dsn" viewBox="0 0 120 120" style="width:calc(${tam}px*var(--z));max-width:96%" aria-hidden="true"><g stroke="${ink}" stroke-width="4" stroke-linecap="round" stroke-linejoin="round">${body}</g></svg>`;
  const R=(x,y,w,h,c,r=5)=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${c}"/>`;
  const C=(x,y,r,c)=>`<circle cx="${x}" cy="${y}" r="${r}" fill="${c}"/>`;
  const P=(d,c='none')=>`<path d="${d}" fill="${c}"/>`;
  const B={
    pedra:['pedra',P('M13 96q5-36 30-43 20-19 43 0 24 7 22 43z','#a6a6a6')],
    terra:['solo',P('M7 88q35-18 56-5 24-20 50 3v28H7z','#8d6e63')+C(35,96,4,'#5d4037')+C(88,101,5,'#5d4037')],
    vento:['vento',P('M12 36h67q17 0 17-13 0-12-13-12-10 0-11 11M8 61h94q16 0 16 13 0 12-13 12-10 0-11-10M19 90h43q17 0 17 12 0 10-12 10')],
    raiz:['raiz',P('M60 14v60m0-8L30 108m30-42 32 42M60 82l-12 28m12-28 12 28','none')],
    caule:['caule',P('M60 111V18','none')+P('M60 80Q25 71 27 45q24-2 33 28M60 57q34-3 35-29Q71 29 60 51','#66bb6a')],
    folha:['folha',P('M14 94Q18 21 104 17Q99 94 14 94z','#66bb6a')+P('M17 92Q55 58 101 20')],
    semente:['semente',P('M28 71Q25 31 63 18q35 15 28 53-14 37-33 37Q33 104 28 71z','#a1887f')+P('M61 27q12 26-4 70')],
    pelo:['pelo',P('M18 107Q4 42 28 11M40 108Q29 32 50 6M65 110Q56 38 72 8M88 108Q88 46 99 15','none')],
    pena:['pena',P('M14 98Q4 41 70 13q41-13 33 28Q76 96 14 98z','#ffb74d')+P('M16 99Q57 62 100 25M37 84l-5-33M62 64l-3-34M77 51l18 12')],
    escama:['escamas',P('M12 100Q8 70 26 61q-3-25 18-32 10-22 31-17 21 4 25 29 16 16 8 39-19 18-96 20z','#64b5f6')+P('M23 64q20-12 35 1m-16-33q22-12 39 3m-24 33q25-12 46 2')],
    casco:['carapaça',P('M11 87q4-59 49-62 45 3 49 62z','#8bc34a')+P('M60 26v61M18 73h84M34 39l20 19m32-19L66 58')],
    leite:['leite',R(35,28,50,80,'#fff',2)+P('M35 28l20-18h30v18z','#b3e5fc')+P('M35 65h50')+C(60,84,10,'#90caf9')],
    mel:['mel',R(26,39,68,68,'#ffca28',8)+R(34,26,52,17,'#f9a825',4)+P('M49 68q12-18 24 0-12 20-24 0z','#fff')],
    la:['lã',C(60,69,39,'#fafafa')+P('M24 66q32 12 66 0M32 43q27 30 55 0M60 33q-16 30 0 75M78 40q-13 32 1 58')],
    olho:['olho',P('M9 62q51-55 102 0-51 54-102 0z','#fff')+C(60,62,22,'#64b5f6')+C(60,62,10,ink)],
    orelha:['orelha',P('M45 100q-27-19-17-52Q26 14 62 12q35 0 35 34 0 22-20 32-12 7-13 22z','#ffccaa')+P('M48 55q-5-21 17-21 21 3 12 22-10 4-13 20')],
    lingua:['língua',P('M20 39q40 28 80 0v27q-6 37-40 38-34-1-40-38z','#f48fb1')+P('M60 62v38')],
    dente:['dente',P('M19 28q13-23 41-11 28-12 41 11 2 21-12 42-6 10-9 33-3 17-15 4l-5-24-5 24q-13 12-16-4-3-23-9-33-14-21-11-42z','#fff')],
    escova:['escova de dentes',R(56,36,12,73,'#42a5f5',4)+R(43,19,38,20,'#fff',3)+P('M48 19v-10m9 10v-10m9 10v-10m9 10v-10')],
    sabonete:['sabonete',R(17,39,86,52,'#80cbc4',20)+C(48,29,8,'#e1f5fe')+C(77,18,6,'#e1f5fe')],
    toalha:['toalha',R(20,21,80,84,'#ffcc80',4)+P('M28 44h64m-64 34h64')],
    pia:['pia',P('M14 50h92l-13 37H27z','#e0e0e0')+P('M60 50V20h28v16M60 89v20')+C(72,43,5,'#42a5f5')],
    banho:['banho',P('M20 27h64v15M74 27v-13h20v28M15 48h94')+C(28,72,5,'#42a5f5')+C(55,84,5,'#42a5f5')+C(83,69,5,'#42a5f5')],
    dormir:['dormir',R(12,69,96,30,'#90caf9',4)+R(16,54,35,17,'#fff',5)+P('M16 99v13m89-13v13')],
    correr:['exercício',C(68,19,11,'#ffccaa')+P('M62 31L50 62l28 13M52 50L20 57m48-4 34-12M51 61L24 101m54-26 28 31')],
    lavar_maos:['lavar as mãos',P('M22 14h75v14H67v15M16 78q14-18 31-8V50q0-11 11-11v30q8-9 16 2 13-8 17 5 7 18-10 29H33Q15 95 16 78z','#ffccaa')+C(73,53,5,'#42a5f5')],
    lixeira:['lixeira',P('M23 36h74l-8 70H31z','#90a4ae')+P('M18 36h84M41 25h38M44 52v39m16-39v39m16-39v39')],
    madeira:['madeira',P('M13 23h94v77H13z','#a1887f')+P('M28 31q14 21 0 46m42-46q14 24 0 56M14 65h91')],
    metal:['metal',P('M22 28h76l-8 74H30z','#b0bec5')+P('M22 28q37 18 76 0M30 102q30 12 60 0')],
    vidro:['vidro',P('M26 17h68l-10 91H36z','#b3e5fc')+P('M36 49h50M50 26l-9 64')],
    plastico:['plástico',R(39,29,42,79,'#90caf9',8)+R(48,15,24,15,'#42a5f5',2)+P('M41 66h38')],
    papel:['papel',P('M23 12h59l16 18v78H23z','#fff')+P('M82 12v18h16M37 49h45M37 65h45M37 81h32')],
    vacina:['vacina',P('M26 81l47-47 15 15-47 47z','#90caf9')+P('M74 27l21 21m-6-27 13 13M22 86l-9 23 22-8')],
    remedio:['remédio',R(33,29,54,79,'#fff',7)+R(38,20,44,13,'#ef5350',3)+P('M44 70h32M60 54v32')],
    perigo:['perigo',P('M60 10L115 107H5z','#ffca28')+P('M60 42v34')+C(60,91,3,ink)],
    sombra_curta:['sombra curta',C(60,22,11,'#ffccaa')+P('M60 33v45m0-27-25 19m25-19 25 19M60 78l-20 28m20-28 20 28M40 111h40')],
    sombra_longa:['sombra longa',C(44,21,11,'#ffccaa')+P('M44 32v45m0-27-25 19m25-19 25 19M44 77l-19 25m19-25 20 25M43 109h66')],
    calendario:['calendário',R(16,20,88,87,'#fff',5)+R(16,20,88,25,'#ef5350',3)+P('M37 12v18m46-18v18M34 61h15m15 0h15M34 81h15m15 0h15')]
  };
  B.cabeca=['cabeça',C(60,56,37,'#ffccaa')+C(48,50,3,ink)+C(72,50,3,ink)+P('M45 69q15 13 30 0')];
  B.tronco=['tronco',R(25,22,70,83,'#90caf9',18)];
  B.poste=['haste',P('M60 108V13','none')+P('M17 108h86')];
  B.sombra=['sombra',P('M12 105h96M45 95l55-18','none')+C(23,25,13,'#ffca28')];
  B.evaporacao=['evaporação',P('M9 93h102v20H9z','#64b5f6')+P('M35 82V25m-9 14 9-14 9 14M78 82V25m-9 14 9-14 9 14','none')];
  B.condensacao=['condensação',P('M18 76q-14-1-14-17 0-16 19-18 8-25 32-24 24 1 31 23 18-2 19 17 0 18-21 19z','#cfd8dc')+C(43,97,5,'#64b5f6')+C(74,98,5,'#64b5f6')];
  B.precipitacao=['precipitação',P('M17 60q-12-2-12-16 0-14 18-16 10-20 32-18 22 0 30 20 20-1 20 16 0 16-20 18z','#b0bec5')+P('M28 81l-7 19m36-19-7 19m36-19-7 19','none')];
  B.infiltracao=['infiltração',P('M8 74q28-8 52 0t52 0v37H8z','#8d6e63')+P('M60 9v57m-11-13 11 13 11-13','none')];
  B.cerebro=['cérebro',P('M23 62q-15-22 5-39 12-11 24-3 16-11 31 4 22 14 8 37-3 30-32 32z','#f48fb1')+P('M60 26v60M36 47q12-5 15 7m20-11q12 3 9 13')];
  B.pulmoes=['pulmões',P('M55 38q-10-23-27-8Q14 43 20 80q5 27 25 25 15-5 10-36M65 38q10-23 27-8 14 13 8 50-5 27-25 25-15-5-10-36','#f48fb1')+P('M60 12v65M44 40 60 54l16-14')];
  B.coracao=['coração',P('M60 102Q9 67 16 38q5-23 29-22 11 1 15 13 5-12 16-13 24-1 29 22 7 29-45 64z','#ef5350')];
  B.estomago=['estômago',P('M65 13v39q0 11 20 9 16-3 17 15 2 26-35 31-39 1-44-27-4-17 12-22 19-3 22 15V13z','#ffb74d')];
  B.figado=['fígado',P('M15 47q40-31 91-5-4 40-52 42-38-2-39-37z','#a1887f')];
  B.rins=['rins',P('M15 35q-10 28 7 53 17 24 34 3 7-11-2-30-6-27-22-33-12-4-17 7M105 35q10 28-7 53-17 24-34 3-7-11 2-30 6-27 22-33 12-4 17 7','#ef5350')];
  B.intestino=['intestino',P('M14 18h92v83H14z','#ffab91')+P('M25 35h70M25 51h70M25 67h70M25 83h70M37 25v67m22-67v67m23-67v67')];
  B.bexiga=['bexiga',P('M24 54q1-31 36-31t36 31q0 30-36 49Q24 84 24 54z','#fff59d')+P('M60 101v15')];
  B.bateria=['pilha',R(25,30,70,70,'#90caf9',5)+R(40,21,40,10,'#78909c',3)+P('M44 65h32M60 49v32')];
  B.lampada=['lâmpada',C(60,45,29,'#fff59d')+R(43,76,34,24,'#b0bec5',3)+P('M49 86h22m-11 14v10')];
  B.fio=['fio',P('M14 96V35h91v61','none')+C(14,96,5,'#ef5350')+C(105,96,5,'#ef5350')];
  B.interruptor=['interruptor',R(24,30,72,60,'#e0e0e0',7)+P('M30 76l61-30','none')+C(31,76,6,'#78909c')+C(91,46,6,'#78909c')];
  B.braco=['braço',P('M35 20L22 96q14 19 27 3L69 48z','#ffccaa')];
  B.perna=['perna',P('M39 13h45l-9 94H56l-7-49-7 49H23z','#90caf9')];
  B.ovelha=['ovelha',C(55,72,31,'#fff')+C(35,48,17,'#fff')+C(72,47,18,'#fff')+C(87,71,18,'#fff')+C(61,39,17,'#fff')+P('M35 91v20m42-20v20')+P('M70 52q33-15 33 14-4 24-31 16z','#a1887f')+C(88,64,3,ink)];
  B.esponja=['esponja',R(18,31,84,64,'#ffdf58',13)+C(40,52,4,'#fff')+C(72,48,6,'#fff')+C(55,79,5,'#fff')];
  B.estrela=['estrela',P('M60 10l12 34 36 1-28 22 10 37-30-22-30 22 10-37-28-22 36-1z','#ffca28')];
  B.ceu_azul=['céu azul',R(8,8,104,104,'#b3e5fc',4)+C(80,38,19,'#ffca28')+P('M17 87q16-17 32 0 14-22 35-2q15-7 22 9z','#fff')];
  B.ceu_escuro=['céu escuro',R(8,8,104,104,'#3949ab',4)+P('M60 26q-22 35 9 49-44 10-44-23 0-28 35-26z','#fff59d')+C(92,29,3,'#fff')+C(82,61,3,'#fff')];
  B.amanhecer=['amanhecer',P('M10 90h100M25 90a35 35 0 0 1 70 0','#ffca28')+P('M60 22v15m-37 18 10 9m64-9-10 9')];
  B.sol_alto=['Sol alto',C(60,38,26,'#ffca28')+P('M60 4v7m0 54v7M15 38h7m76 0h7M28 10l6 6m52-6-6 6M12 99h96')];
  B.folha_seca=['folha seca',P('M12 98Q17 32 101 16q-2 75-89 82z','#a1887f')+P('M13 97q42-33 84-75')];
  B.folhas_caindo=['folhas caindo',P('M60 110V31m0 22Q33 24 17 42m43 17q28-38 47-16','none')+P('M16 58q23-10 21 15-18 13-21-15m67 9q26-14 24 14-20 14-24-14M43 91q18-9 19 13-19 12-19-13z','#a1887f')];
  B.casaco=['casaco',P('M42 17h36l29 22-16 25-12-10v55H41V54L29 64 13 39z','#ef5350')+P('M60 18v91M48 52h25')];
  B.frio=['frio',C(60,60,33,'#e1f5fe')+P('M60 8v104M15 34l90 52M15 86l90-52M45 18l15 11 15-11M45 102l15-11 15 11')];
  B.praia=['praia',P('M8 93q47-17 104 0v19H8z','#ffdf58')+C(93,28,17,'#ffca28')+P('M60 95V29m0 0q-46-7-48 27h96q-2-34-48-27z','#ef5350')];
  B.jardim=['jardim',P('M10 96h100v16H10z','#8d6e63')+P('M33 95V45m50 50V37')+C(33,33,15,'#f48fb1')+C(83,26,14,'#ffca28')];
  B.minhoca=['minhoca',P('M12 83q15-34 28-12 10 18 24-13 17-34 43-7','none')+C(107,52,5,'#f48fb1')];
  B.poste=['poste',P('M60 107V19m-24 0h48M10 108h100','none')+C(60,22,7,'#ffca28')];
  B.sombra=['sombra',P('M24 96q34-14 72 0v15H24z','#78909c')];
  B.bandeira=['bandeira',P('M28 111V12m0 6q29-14 61 0v44q-30-14-61 0','#66bb6a')];
  B.borboleta=['borboleta',P('M60 53q-32-49-48-21-8 21 32 30-44 24-31 47 31 36m0-45q32-49 48-21 8 21-32 30 44 24 31 47-31 36','#f48fb1')+P('M60 31v65m0-62-11-17m11 17 11-17')];
  B.lagarta=['lagarta',C(25,77,13,'#66bb6a')+C(46,72,14,'#66bb6a')+C(68,67,14,'#66bb6a')+C(90,62,15,'#66bb6a')+C(96,58,2,ink)+P('M87 48l-5-15m14 15 6-15')];
  B.casulo=['crisálida',P('M60 8v28m0 0q-30 9-24 40 4 30 24 35 20-5 24-35 6-31-24-40z','#a5d6a7')];
  B.ovo_borboleta=['ovo de borboleta',P('M11 74q40-55 98 0-50 40-98 0z','#66bb6a')+C(61,61,9,'#fff59d')];
  B.cobra=['cobra',P('M19 81q10-50 36-22 27 29 38-7 12-28 26-3m-15-5 10 2-4 8','none')+C(108,49,2,ink)];
  B.escorpiao=['escorpião',P('M31 75q29-22 56 0l-9 29H42z','#a1887f')+P('M30 64L8 40l14-7 20 24m49 7 21-24-14-7-20 24M56 94l-8 18m22-18 8 18M60 55q-7-29 17-33 23 2 14 22','none')];
  B.aranha_marrom=['aranha-marrom',C(60,67,22,'#8d6e63')+C(60,39,12,'#8d6e63')+P('M45 60L16 42 7 53m38 14L13 66 5 80m40-5L15 91l-5 14m65-45 29-18 9 11m-38 14 32-1 8 14m-40-5 30 16 5 14','none')];
  B.mosquito_aedes=['mosquito Aedes',C(60,61,12,'#90a4ae')+P('M60 72v32M42 60L10 44m68 16 32-16M53 70 25 92m42-22 28 22M47 50 26 21m47 29 21-29','none')+P('M52 77h16m-16 12h16')];
  B.carne=['carne',P('M13 72q8-30 46-36 45-4 48 31-5 34-52 37-39 0-42-32z','#ef9a9a')+C(61,67,15,'#fff')];
  B.prato_misto=['prato variado',C(60,60,47,'#fff')+P('M60 13v94M14 60h92')+C(38,37,9,'#66bb6a')+C(80,37,9,'#ffca28')+C(38,82,9,'#ef9a9a')+C(80,82,9,'#a1887f')];
  B.broto=['broto',P('M60 111V55M60 62Q26 65 27 35q27-7 33 23m0 0q33-2 34-31-24-5-34 31','#66bb6a')+P('M10 110h100')];
  B.muda=['muda',P('M60 109V34m0 41Q26 75 22 44q29-8 38 23m0-13q34-4 39-37-29-5-39 30','#66bb6a')+P('M10 110h100')];
  B.sal=['sal',R(34,32,52,73,'#fff',7)+R(39,20,42,16,'#b3e5fc',3)+C(52,66,3,ink)+C(68,77,3,ink)+C(60,57,3,ink)];
  B.trigo=['trigo',P('M60 110V20m0 15-21-16m21 25-23-14m23 24-21-12m21-7 21-16m-21 25 23-14m-23 24 21-12','#ffdf58')];
  B.cana=['cana-de-açúcar',P('M48 110V20m22 90V15M43 44h10m-10 27h10m12-42h10m-10 27h10M48 30 26 13m44 25 18-26','none')];
  B.refrigerante=['refrigerante',R(36,28,48,81,'#8d6e63',7)+R(45,17,30,12,'#ef5350',2)+R(38,56,44,31,'#ef5350',1)];
  B.salgadinho=['salgadinho',P('M28 13h64l10 94H18z','#ef5350')+C(60,65,20,'#ffdf58')+P('M20 27h80M20 94h80')];
  B.biscoito=['biscoito',C(60,60,45,'#ffcc80')+[35,63,82].map((x,i)=>C(x,43+i*10,4,'#8d6e63')).join('')+C(48,84,4,'#8d6e63')];
  B.panela=['panela',P('M22 45h76l-8 51H30z','#b0bec5')+P('M15 45h90m-53-17h16m-42 68h68m-78-31H7m106 0h-9')];
  B.tomada=['tomada',R(26,14,68,94,'#fff',13)+C(46,57,6,ink)+C(74,57,6,ink)+P('M49 81q11 10 22 0')];
  B.produto_limpeza=['produto de limpeza',P('M42 32h43l10 76H25z','#80cbc4')+R(48,16,30,16,'#42a5f5',3)+P('M43 60h34M59 49v23')];
  B.guarda_chuva=['guarda-chuva',P('M10 59q50-70 100 0z','#42a5f5')+P('M60 58v43q0 18 18 8')];
  B.lamparina=['lamparina',R(30,55,60,54,'#a1887f',8)+P('M42 55q-10-29 18-41 28 12 18 41z','#ffca28')+P('M46 107h28')];
  B.protetor_solar=['protetor solar',P('M31 36h58l-8 72H39z','#fff59d')+R(40,20,40,17,'#ffb300',3)+C(60,69,14,'#ffca28')];
  B.fio_dental=['fio dental',R(28,55,64,52,'#fff',9)+P('M45 56q-4-39 16-45 17 5 15 45m-25 25h21')];
  B.vaso_barro=['vaso de barro',P('M28 36h64l-11 72H39z','#bc8b63')+P('M21 36h78m-61 30h44')];
  B.vaso_sanitario=['vaso sanitário',R(21,16,31,32,'#fff',4)+P('M41 51h61q-2 32-31 34v17H47V85Q23 80 21 51z','#fff')+P('M17 51h89M50 103h39')];
  B.poente=['pôr do Sol',P('M10 90h100M25 90a35 35 0 0 1 70 0','#ffb74d')+P('M60 12v17m-30 9 9 9m50-9-9 9')];
  B.tecido_claro=['tecido claro',P('M19 23h82v78H19z','#fff')+P('M19 39q22 10 41 0 21 10 41 0M19 70q22 10 41 0 21 10 41 0')];
  B.tecido_escuro=['tecido escuro',P('M19 23h82v78H19z','#455a64')+P('M19 39q22 10 41 0 21 10 41 0M19 70q22 10 41 0 21 10 41 0')];
  B.tecido_cinza=['tecido cinza',P('M19 23h82v78H19z','#9e9e9e')+P('M19 39q22 10 41 0 21 10 41 0M19 70q22 10 41 0 21 10 41 0')];
  B.pedra_escura=['pedra escura',P('M13 96q5-36 30-43 20-19 43 0 24 7 22 43z','#455a64')];
  B.pedra_cinza=['pedra cinza',P('M13 96q5-36 30-43 20-19 43 0 24 7 22 43z','#9e9e9e')];
  B.pedra_clara=['pedra clara',P('M13 96q5-36 30-43 20-19 43 0 24 7 22 43z','#e0e0e0')];
  B.papel_branco=['papel branco',P('M23 12h59l16 18v78H23z','#fff')+P('M82 12v18h16')];
  B.papel_cinza=['papel cinza',P('M23 12h59l16 18v78H23z','#9e9e9e')+P('M82 12v18h16')];
  B.papel_escuro=['papel escuro',P('M23 12h59l16 18v78H23z','#455a64')+P('M82 12v18h16')];
  B.planta_seca=['planta seca',P('M60 112V52M60 79Q35 78 27 62m33 2q32 2 38-20M11 112h98','none')+P('M28 61q20 0 25 17m39-35q-22 5-30 22','#a1887f')];
  B.agua_parada=['água parada',P('M8 86q28-13 51 0 23-13 53 0v22H8z','#42a5f5')+C(78,62,5,'#90a4ae')+P('M70 59l-20-13m28 13 16-15')];
  B.agua_suja=['água suja',P('M19 15h82l-9 91H28z','#a1887f')+C(45,70,5,'#5d4037')+C(73,81,6,'#5d4037')];
  B.agua_tratada=['água tratada',P('M60 10Q12 65 29 94q28 28 61 0Q108 65 60 10z','#4fc3f7')+P('M43 74l12 12 25-29','none')];
  B.secar_poca=['secar poça',P('M10 94q41-22 100 0v16H10z','#42a5f5')+P('M22 27l65 60m-22-60 22 60','none')];
  B.sombra_manha=['sombra de manhã',C(25,25,12,'#ffca28')+P('M65 96V38m0 58 46 15M20 111h90','none')];
  B.sombra_tarde=['sombra da tarde',C(95,25,12,'#ffb74d')+P('M55 96V38m0 58-46 15M9 111h90','none')];
  B.sombra_meio_dia=['sombra do meio-dia',C(60,18,12,'#ffca28')+P('M60 96V42m0 54 15 9M24 111h72','none')];
  B.sombra_pequena=['sombra pequena',C(60,18,12,'#ffca28')+P('M60 96V42m0 54 12 9M24 111h72','none')];
  for(const [k,c] of [['lixeira_azul','#42a5f5'],['lixeira_vermelha','#ef5350'],['lixeira_verde','#66bb6a'],['lixeira_amarela','#ffca28']])B[k]=[k.replace('_',' '),P('M22 37h76l-9 69H31z',c)+P('M16 37h88M42 26h36M43 55v37m17-37v37m17-37v37')];
  const kid=(x,c)=>C(x,37,10,'#ffccaa')+P(`M${x} 47v34m0-23-14 17m14-17 14 17m-14 6-13 27m13-27 13 27`,'none')+R(x-7,50,14,26,c,3);
  B.amigos=['amigos',kid(38,'#90caf9')+kid(82,'#f48fb1')+P('M52 73h16')];
  B.ajudar=['ajudar',kid(40,'#90caf9')+kid(87,'#ffcc80')+P('M52 72l23-18')];
  B.compartilhar=['compartilhar',kid(36,'#90caf9')+kid(84,'#f48fb1')+C(60,68,10,'#ffca28')];
  B.briga=['briga',kid(36,'#90caf9')+kid(84,'#f48fb1')+P('M55 45l12 9-10 8 11 8','none')];
  B.excluir=['excluir',kid(32,'#90caf9')+kid(92,'#f48fb1')+P('M60 16v91','none')];
  B.empurrar=['empurrar',kid(39,'#90caf9')+kid(89,'#f48fb1')+P('M51 68l25-4m-3-7 8 7-8 7')];
  B.pasta=['pasta de dentes',P('M20 103l15-75h58l9 75z','#fff')+R(35,19,58,15,'#42a5f5',3)+P('M47 61h31M62 46v30')];
  B.cuspir=['cuspir a pasta',C(51,44,26,'#ffccaa')+P('M40 55q12 14 24 0M76 67q11 15 2 25','#42a5f5')+C(88,91,5,'#42a5f5')];
  B.fechar_torneira=['fechar a torneira',P('M17 31h62v20H48v17M78 31h21v20M16 80h33','none')+P('M53 85l38 27M91 85l-38 27','none')];
  B.torneira_aberta=['torneira aberta',P('M17 31h62v20H48v17M78 31h21v20M16 80h33','none')+C(49,88,5,'#42a5f5')+C(52,104,5,'#42a5f5')];
  B.banho_curto=['banho curto',P('M16 27h75v17M88 27v-12h17v30M18 51h88')+C(38,77,5,'#42a5f5')+C(77,70,5,'#42a5f5')];
  B.banho_longo=['banho longo',P('M16 27h75v17M88 27v-12h17v30M18 51h88')+[30,47,64,81].map((x,i)=>C(x,70+i%2*21,5,'#42a5f5')).join('')];
  B.sacola_retornavel=['sacola reutilizável',P('M23 45h74l-8 63H31z','#80cbc4')+P('M41 44V27q19-21 38 0v17')];
  B.doar_roupa=['doar roupa',P('M39 26h42l29 20-19 19-10-8v49H39V57l-10 8-19-19z','#f48fb1')+P('M54 70q6-11 14 0 8-11 14 0-1 13-14 22-15-9-14-22z','#fff')];
  const SCENE={
    antes_comer:['antes de comer','prato','lavar_maos'],apos_banheiro:['depois de usar o banheiro','vaso_sanitario','lavar_maos'],mao_suja:['mão suja','dedo','terra'],
    ler:['ler','livro'],ouvir_musica:['ouvir música','rádio','orelha'],escova_pasta:['escova com pasta','escova','pasta'],escovar_dentes:['escovar os dentes','escova','dente'],guardar_escova:['guardar a escova','escova','copo'],
    comer_sujo:['comer sem lavar as mãos','prato','mao_suja'],ficar_sem_dormir:['ficar sem dormir','dormir','perigo'],nao_escovar:['não escovar os dentes','dente','perigo'],
    lavar_fruta:['lavar a fruta','gota','maçã'],lavar_verdura:['lavar a verdura','gota','alface'],lixo:['lixo','lixeira'],
    reusar_pote:['reutilizar o pote','pote','sacola_retornavel'],jogar_fora_pote:['jogar fora o pote','pote','lixeira'],queimar_lixo:['queimar lixo','lixeira','fogo'],desperdicar_papel:['desperdiçar papel','papel','lixeira'],
    beber_agua:['beber água','copo','gota'],regar:['regar a planta','gota','planta'],reusar_agua:['reutilizar água','gota','sacola_retornavel'],lavar_calcada:['lavar a calçada com mangueira','gota','casa'],
    cafe_manha:['café da manhã','amanhecer','prato'],brincar_tarde:['brincar à tarde','sol_alto','bola'],
    plantar_arvore:['plantar árvore','semente','árvore'],proteger_floresta:['proteger a floresta','árvore','amigos'],nao_cacar:['não caçar','leão','amigos'],
    cortar_arvore:['cortar árvore','árvore','faca'],queimar_floresta:['queimar floresta','árvore','fogo'],cacar:['caçar','leão','perigo'],
    metal_ao_sol:['metal ao Sol','metal','sol'],madeira_ao_sol:['madeira ao Sol','madeira','sol'],
    planta_luz:['planta com luz','planta','sol'],planta_agua:['planta com água','planta','gota'],planta_saudavel:['planta saudável','planta','folha'],planta_escuro:['planta no escuro','planta','ceu_escuro'],planta_sem_luz:['planta sem luz','planta','perigo'],
    frutas_variadas:['frutas variadas','maçã','banana'],vegetais_variados:['hortaliças variadas','alface','cenoura'],prato_saudavel:['prato variado','prato_misto','cenoura'],prato_doces:['prato só de doces','prato','bombom'],
    varrer:['varrer a casa','vassoura','casa'],tirar_lixo:['tirar o lixo','lixeira','casa'],lixo_chao:['lixo no chão','lixeira','terra'],comida_aberta:['comida descoberta','prato','mosquito_aedes'],
    dormir_sem_escovar:['dormir sem escovar','dormir','dente'],muito_doce_sem_escovar:['doce sem escovar','bombom','dente'],panela_quente:['panela quente','panela','fogo'],carrinho_madeira:['carrinho de madeira','carro','madeira'],carrinho_plastico:['carrinho de plástico','carro','plastico'],pote_plastico:['pote de plástico','pote','plastico'],
    chapeu_sol:['chapéu ao Sol','chapéu','sol'],sol_sem_chapeu:['Sol sem chapéu','sol','cabeca'],sem_protetor:['sem protetor','sol','perigo'],sem_agua:['sem beber água','sol','copo']
  };
  const dias=['segunda-feira','terça-feira','quarta-feira','quinta-feira','sexta-feira','sábado','domingo'];
  const meses=['janeiro','fevereiro','março','abril','maio','junho','julho','agosto','setembro','outubro','novembro','dezembro'];
  const alias={agua:'gota',ceu:'nuvem',animal:'gato',planta:'planta',flor:'flor',fruta:'maçã',ovo:'ovo',sol:'sol',lua:'lua',comida:'prato',luz:'lâmpada'};
  D.cieNome=k=>B[k]?.[0]||SCENE[k]?.[0]||(/^dia_/.test(k)?dias[['seg','ter','qua','qui','sex','sab','dom'].indexOf(k.slice(4))]:null)||(/^mes_/.test(k)?meses[['jan','fev','mar','abr','mai','jun','jul','ago','set','out','nov','dez'].indexOf(k.slice(4))]:null)||k.replaceAll('_',' ').replace(/^./,c=>c.toUpperCase());
  D.cie=(nome,tam=100)=>{
    if(B[nome])return icon(B[nome][1],tam);
    if(SCENE[nome])return `<div style="width:calc(${tam}px*var(--z));display:flex;align-items:center;justify-content:center">${SCENE[nome].slice(1).map(k=>D.cie(k,Math.round(tam*.55))).join('')}</div>`;
    if(/^dia_/.test(nome)){const i=['seg','ter','qua','qui','sex','sab','dom'].indexOf(nome.slice(4));if(i>=0)return icon(R(8,18,104,92,'#fff',5)+R(8,18,104,24,'#ef5350',3)+Array.from({length:7},(_,j)=>C(20+j*14,74,5,j===i?'#2e7d32':'#cfd8dc')).join(''),tam);}
    if(/^mes_/.test(nome)){const i=['jan','fev','mar','abr','mai','jun','jul','ago','set','out','nov','dez'].indexOf(nome.slice(4));if(i>=0)return icon(R(12,10,96,100,'#fff',5)+R(12,10,96,25,'#ef5350',3)+`<text x="60" y="85" text-anchor="middle" font-size="43" font-weight="900" fill="${ink}" stroke="none">${i+1}</text>`,tam);}
    if(['ontem','hoje','amanha'].includes(nome)){const i=['ontem','hoje','amanha'].indexOf(nome);return icon(Array.from({length:3},(_,j)=>C(25+j*35,60,13,j===i?'#ffca28':'#cfd8dc')).join('')+P('M8 91h104m-14-8 14 8-14 8'),tam);}
    return D.fig(alias[nome]||nome,tam);
  };
  const sobre=(svg,spots,rotulo,w,h)=>`<div style="position:relative;width:min(88vw,calc(${w}px*var(--z)));aspect-ratio:${w}/${h}">${svg}${spots.map(([k,x,y])=>`<button class="gopt" data-v="${k}" aria-label="${D.cieNome(k)}" style="position:absolute;left:${x}%;top:${y}%;transform:translate(-50%,-50%);min-width:0;min-height:0;padding:2px 6px;font-size:clamp(12px,1.5vw,18px)">${rotulo?D.cieNome(k):'?'}</button>`).join('')}</div>`;
  D.planta=(rotulo=false)=>{
    const figura=`<svg viewBox="0 0 240 280" style="position:absolute;inset:0;width:100%;height:100%" aria-hidden="true"><g stroke="${ink}" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"><path d="M120 196V85" fill="none" stroke="#2e7d32" stroke-width="12"/><path d="M120 150Q54 144 50 96q49-5 70 42M120 128q64-2 69-52-44-3-69 39" fill="#66bb6a"/><circle cx="120" cy="58" r="20" fill="#ffca28"/><circle cx="96" cy="55" r="16" fill="#f48fb1"/><circle cx="144" cy="55" r="16" fill="#f48fb1"/><circle cx="120" cy="32" r="16" fill="#f48fb1"/><path d="M120 174q16-8 29 1 6 17-13 27-14-10-16-28z" fill="#ef5350"/><path d="M120 196v44m0-20-39 36m39-30 40 31m-40-18-16 33m16-32 19 32" fill="none" stroke="#8d6e63" stroke-width="6"/><path d="M20 197h200"/></g></svg>`;
    return sobre(figura,[['raiz',49,89],['caule',48,54],['folha',24,39],['flor',50,16],['fruta',60,68]],rotulo,320,320);
  };
  D.corpoPartes=(rotulo=false)=>{
    const figura=`<svg viewBox="0 0 200 270" style="position:absolute;inset:0;width:100%;height:100%" aria-hidden="true"><g stroke="${ink}" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"><circle cx="100" cy="39" r="30" fill="#ffccaa"/><circle cx="89" cy="35" r="2"/><circle cx="111" cy="35" r="2"/><path d="M91 53q9 7 18 0" fill="none" stroke-width="2"/><rect x="72" y="73" width="56" height="91" rx="17" fill="#90caf9"/><path d="M72 91L29 150m99-59 43 59M84 163l-23 82m55-82 23 82" fill="none" stroke="#ffccaa" stroke-width="22"/></g></svg>`;
    return sobre(figura,[['cabeca',51,15],['tronco',51,44],['braco',15,51],['perna',70,87]],rotulo,280,360);
  };
  D.sombra=(hora='manha',rotulo=false)=>{
    if(typeof hora==='boolean'){rotulo=hora;hora='manha';}
    const cedo=hora!=='tarde',solX=cedo?35:245,alvoX=cedo?206:74;
    const figura=`<svg viewBox="0 0 280 190" style="position:absolute;inset:0;width:100%;height:100%" aria-hidden="true"><g stroke="${ink}" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"><path d="M8 162h264"/><circle cx="${solX}" cy="36" r="20" fill="#ffca28"/><path d="M140 162V48" stroke="#8d6e63" stroke-width="14"/><path d="M140 162L${alvoX} 172" stroke="#78909c" stroke-width="15"/></g></svg>`;
    return sobre(figura,[['sol',cedo?13:87,19],['poste',50,54],['sombra',cedo?78:22,89]],rotulo,400,275);
  };
  D.cicloAgua=(rotulo=false)=>{
    const figura=`<svg viewBox="0 0 360 240" style="position:absolute;inset:0;width:100%;height:100%" aria-hidden="true"><g stroke="${ink}" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"><rect x="2" y="2" width="356" height="236" rx="20" fill="#e1f5fe"/><circle cx="42" cy="42" r="24" fill="#ffca28"/><path d="M0 180q90-25 180 0v60H0z" fill="#64b5f6"/><path d="M180 180l68-73 48 44 64-26v115H180z" fill="#8bc34a"/><path d="M129 55q-14-1-14-14t17-13q8-19 30-15 19 2 21 17 17-3 20 11 1 14-16 14zM245 62q-12-2-12-13t15-12q7-16 27-13 15 2 18 16 17-3 18 11 2 12-13 12z" fill="#fff"/><path d="M63 156V90m-8 11 8-11 8 11m187-17-8 21m29-21-8 21m28-21-8 21M310 177v37m-8-11 8 11 8-11" fill="none" stroke="#0288d1" stroke-width="5"/></g></svg>`;
    return sobre(figura,[['evaporacao',22,62],['condensacao',46,15],['precipitacao',77,47],['infiltracao',80,87]],rotulo,420,280);
  };
  D.corpo=(quais=['cerebro','pulmoes','coracao','estomago'],rotulo=false)=>{
    if(typeof quais==='boolean'){rotulo=quais;quais=['cerebro','pulmoes','coracao','estomago'];}
    const figura=`<svg viewBox="0 0 200 300" style="position:absolute;inset:0;width:100%;height:100%" aria-hidden="true"><g stroke="${ink}" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"><circle cx="100" cy="43" r="34" fill="#ffccaa"/><path d="M75 42q-5-20 18-25 28-8 34 18-12 2-22-4-11 13-30 11z" fill="#f48fb1"/><path d="M85 77v14M115 77v14"/><rect x="42" y="89" width="116" height="170" rx="48" fill="#ffe0b2"/><path d="M42 108L17 205m141-97 25 97M73 253l-15 42m70-42 15 42" fill="none" stroke="#ffccaa" stroke-width="19"/><ellipse cx="73" cy="138" rx="19" ry="29" fill="#f48fb1"/><ellipse cx="128" cy="138" rx="19" ry="29" fill="#f48fb1"/><path d="M109 135q11-10 19 3-4 20-20 28-16-12-10-26 4-8 11-5z" fill="#ef5350"/><path d="M51 170q27-13 49 3-7 24-49 18z" fill="#a1887f"/><path d="M100 169q0 22 21 23 25 2 21 23-5 30-38 31-37-2-38-29 0-19 24-17 12 1 10-31z" fill="#ffb74d"/><ellipse cx="69" cy="211" rx="9" ry="14" fill="#ef5350"/><ellipse cx="131" cy="211" rx="9" ry="14" fill="#ef5350"/><path d="M75 225q25-8 50 0v18q-25 14-50 0z" fill="#ffab91"/><ellipse cx="100" cy="252" rx="13" ry="9" fill="#fff59d"/></g></svg>`;
    const spots=[['cerebro',50,13],['pulmoes',33,46],['coracao',68,51],['estomago',53,68],['figado',27,60],['rins',78,71],['intestino',43,82],['bexiga',55,92]].filter(x=>quais.includes(x[0]));
    return sobre(figura,spots,rotulo,240,350);
  };
  D.circuito=(aberto=false,rotulo=false)=>{
    const figura=`<svg viewBox="0 0 360 230" style="position:absolute;inset:0;width:100%;height:100%" aria-hidden="true"><g stroke="${ink}" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="3" width="354" height="224" rx="22" fill="#e1f5fe" stroke-width="3"/><path d="M82 115V48H255m51 44v95H222m-85 0H82v-44" fill="none" stroke="#ef5350" stroke-width="7"/><rect x="45" y="102" width="73" height="51" rx="5" fill="#90caf9"/><path d="M55 102V91h53v11M62 128h18m-9-9v18M88 128h20"/><circle cx="281" cy="64" r="33" fill="${aberto?'#fff':'#fff59d'}"/><path d="M270 76l11-18 11 18m-11 0v15M265 96h32"/><circle cx="137" cy="187" r="6" fill="#78909c"/><circle cx="222" cy="187" r="6" fill="#78909c"/><path d="M137 187l${aberto?'69 -37':'85 0'}" fill="none" stroke="#78909c" stroke-width="7"/></g></svg>`;
    return sobre(figura,[['bateria',22,56],['fio',51,19],['lampada',78,27],['interruptor',50,82]],rotulo,430,280);
  };
  D.lua=()=>`<div style="display:flex;gap:8px;justify-content:center;align-items:center">${['#163040','#cfd8dc','#fff','#cfd8dc'].map((c,i)=>`<svg class="dsn" viewBox="0 0 80 80" style="width:calc(62px*var(--z));max-width:21%" aria-hidden="true"><circle cx="40" cy="40" r="30" fill="${c}" stroke="${ink}" stroke-width="3"/>${i===1?'<path d="M40 10a30 30 0 0 1 0 60" fill="#fff"/>':i===3?'<path d="M40 10a30 30 0 0 0 0 60" fill="#fff"/>':''}</svg>`).join('')}</div>`;
  D.estados=()=>`<div style="display:flex;gap:8px;justify-content:center">${[['sólido','#90caf9','M18 40h64v45H18z'],['líquido','#42a5f5','M15 62q22-10 43 0t47 0v30H15z'],['gasoso','#b3e5fc','M36 38q-9-14 8-20 17-3 17 12 17-8 23 8 3 15-15 19H36q-18-4-18-18 2-15 18-11z']].map(([nome,cor,forma])=>`<div style="text-align:center;font-weight:700;font-size:clamp(13px,1.7vw,20px)"><svg class="dsn" viewBox="0 0 120 120" style="width:calc(85px*var(--z));max-width:25vw" aria-hidden="true"><g stroke="${ink}" stroke-width="3"><path d="${forma}" fill="${cor}"/></g></svg><div>${nome}</div></div>`).join('')}</div>`;
  D.cadeia=()=>`<div style="display:flex;align-items:center;justify-content:center;gap:3px">${[['capim','#66bb6a','M27 60V22m0 25-12-17m12 17 12-20M44 60V24m0 19 12-14'],['gafanhoto','#8bc34a','M15 49q24-22 49 0M22 49l-9 12m25-15-7 16m24-13 11 12M55 42l12-17'],['sapo','#4caf50','M18 54q22-25 44 0zM23 39a6 6 0 1 0 1 0m32 0a6 6 0 1 0 1 0'],['cobra','#7cb342','M15 60q10-23 22-5t22-2q12-16-4-24m0 0q-7-9 5-8']].map(([nome,cor,forma],i)=>`${i?'<span style="font-size:clamp(20px,2vw,28px)">→</span>':''}<div style="text-align:center;font-size:clamp(11px,1.3vw,17px);font-weight:700"><svg class="dsn" viewBox="0 0 80 80" style="width:calc(62px*var(--z));max-width:17vw" aria-hidden="true"><circle cx="40" cy="40" r="28" fill="${cor}" stroke="${ink}" stroke-width="3"/><path d="${forma}" fill="none" stroke="${ink}" stroke-width="4" stroke-linecap="round"/></svg><div>${nome}</div></div>`).join('')}</div>`;
  D.reproducao=()=>`<div style="width:min(85vw,calc(320px*var(--z)));display:grid;gap:4px;justify-items:center">${[
    ['Óvulo + espermatozoide','#90caf9'],['Fecundação','#b39ddb'],['Embrião no útero','#f8bbd0'],['Gestação','#ffcc80']
  ].map(([nome,cor],i)=>`${i?'<div style="font-size:18px;line-height:16px;color:#607d8b">↓</div>':''}<div style="width:100%;padding:8px 10px;background:#fff;border:3px solid #cfe3ec;border-radius:15px;display:flex;align-items:center;gap:10px;font-size:clamp(13px,1.7vw,19px);font-weight:750"><span style="width:30px;height:30px;flex:none;border:3px solid ${ink};border-radius:50%;background:${cor}"></span>${nome}</div>`).join('')}</div>`;
});

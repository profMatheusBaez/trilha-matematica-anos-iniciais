/* Traços: o jeito de desenhar do app. Cada forma cheia sai com 3 tons (base, sombra embaixo à direita e
   contorno fino da própria cor), igual às frutas da Matemática. Nada de contorno preto nem boneco palito.
   Uso: const {path,circle,ellipse,rect,lin,...} = api.T;  api.T.svg(corpo,tam,nome) */
window.TRILHA_CONTEUDO.push(api => {
  const ink = '#33434f';
  const rgb = c => { c=c.replace('#',''); if (c.length===3) c=[...c].map(x=>x+x).join(''); return [0,2,4].map(i=>parseInt(c.slice(i,i+2),16)); };
  const mix = (c,d,k) => { const a=rgb(c), b=rgb(d); return '#'+a.map((v,i)=>Math.round(v+(b[i]-v)*k).toString(16).padStart(2,'0')).join(''); };
  const claro = c => { const [r,g,b]=rgb(c); return r*.3+g*.59+b*.11; };
  const sombra = c => claro(c)>225 ? mix(c,'#5b7fa0',.22) : claro(c)<70 ? mix(c,'#000000',.3) : mix(c,'#3b1f4d',.18);
  const borda = c => claro(c)>225 ? mix(c,'#4d6f8c',.55) : claro(c)<70 ? mix(c,'#000000',.45) : mix(c,'#3b1f3d',.42);
  let n = 0, ult = '#90a4ae';   // ult: última cor cheia; linha solta herda o contorno dela
  // forma cheia: base clara, faixa de sombra e contorno da mesma cor
  const forma = (el,c,extra='',des=4) => {
    if (c==='none') return el(`fill="none" stroke="${claro(ult)<70?ink:borda(ult)}" ${extra}`.replace(/stroke="[^"]*"(?=.* stroke=")/,''));
    ult = c;
    const id = `t§_${n++}`;
    return `<clipPath id="${id}">${el('')}</clipPath><g clip-path="url(#${id})" stroke="none">${el(`fill="${sombra(c)}"`)}<g transform="translate(-${des} -${des})">${el(`fill="${c}" stroke="${c}" stroke-width="2"`)}</g></g>${el(`fill="none" stroke="${borda(c)}" stroke-width="2.6" ${extra}`)}`;
  };
  const path = (d,c='none',extra='') => forma(a=>`<path d="${d}" ${a}/>`,c,extra);
  const circle = (x,y,r,c) => r<=6 ? `<circle cx="${x}" cy="${y}" r="${r}" fill="${c}" stroke="none"/>` : forma(a=>`<circle cx="${x}" cy="${y}" r="${r}" ${a}/>`,c,'',r<14?2:4);
  const ellipse = (x,y,rx,ry,c,g=0) => forma(a=>`<ellipse cx="${x}" cy="${y}" rx="${rx}" ry="${ry}" ${g?`transform="rotate(${g} ${x} ${y})"`:''} ${a}/>`,c,'',Math.min(rx,ry)<11?2:4);
  const rect = (x,y,w,h,c,r=6) => forma(a=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" ${a}/>`,c,'',Math.min(w,h)<16?2:4);
  // detalhes chapados (sem sombra nem contorno)
  const p0 = (d,c) => `<path d="${d}" fill="${c}" stroke="none"/>`;
  const c0 = (x,y,r,c) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${c}" stroke="none"/>`;
  const e0 = (x,y,rx,ry,c,g=0) => `<ellipse cx="${x}" cy="${y}" rx="${rx}" ry="${ry}" fill="${c}" stroke="none"${g?` transform="rotate(${g} ${x} ${y})"`:''}/>`;
  const r0 = (x,y,w,h,c,r=0) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${c}" stroke="none"/>`;
  const lin = (d,c=ink,w=4) => `<path d="${d}" fill="none" stroke="${c}" stroke-width="${w}"/>`;
  // tubo: linha grossa com contorno da própria cor (pernas, caules, mangueiras)
  const tubo = (d,c,w=8) => `<path d="${d}" fill="none" stroke="${borda(c)}" stroke-width="${w+4}"/><path d="${d}" fill="none" stroke="${c}" stroke-width="${w}"/>`;
  const brilho = (x,y,rx=4,ry=9,g=20) => e0(x,y,rx,ry,'rgba(255,255,255,.55)',g);
  const olho = (x,y,r=4) => c0(x,y,r,'#22303a')+c0(x-r*.3,y-r*.35,r*.36,'#fff');
  const olhao = (x,y,r=8) => c0(x,y,r+1.3,'#7d8f9b')+c0(x,y,r,'#fff')+c0(x+r*.15,y+r*.1,r*.58,'#22303a')+c0(x-r*.05,y-r*.2,r*.22,'#fff');
  const sorriso = (x,y,w=10,h=5) => lin(`M${x-w} ${y}q${w} ${h*2} ${w*2} 0`,'#5b3a3a',2.8);
  const bochecha = (x,y,r=4) => e0(x,y,r*1.2,r*.8,'rgba(239,83,80,.35)');
  const em = (x,y,s,corpo,g=0) => `<g transform="translate(${x} ${y}) scale(${s})${g?` rotate(${g} 60 60)`:''}">${corpo}</g>`;
  let uso = 0;
  const pronto = corpo => { const k=(++uso).toString(36); return corpo.replaceAll('t§_',`t${k}_`); };
  const g = corpo => `<g stroke="${ink}" stroke-width="3.4" stroke-linecap="round" stroke-linejoin="round">${corpo}</g>`;
  const QUADRO = '<rect x="1" y="1" width="118" height="118"';   // cena com fundo: o CSS arredonda e corta a sobra
  const svg = (corpo,tam=110,nome='',w=120,h=120) => pronto(`<svg class="dsn fig${corpo.startsWith(QUADRO)?' quadro':''}" viewBox="0 0 ${w} ${h}" ${nome?`role="img" aria-label="${nome}"`:'aria-hidden="true"'} style="width:min(96%,calc(${tam}px*var(--z)));height:auto">${g(corpo)}</svg>`);
  api.T = {ink,mix,sombra,borda,forma,path,circle,ellipse,rect,p0,c0,e0,r0,lin,tubo,brilho,olho,olhao,sorriso,bochecha,em,pronto,g,svg};
});

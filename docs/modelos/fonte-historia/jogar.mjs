// joga tudo, erra uma vez por questão no treino, mede cada tela
import {createRequire} from 'node:module';import fs from 'node:fs';const {chromium}=createRequire('/tmp/')('playwright');
import {medir} from '/home/claude/ia-base/skills/qualidade/revisor-de-telas/medir.mjs';
const U=+(process.argv[3]||0);const b=await chromium.launch(), so=process.argv[2]=='-'?'':process.argv[2];fs.rmSync('p'+U,{recursive:true,force:true});fs.mkdirSync('p'+U);
await Promise.all([['pc',1920,1080],['cel',390,844],['nb',1366,650],['xr',414,896]].filter(x=>!so||so.includes(x[0])).map(async([nome,w,h])=>{
 const p=await b.newPage({viewport:{width:w,height:h}}),er=[],ruim=[];let n=0;p.on('pageerror',e=>er.push(e.message));p.on('console',m=>m.type()=='error'&&er.push(m.text()));
 p.setDefaultTimeout(4000);await p.goto('file:///home/claude/historia/dist/index.html');await p.waitForTimeout(500);
 const foto=async t=>{await p.addStyleTag({content:'textPath{display:none}'});const r=await medir(p);if(r.problemas.length)ruim.push(`${n} ${t}: ${r.problemas.join('; ')}`);const o=await p.evaluate(()=>[...document.querySelectorAll('#licao:not([hidden]) footer button:not([hidden]),#titulo')].some(e=>{const r=e.getBoundingClientRect();return r.width&&(r.right>innerWidth+1||r.bottom>innerHeight+1||r.left<-1)})||document.documentElement.scrollWidth>innerWidth);if(o)ruim.push(`${n} ${t}: CORTADO`);if(nome=='pc'||nome=='cel')await p.screenshot({path:`p${U}/${nome}${String(n).padStart(2,'0')}.png`});n++};
 const est=()=>p.evaluate(()=>__licao.estado());
 const toca=i=>p.evaluate(i=>{const l=[...document.querySelectorAll('#palco [data-t]')];l[i%l.length]?.dispatchEvent(new MouseEvent('click',{bubbles:true}))},i);
 await p.evaluate(u=>__licao.unidade(u),U);await foto('mapa');
 for(let f=0;f<5;f++){
  await p.locator(`.no[data-t="${f}"]`).click();await p.waitForTimeout(250);
  for(let s=0;s<40;s++){let e=await est();const tit=e.titulo;await p.waitForTimeout(450);if(f==0||s<6)await foto(`f${f+1} ${tit}`);
   let k=0,viuErro=false;while(!(e=await est()).livre&&k<200){await toca(k);await p.waitForTimeout(f==0&&s==0?420:60);
     if(!viuErro&&await p.evaluate(()=>document.querySelector('#pe').className=='nao')){viuErro=true;if(f<2||s<3){await p.waitForTimeout(450);await foto('erro '+tit)}}
     k++;if(f==0&&[2,3,4,5].includes(s)){await p.waitForTimeout(60)}}
   if(!e.livre){console.log(nome,'PRESO',f,s,tit,er);process.exit(1)}
   await p.waitForTimeout(650);await foto(`f${f+1} fim ${tit}`);
   const ult=e.passo==e.total-1;await p.locator('#vai').click();await p.waitForTimeout(100);if(ult)break;}
 }
 await foto('mapa final');console.log(nome,n,'telas; feitas',(await est()).feitas,'erros',er,'\n  '+(ruim.join('\n  ')||'medidas ok'));
}));await b.close();

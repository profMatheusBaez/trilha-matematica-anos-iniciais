// Ciências do 1º ano. Executar: node testes/ciencias1.mjs (não precisa de navegador).
import assert from 'node:assert/strict';
import {carregar,conferir} from './_conteudo.mjs';
const c=carregar(['cie1']), D=c.api.D;
const ids={1:'viv1c nat1c pla1c ond1c cob1c nas1c dom1c uti1c cor1c sen1c qua1c dif1c hig1c mao1c den1c sau1c fru1c sad1c veg1c lav1c mat1c pro1c lix1c reu1c agu1c eco1c sol1c ar1c dno1c per1c rot1c ceu1c sem1c mes1c est1c ont1c'.split(' ')};
for (const nome of Object.keys(c.api.F)) { const html=D.fig(nome); assert.ok(html.includes('<svg')); assert.ok(!/undefined|NaN/.test(html),nome); }
assert.throws(()=>D.fig('figura inexistente'),/Figura ausente/);
const n=conferir(c,'cie',[1],ids);
for (const u of c.specs) for (let l=1;l<=4;l++) for (let i=0;i<30;i++) { const q=u.gen(l); if (q.opts) for (const o of q.opts) assert.ok(o.h.includes('<svg'),`${u.id}: 1º ano precisa de desenho nas respostas`); }
console.log(`Ciências 1º ano: 36 unidades, 180 fases; ${Object.keys(c.api.F).length} figuras; ${n} questões conferidas.`);

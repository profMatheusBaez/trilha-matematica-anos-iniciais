// Ciências do 5º ano. Executar: node testes/ciencias5.mjs (não precisa de navegador).
import assert from 'node:assert/strict';
import {carregar,conferir} from './_conteudo.mjs';
const ids={5:'pro5c cnd5c ima5c fla5c agu5c veg5c eco5c cur5c rrr5c sep5c sol5c ele5c org5c sis5c cir5c car5c dis5c med5c fum5c soc5c ner5c ado5c rep5c psn5c cst5c rot5c fas5c ins5c atm5c pre5c est5c bus5c dan5c cpa5c cad5c pla5c'.split(' ')};
const c=carregar(['cie5']), n=conferir(c,'cie',[5],ids);
for (const fig of ['planta','corpoPartes','sombra','cicloAgua','corpo','circuito']) { const h=c.api.D[fig](); assert.ok(/<button[^>]*data-v=/.test(h),fig); assert.ok(!/<svg[^>]*data-v=/.test(h),fig); }
console.log(`Ciências 5º ano: 36 unidades, 180 fases; ${n} questões conferidas.`);

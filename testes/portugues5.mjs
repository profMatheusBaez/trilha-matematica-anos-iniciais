// Português do 5º ano: currículo, português dos enunciados e jogo sem som. Executar: node testes/portugues5.mjs (não precisa de navegador).
import {carregar,conferir} from './_conteudo.mjs';
const ids={5:'dit5p hia5p dig5p gue5p ton5p ace5p art5p ha5p pon5p sin5p hom5p gjh5p tip5p col5p xch5p sx5p gen5p num5p gra5p sc5p adj5p pat5p gad5p nml5p pes5p pos5p dem5p sob5p mod5p reg5p irr5p ger5p suj5p adv5p prp5p pqe5p'.split(' ')};
const n=conferir(carregar(['por5']),'por',[5],ids);
console.log(`Português 5º ano: 36 unidades, 180 fases; ${n} questões conferidas.`);

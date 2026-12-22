// Português do 4º ano: currículo, português dos enunciados e jogo sem som. Executar: node testes/portugues4.mjs (não precisa de navegador).
import {carregar,conferir} from './_conteudo.mjs';
const ids={4:'dit4p enc4p dig4p ei4p ton4p ace4p art4p mn4p pon4p fal4p vir4p tfr4p gj4p cc4p sz4p rr4p pc4p col4p gen4p num4p gsu4p sin4p gad4p nml4p pre4p pob4p ptr4p lu4p ver4p c1v4p c2v4p am4p suj4p prd4p adv4p pqe4p'.split(' ')};
const n=conferir(carregar(['por4']),'por',[4],ids);
console.log(`Português 4º ano: 36 unidades, 180 fases; ${n} questões conferidas.`);

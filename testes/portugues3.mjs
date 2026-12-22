// Português do 3º ano: currículo, português dos enunciados e jogo sem som. Executar: node testes/portugues3.mjs (não precisa de navegador).
import {carregar,conferir} from './_conteudo.mjs';
const ids={3:'oab3p cls3p ton3p mpb3p env3p enc3p dig3p eio3p pon3p vir3p afn3p exi3p lu3p gue3p h3p xch3p ace3p til3p art3p sz3p pc3p col3p gen3p grn3p sin3p adj3p pro3p sz23p ver3p pre3p pas3p fut3p suj3p rr3p xs3p ao3p'.split(' ')};
const n=conferir(carregar(['por3']),'por',[3],ids);
console.log(`Português 3º ano: 36 unidades, 180 fases; ${n} questões conferidas.`);

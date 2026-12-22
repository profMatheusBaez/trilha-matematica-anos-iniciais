// Português do 1º ano: currículo, português dos enunciados e jogo sem som. Executar: node testes/portugues.mjs (não precisa de navegador).
import {carregar,conferir} from './_conteudo.mjs';
const ids={1:'alf1p vog1p vjn1p ord1p sil1p fb1p fc1p fd1p ff1p fg1p fj1p fl1p fm1p fn1p fp1p fr1p fs1p ft1p fx1p fz1p kwy1p fh1p cc1p qu1p gg1p rr1p ss1p dg1p nas1p til1p al1p sx1p bl1p br1p fra1p pon1p'.split(' ')};
const n=conferir(carregar(['por1']),'por',[1],ids);
console.log(`Português 1º ano: 36 unidades, 180 fases; ${n} questões conferidas.`);

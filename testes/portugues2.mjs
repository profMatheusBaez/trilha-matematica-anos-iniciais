// Português do 2º ano: currículo, português dos enunciados e jogo sem som. Executar: node testes/portugues2.mjs (não precisa de navegador).
import {carregar,conferir} from './_conteudo.mjs';
const ids={2:'abc2p voc2p oab2p nom2p sil2p qnt2p des2p tro2p pb2p cq2p ggu2p rr2p ss2p ce2p sz2p sx2p mn2p til2p lh2p ch2p bl2p br2p al2p ge2p ace2p pto2p fal2p tip2p pc2p gen2p num2p gra2p adj2p sin2p ant2p aca2p'.split(' ')};
const n=conferir(carregar(['por2']),'por',[2],ids);
console.log(`Português 2º ano: 36 unidades, 180 fases; ${n} questões conferidas.`);

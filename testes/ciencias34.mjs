// Ciências do 3º e do 4º ano. Executar: node testes/ciencias34.mjs (não precisa de navegador).
import {carregar,conferir} from './_conteudo.mjs';
const ids={
  3:'vib3c alt3c fon3c ouv3c tra3c esp3c vis3c som3c ani3c inv3c aqt3c utn3c cic3c des3c equ3c car3c par3c rep3c fot3c uso3c for3c ceu3c lua3c ori3c tso3c uss3c rec3c hum3c crp3c res3c dig3c ali3c hig3c ver3c san3c agf3c'.split(' '),
  4:'mis4c aqr4c rev4c est4c cic4c mud4c atm4c ven4c cad4c pcd4c dec4c nut4c mic4c mdo4c pre4c con4c ndu4c pec4c cpt4c uti4c dig4c cir4c res4c uri4c fun4c vit4c org4c sau4c gno4c bus4c lua4c cal4c sol4c slz4c cmb4c ene4c'.split(' ')
};
for (const ano of [3,4]) { const n=conferir(carregar(['cie'+ano]),'cie',[ano],ids); console.log(`Ciências ${ano}º ano: 36 unidades, 180 fases; ${n} questões conferidas.`); }

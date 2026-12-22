// Ciências do 2º ano. Executar: node testes/ciencias2.mjs (não precisa de navegador).
import {carregar,conferir} from './_conteudo.mjs';
const ids={2:'amb2c cui2c ext2c aqs2c cic2c loc2c com2c rev2c uti2c pec2c dom2c car2c par2c nec2c ger2c hpj2c cor2c sen2c exe2c den2c ori2c ind2c vir2c pra2c hig2c cas2c vac2c doe2c aci2c alc2c ant2c usa2c som2c tam2c pos2c cal2c'.split(' ')};
const n=conferir(carregar(['cie2']),'cie',[2],ids);
console.log(`Ciências 2º ano: 36 unidades, 180 fases; ${n} questões conferidas.`);

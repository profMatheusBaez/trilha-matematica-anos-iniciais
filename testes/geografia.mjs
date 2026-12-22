// Geografia, 1º ao 5º ano. Uso: node testes/geotoria.mjs (ou ANO=3 node testes/geotoria.mjs)
import {carregar,conferir} from './_conteudo.mjs';
const ids={
 1:'lad1g fra1g cim1g per1g mor1g cmd1g obj1g ter1g esc1g sal1g con1g cam1g pai1g mud1g pub1g bri1g dno1g cli1g rou1g ali1g pro1g fer1g ond1g lix1g tpt1g via1g mai1g sgr1g sem1g plc1g fai1g pas1g cmu1g qua1g vis1g rot1g',
 2:'ref2g dir2g sal2g obl2g nas2g dia2g rel2g est2g nat2g mud2g sol2g cui2g cam2g prd2g ext2g imp2g bai2g ser2g viz2g mig2g pro2g ond2g sev2g cos2g tpt2g pub2g prt2g ris2g sem2g sin2g ati2g cic2g cmu2g ind2g ant2g map2g',
 3:'urb3g tcc3g liga3g pov3g cul3g fes3g mor3g gra3g vis3g leg3g pla3g tri3g sol3g ros3g ins3g qua3g rio3g uso3g cui3g con3g rel3g veg3g cli3g tra3g lix3g rec3g col3g mod3g tpt3g lig3g lei3g ant3g tip3g mei3g tel3g inf3g',
 4:'geo4g con4g bra4g div4g etn4g her4g mig4g ter4g mun4g cid4g cmp4g ctc4g pod4g ser4g par4g imp4g ros4g qua4g ins4g map4g tpt4g sin4g org4g cmu4g rec4g pai4g rel4g cns4g hid4g cli4g veg4g vez4g agr4g ext4g ind4g com4g',
 5:'sis5g mov5g lin5g pla5g reg5g sig5g viz5g cap5g rel5g cli5g tdc5g mud5g lit5g bac5g ene5g pol5g veg5g agr5g pec5g tec5g cid5g red5g ind5g cmx5g nor5g nox5g cen5g trn5g ne5g sub5g ser5g eco5g se5g sul5g pop5g amb5g'};
for (const a in ids) ids[a]=ids[a].split(' ');
const anos=process.env.ANO?[+process.env.ANO]:[1,2,3,4,5];
for (const a of anos) console.log(`Geografia ${a}º ano: ${conferir(carregar(['geo'+a]),'geo',[a],ids)} questões, sem problemas`);

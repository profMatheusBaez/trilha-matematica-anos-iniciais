// História, 1º ao 5º ano. Uso: node testes/historia.mjs (ou ANO=3 node testes/historia.mjs)
import {carregar,conferir} from './_conteudo.mjs';
const ids={
 1:'vid1h eu1h nom1h lem1h fam1h tip1h fan1h tar1h dia1h ado1h sem1h ani1h amb1h reg1h pap1h aju1h esc1h sal1h hes1h mat1h bri1h brq1h pov1h jun1h pro1h ins1h cas1h cui1h pas1h liv1h mae1h fju1h esf1h fol1h ind1h nat1h',
 2:'lin2h ado2h mem2h doc2h rel2h cal2h est2h med2h fam2h sus2h fon2h gua2h mor2h cmd2h ctr2h end2h esc2h tes2h dir2h gru2h pap2h tra2h amb2h ant2h car2h lob2h ind2h tir2h nbr2h trb2h mae2h fol2h arv2h cri2h idp2h nat2h',
 3:'com3h dvr3h dcr3h fam3h gru3h aco3h fon3h pdv3h pat3h mim3h mar3h nom3h mun3h pub3h dom3h ser3h urb3h dif3h bai3h gra3h pro3h spu3h tcc3h lzr3h esc3h sal3h alu3h ant3h inc3h che3h abo3h amb3h fol3h idp3h rep3h sim3h',
 4:'doc4h fon4h aca4h mar4h nat4h cam4h cid4h ind4h che4h pau4h cap4h gov4h cro4h inc4h cor4h idp4h esc4h qui4h lei4h rep4h des4h rot4h cmu4h fer4h mig4h flx4h imi4h int4h con4h agu4h pin4h trb4h amb4h trn4h dat4h sim4h',
 5:'nav5h ins5h rot5h cro5h ind5h fun5h afr5h rel5h col5h exp5h cap5h inv5h acu5h ban5h our5h rcl5h inc5h cjb5h fre5h idp5h pri5h reg5h seg5h abo5h rep5h rvl5h var5h red5h est5h cid5h con5h pdv5h tmp5h lin5h mem5h pat5h'};
for (const a in ids) ids[a]=ids[a].split(' ');
const anos=process.env.ANO?[+process.env.ANO]:[1,2,3,4,5];
for (const a of anos) console.log(`História ${a}º ano: ${conferir(carregar(['his'+a]),'his',[a],ids)} questões, sem problemas`);

const fs=require('fs');fs.mkdirSync('dist',{recursive:true});
fs.writeFileSync('dist/index.html',fs.readFileSync('src.html','utf8').replace('/*FONTES*/',()=>'/* Nunito, licença OFL */\n'+fs.readFileSync('fontes.css','utf8')).replace('/*DESENHOS*/',()=>fs.readFileSync('desenhos.js','utf8')));

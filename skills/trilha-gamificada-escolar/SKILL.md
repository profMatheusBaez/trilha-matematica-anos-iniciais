---
name: "trilha-gamificada-escolar"
description: "Criar ou revisar uma trilha de aprendizagem gamificada estilo Duolingo para Fundamental II, em qualquer disciplina, seguindo o método, visual e correções do Matheus (FPGA EDU)."
---

# Trilha gamificada escolar (modelo FPGA EDU)

Use esta skill para planejar, construir ou revisar um site/app educacional em trilha (micro-lições estilo Duolingo) para alunos de 11 a 14 anos, em QUALQUER disciplina (matemática, ciências, português, história, robótica...). Tudo aqui veio das correções do Matheus nos projetos FPGA EDU e Ino Academy Web (Arduino Uno estilo Duolingo + Tinkercad). Responda sempre em pt-BR, curto e conversacional.

## 1. Público (assuma sempre)
- Fundamental II, começa do zero. Sabe o nome de algumas coisas, mas não o conceito.
- NÃO gosta de ler. Lê no máximo uma frase curta por tela.
- Usa monitor 23" 1920x1080 no laboratório (tela cheia) e também celular. Tem que funcionar bem nos dois.
- Nunca presuma conhecimento técnico. Explique tudo, em detalhe, mas em doses pequenas.

## 2. Método pedagógico (o coração)
1. **Do conhecido ao conceito, em camadas.** Comece numa situação que o aluno já viveu e desça em zoom até o conceito. O nome técnico aparece só no FIM. Ex.: bit = conversa no WhatsApp → letras → números → sinais no cabo → um vagão só = bit. Nunca pule de uma simulação direto para "isso é X" (fica abstrato).
2. **Um cenário só por sequência.** Os mesmos objetos acompanham a explicação inteira. Não troque de exemplo no meio.
3. **Passo a passo real, simplificado.** Simplificar não é inventar. O que aparece é o que de fato acontece, em ordem, sem erro técnico.
4. **Comparação do dia a dia** quando a ideia é abstrata (lista de chamada, vagões de trem, micro-ondas que só liga com porta fechada E botão pressionado).
5. **Contexto real primeiro, símbolo técnico depois.** Mostre o objeto real funcionando (micro-ondas ligado, prato girando, luz acesa) só nas telas de abertura. Depois faça UMA tela-ponte ("na simulação, cada entrada vira uma chave e o micro-ondas vira um LED"). Os exercícios mantêm o layout técnico geral da disciplina.
6. **Palavra técnica + sentido simples entre parênteses** nas fases iniciais: "bit (menor pedaço de informação)", "entradas (coisas que ele sente)".
7. **Precisão das palavras.** Escolha verbos tecnicamente corretos (ex.: uma porta lógica não "decide", ela "segue uma regra"). Use "botão pressionado", não "apertado". Quando houver dúvida de termo, ofereça 2-3 opções ao professor.
8. **Mostrar, não contar.** A tela mostra o processo acontecendo (letra surgindo, botão brilhando, sinal viajando).
9. **Conta/números:** primeiro o jeito da escola (base 10, "soma decimal"), depois o novo jeito com números pequenos e o equivalente conhecido ao lado. Sempre nomeie qual é qual.
10. **Cumulativo.** Cada conceito se apoia no anterior e prepara o próximo. Mostre um "mapa" do objetivo final acendendo as partes já aprendidas.

## 3. Estrutura da trilha (modelo Duolingo + Ino Academy)
- A trilha é a TELA PRINCIPAL. Home com um card quadrado por módulo (ilustração + cor). Módulos não prontos = "Em breve". Sem menu lateral poluído.
- Uma experiência só: nada de "treino livre" separado.
- Cada módulo = 4 unidades × 5 fases (20 fases). As 5 fases seguem SEMPRE: **Conheça → Faça igual → Varie → Sem ajuda → Desafio**. A ajuda some aos poucos.
  - Quando o conteúdo já vem em missões prontas (ex.: Ino Academy/MIDE, 8 módulos × 5 missões), use 1 missão = 1 unidade de 5 fases. Converta as missões por gerador de dados, não à mão.
  - Dentro do módulo, cada unidade abre quando a anterior termina. Para o professor testar, ele pode liberar tudo.
- Um **esqueleto fixo** repetido em todos os módulos, mostrado como zonas coloridas em toda simulação. No FPGA EDU: ENTRADA: recebe (azul) · REGRA: transforma (roxo) · SAÍDA: mostra (verde). Em outra disciplina, crie o esqueleto equivalente (ex.: Ciências: causa → processo → efeito; Português: palavra → regra → frase) e mantenha o mesmo em tudo.
  - No Ino Academy o Matheus pediu para tirar a barra de chips ENTRADA/ARDUINO/SAÍDA das telas de fase e da home. As zonas ficam só como contorno tracejado colorido dentro da simulação. Pergunte antes de pôr uma legenda de zonas no topo.
- Micro-lição: UMA ação por tela, conceito dado exatamente quando vai ser usado e testado logo em seguida.
- Lição/explicação = cena interativa dentro da trilha, antes da missão.

## 4. Mecânicas de tela (catálogo reutilizável)
- **historia/zoom em passos**: cena ilustrada com selo "passo N de M" e lupa; legenda curta dentro da cena; seta → avança.
- **chat**: situação familiar (ex.: digitar "oi" e enviar), com botão brilhando.
- **conceito**: cartão com figura + nome + frase de até ~15 palavras.
- **toque**: o aluno mexe (chave, botão) e vê o efeito.
- **escolha / simnao**: pergunta + 2 a 4 opções grandes; previsão ANTES do resultado.
- **montar**: ligar peças arrastando/clicando terminal a terminal (inspiração GCompris: só a ideia, nunca o código ou as artes GPL).
- **montagem guiada (estilo Adobe Captivate / Tinkercad)**: uma ação por passo ("Pegue o resistor…", "Fio do GND até…").
  - Mostre "passo N de M", os furos ou pinos-alvo piscando, o resto esmaecido sem blur e a mão fantasma indo do início ao fim.
  - A gaveta de peças mostra o nome, a quantidade e "✓ na placa".
  - No modo livre ("Sem ajuda"), o aluno monta tudo e aperta VERIFICAR. O erro diz qual ligação falta.
  - ESC, o botão direito ou tocar fora soltam a peça ou o fio. Tocar numa peça colocada a remove, mas tocar num pino nunca remove o fio que passa por cima.
- **código por lacunas**: aparece só depois do circuito certo, com cores estilo VS Code (Dark+).
  - Uma lacuna por vez: a atual pisca com brilho e as futuras ficam apagadas. Só avança quando a atual está certa.
  - Uma escolha errada treme e abre um balão com dica. No Desafio, a dica é genérica para não entregar a resposta.
- **simulador**: depois do código, o circuito roda de verdade (VM em JS).
  - Um painel "Mexa aqui" tem botão segurável, slider do potenciômetro e slider da distância.
  - Também tem Monitor Serial, som do buzzer e "Ver o seu código" colorido.
- **conta passo a passo**: uma coluna por vez, destaque amarelo, botões de decisão, balão da regra que some por fase.
- **tabela / mapa / código / simulador avançado** nos módulos finais, sempre com as zonas do esqueleto.
- Feedback no rodapé: "Mandou bem!" + frase + CONTINUAR (verde); erro explica o porquê.
- Itens escondidos ("?") SEMPRE mostram o nome (ex.: luz "varanda" e "quarto"). Toda entrada e saída tem rótulo.

## 5. Regras fixas de interface (correções do Matheus)
- NUNCA modal com blur cobrindo o fundo. Use balões ancorados no elemento real + destaque (contorno tracejado/brilhante, resto esmaecido sem blur) + mão fantasma.
- Dicas de teclas: ← → / ESPAÇO / ENTER aparecem na tela; touch no celular. NUNCA mostre "aperte 1 2 3" ou badges numéricos nas opções (parecem respostas). As teclas podem funcionar em silêncio.
- SEM vidas/corações. COM sons. SEM timer de leitura.
- Sem conteúdo avançado cedo (no FPGA: sem Verilog nos primeiros módulos).
- Sliders de animação com bolinhas clicáveis e swipe no celular.
- Tela cheia instalável (PWA) para iPhone/Android.
- Explique cada elemento da tela em palavras simples (glossário + "O que é isso?").
- O aluno não deve memorizar texto: a interface orienta.
- Balões e cards informativos NUNCA cobrem o pinout, os furos-alvo ou a peça em destaque. Teste as posições (abaixo, acima, laterais, cantos) e escolha a que não colide.
- Zoom da bancada:
  - Uma barra própria embaixo (− / slider / + / ⤢ ver tudo), roda do mouse em volta do cursor e arrastar para mover quando ampliado.
  - Em cada passo guiado, o zoom vai sozinho para a região a ser ligada, com folga para o balão.
  - A barra fica numa faixa própria, sem tapar os pinos.
- Celular (iPhone XR, 414x896, é o caso difícil, porque ligar fio com o dedo é quase impossível sem ajuda):
  - **Ímã**: no passo guiado, um toque a até ~30 px do furo marcado vale como toque nele.
  - **Lupa**: se os furos ficam com menos de ~22 px na tela, o primeiro toque amplia a região. O segundo toque age, e o zoom volta ao de antes.
  - Layout em pé (protoboard em cima, placa embaixo), com gaveta de peças rolável.

## 6. Estilo visual
- Referência MIDE EDU: tema claro, teal #0097a7, fundo #e5f5ff, cards brancos arredondados, ícones de módulo em quadrados coloridos, barra de XP, medalhas, anel de progresso.
- Padrão de slide do professor: faixa teal no topo, título, "O que é / Como funciona / Para que serve", figura do objeto real, rodapé "Exemplo: ...".
- Ilustrações DECENTES e ANIMADAS (SVG no código), didáticas: nada de formas toscas. Ex.: poste com ciclo dia→noite, micro-ondas com luz acesa e prato girando, destaque pulsando no que importa (porta fechada ✓, botão pressionado ✓).
- Cores com significado fixo e consistente (FPGA: 1 = laranja com energia animada, 0 = azul sem energia).
- Texto legível no 23" e no celular; nada sobreposto, cortado ou vazando do quadro.
- **Peças REAIS, nunca desenhos inventados.** Em eletrônica, use a arte do Fritzing (CC-BY-SA, dê crédito) para placas, protoboard e TODOS os sensores e módulos. O Matheus recusa pot ou HC-SR04 "genéricos".
  - Cada pino tem etiqueta. Quando os pinos são colados (passo de 2,54 mm), as etiquetas alternam de altura.
  - A mira do mouse cai exatamente no pino.
  - Fios fazem rota ortogonal pelos corredores, sem atravessar a placa.
- Protoboard: números de 1 em 1 (1 a 30) e letras A a J em cor forte. Os cinza-claro originais são trocados.
- Home: um destaque no topo com a arte real dos objetos (placa + sensores flutuando), um botão "Continuar: <próxima missão>" e a barra "X de N fases".
  - Cada módulo vira um card com a imagem real da peça sobre um fundo na cor do módulo, com uma barra de progresso.
  - No celular, o destaque fica empilhado e os cards ficam em 2 colunas.

## 7. Fluxo de trabalho
1. Para animação ou mecânica NOVA: mostre o plano/fluxograma passo a passo e só construa depois do "pode" do professor.
2. Construa em site estático (HTML/CSS/JS, módulos ES, sem build), repositório GitHub + Pages com deploy a cada push. Conteúdo das lições em arquivos de dados; motor de telas separado; testes automáticos (`npm test`) das respostas.
3. Rode um jogador automático (Playwright) que joga todas as fases no PC 1920x1080 e no celular 390x844 (e 414x896), sem erros de console.
   - Conte também respostas 404, porque imagem com href "undefined" não gera erro de console.
   - Faça uma rodada com toques "tortos" (~12 px fora) para provar que o ímã e a lupa funcionam.
   - Exponha ganchos de teste (ex.: `window.__bancada`, `window.__codigo`) e um script de prints passo a passo (`passos.mjs <id> pc|cel`).
   - A rodada completa demora (~35 min para 40 missões × 2 aparelhos). Rode em segundo plano e acompanhe.
   - Antes do push, faça fetch e rebase, porque o professor também commita no repositório.
4. Tire prints de cada tela e passe pelo **revisor pedagógico** (checklist abaixo) antes de mostrar ao professor. Corrija e revise de novo.
5. Ao entregar: resumo curto + prints. Diga claramente o que foi testado de verdade e o que foi só em software.
6. Quando o professor corrigir algo numa tela, procure o MESMO problema em todos os módulos e corrija tudo junto.

## 8. Checklist do revisor (cada item: passa / ajustar + correção concreta)
Pergunta central: "Um aluno de 12 anos, sem ler muito, consegue dizer o que viu e o que mudou nesta tela?"
1. Começa no conhecido e desce em camadas; nome técnico só no fim.
2. Um cenário só.
3. Passo a passo real, sem erro técnico.
4. Comparação do dia a dia quando abstrato.
5. Explicação dentro da cena, uma frase curta.
6. Termo técnico com sentido simples entre parênteses.
7. Mostra o processo acontecendo.
8. O aluno age e sabe ONDE agir (destaque, mão fantasma).
9. Visual sem bug no PC e no celular; cores e zonas corretas.
10. Toda peça tem nome, inclusive as escondidas.
11. Tela inútil ou "slide de texto" sai ou vira animação.
12. Amarrada ao conceito anterior e ao próximo.
13. Regras fixas: sem blur, sem vidas, com sons, sem timer, sem dica de número, palavras precisas.
Formato: por tela → o que o aluno vê, nota (OK / AJUSTAR / REFAZER), correção em uma frase. No fim, as 3 correções mais importantes.

## 9. Como adaptar para outra disciplina
1. Pergunte (ou proponha) o objetivo final da trilha (o "chefão", como a CPU no FPGA EDU) e a sequência de módulos do simples ao final.
2. Defina o esqueleto fixo de 3 zonas da disciplina e as cores com significado.
3. Para cada conceito, escreva a escada de camadas: situação familiar → zoom → zoom → conceito nomeado.
4. Escolha as mecânicas do catálogo que fazem o aluno AGIR sobre o conceito.
5. Monte 4 unidades × 5 fases por módulo e mostre o mapa ao professor antes de construir.
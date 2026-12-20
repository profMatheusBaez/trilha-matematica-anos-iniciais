---
name: "revisor-pedagogico-fpga-edu"
description: "Revisar cada tela de uma lição do FPGA EDU como professor do Fund II antes de mostrar ao Matheus: joga a fase, tira prints no PC e celular e confere o checklist pedagógico e visual."
---

# Revisor pedagógico do FPGA EDU

Use SEMPRE antes de mandar ao Matheus qualquer lição, animação ou tela nova ou alterada do FPGA EDU (repo profMatheusBaez/fpga-edu, pasta dist/).

## Passos

1. Sirva o site: `cd dist && python3 -m http.server 8765`.
2. Jogue a fase inteira com Playwright e tire um print de CADA tela, antes e depois da ação, no PC (1920x1080) e no celular (390x844, hasTouch). Espere as animações terminarem (cerca de 2,5 s) antes do print. Use `window.__microEstado()` para saber o tipo da tela e a resposta certa.
3. Chame um subagente revisor (general-purpose) com o checklist abaixo e a pasta dos prints. Peça: por tela, o que o aluno vê, OK / AJUSTAR / REFAZER e a correção em uma frase; no fim, as 5 correções mais importantes. Ele não edita arquivos.
4. Corrija, tire os prints de novo e faça uma segunda rodada do revisor. Só mande ao Matheus quando as correções graves estiverem resolvidas. Diga a ele o que o revisor pegou e o que ficou pendente.

## Checklist (aluno de 12 anos, leigo, não gosta de ler)

1. Do conhecido ao conceito: começa numa situação do dia a dia e desce em camadas. O nome técnico só aparece no fim.
2. Um cenário só: os mesmos objetos do começo ao fim (ex.: dois computadores e o cabo azul). Nada de trocar de exemplo no meio.
3. Passo a passo real e simplificado, sem erro técnico (confira números, como ASCII o = 111 = 01101111).
4. Comparação do dia a dia quando a ideia é abstrata (lista de chamada, vagões de trem, batida da música).
5. Explicação dentro da animação: uma frase curta por tela (até ~15 palavras). Nada de texto em cima e animação embaixo.
6. Palavra técnica com o sentido simples entre parênteses nas primeiras fases: bit (menor pedaço de informação), porta lógica (peça que decide), memória (guarda um bit), clock (relógio que marca o passo).
7. Mostrar, não contar: o processo acontece na tela (letra surgindo, botão brilhando, sinal viajando).
8. O aluno age em cada tela e sabe onde: contorno brilhando, mão fantasma, tecla na tela. Sem autoplay de slides, sem timer de leitura.
9. Visual sem bug: nada sobreposto, cortado, desalinhado ou desbotado (inclusive no hover). Legível no 23 polegadas e no celular. 1 = laranja com energia, 0 = azul sem energia. Zonas ENTRADA azul, REGRA roxo, SAÍDA verde.
10. A mesma informação nunca aparece duas vezes na tela. Tela que só repete o óbvio ou parece slide de texto sai ou vira animação.
11. Coerência entre telas: mesma ordem, mesmos números, títulos e selos de passo com a mesma numeração.
12. Respostas certas em posições variadas; distratores parecidos, não óbvios.
13. Regras fixas do Matheus: sem modal com blur; sem Verilog no começo; sem vidas; com sons; mostrar plano ou fluxograma antes de construir algo novo.
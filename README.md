# Trilha de Matemática · Anos iniciais

App de matemática no estilo Duolingo para o **1º ao 5º ano**, alinhado à BNCC. Ele roda no PC do laboratório (monitor 23", 1920×1080) e no celular, em casa. Funciona sem internet depois da primeira visita (PWA).

**Jogar:** abra `index.html` no navegador ou use o link do GitHub Pages do repositório. No topo da tela inicial, escolha o ano.

## O que tem

| Ano | Módulos | Unidades | Fases |
| --- | --- | --- | --- |
| 1º | 9 (números, comparar, até 100, juntar e tirar, padrões, posição, formas, medidas e tempo, dinheiro/chance/gráficos) | 36 | 180 |
| 2º | 10 (até 1000, compor e decompor, cálculo mental, problemas, grupos iguais, sequências, caminhos, formas, medidas, chance e gráficos) | 40 | 200 |
| 3º | 9 (até 10 000, reta, + e −, ×, ÷ e partes, igualdades, localização e figuras, medidas, chance e gráficos) | 36 | 180 |
| 4º | 9 (até 100 000, + e −, ×, ÷, frações e decimais, regularidades, ângulos/simetria/sólidos, medidas, probabilidade) | 36 | 180 |
| 5º | 8 (números grandes, decimais, frações e %, operações, contagem e proporção, plano cartesiano e figuras, área e volume, probabilidade) | 32 | 160 |

Cada módulo tem **4 unidades × 5 fases = 20 fases** (45 módulos, 180 unidades, 900 fases). Cada unidade tem 5 fases: **Conheça → Faça igual → Varie → Sem ajuda → Desafio** (o Desafio tem a corridinha de kart). Dentro de um módulo, cada unidade abre quando a anterior termina.

- A narração usa a voz pt-BR do próprio aparelho. O botão de alto-falante liga e desliga o som; a seta circular repete a fala.
- **Vidas:** 5 corações por fase. Cada erro tira um; quando acabam, a fase recomeça. No "Conheça" não se perde vida. O professor pode desligar as vidas na tela inicial.
- Não tem cronômetro. A questão errada volta duas telas depois, e a fase só termina quando todas forem acertadas.
- A resposta numérica é corrigida sozinha quando o número de dígitos bate (igual à Corrida Matemática). Nos decimais aparece a tecla de vírgula.
- Para testar tudo, ligue o **Modo professor** no fim da tela inicial.

## Como o código está organizado

- `index.html`: motor (trilha, fila, ciclo de resposta, recompensa, progresso) e os módulos 1 a 5 do 1º ano, que têm mecânicas próprias (ligar frutas, separar em caixas, colar de contas...).
- `conteudo/desenhos.js`: todos os desenhos em SVG (relógio, cédulas e moedas, frações, material dourado, malha, plano cartesiano, gráficos, sólidos, balança, dado...).
- `conteudo/extra1.js` a `extra5.js`: unidades que completam cada módulo até 4 unidades.
- `conteudo/ano1.js` a `ano5.js`: cada unidade é um registro `U({ ano, id, title, bncc, intro, gen })`. O gerador `gen(nível)` devolve uma questão de teclado (`t:'conta'`) ou de escolha (`t:'opc'`) para os níveis 1 a 4.

O código segue as 6 camadas da Corrida Matemática: dados da trilha → geradores parametrizados → fila (errou, volta) → ciclo de resposta → recompensa desacoplada → progresso. As mecânicas foram inspiradas no GCompris (só ideias, sem código nem artes GPL).

## Testes

```
npm install
npx playwright install chromium
npm test                  # jogador automático: todas as fases no PC e no celular
ANO=3 npm test            # só um ano
node testes/fuzz.mjs      # gera milhares de questões e confere se estão bem formadas
```

O jogador automático erra de propósito em algumas fases e salva prints em `testes/prints/`.

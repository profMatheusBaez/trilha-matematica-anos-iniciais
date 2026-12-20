# Trilha de Matemática · Anos iniciais

Protótipo de um app de matemática no estilo Duolingo para o 1º e o 2º ano. Ele roda no PC do laboratório (monitor 23", 1920×1080) e no celular, em casa.

**Jogar:** abra `index.html` no navegador ou use o link do GitHub Pages do repositório.

## O que já tem no protótipo (1º ano)

| Módulo | Unidade | Habilidades BNCC | Fases |
| --- | --- | --- | --- |
| 1 | Contar até 10 | EF01MA02 | Conheça → contar tocando (até 5, com mão fantasma) → até 7 espalhadas → até 10 → contar só um tipo de fruta no meio de outras |
| 2 | Tem mais, tem menos, tem igual | EF01MA02, EF01MA03 | Conheça → Faça igual (ligar um a um com a mão fantasma) → Varie → Sem ajuda → Desafio (estimar até 20) |
| 3 | Dezenas e cubinhos | EF01MA04, EF01MA07 | Conheça (10 cubinhos viram uma barrinha) → ler 11 a 19 contando de 10 em 10 → 20 a 59 → 10 a 99 → montar o número com barrinhas e cubinhos, com corrida |
| 3 | Reta numerada | EF01MA04, EF01MA05 | Conheça → seta de 0 a 10 com todos os números → só 0, 5 e 10 → só as pontas (até 100) → tocar onde fica o número, com corrida |
| 3 | Maior ou menor | EF01MA05 | Conheça → 1 a 10 com bolinhas e reta → até 20 com reta → até 99 com pegadinhas (47 e 74) → três números, com corrida |
| 4 | Juntar (+) | EF01MA06, EF01MA08 | Conheça → só +1 com frutas → só +2 no quadro de dez → até +3 só com números → até +5 com mini-corrida de kart |
| 4 | Tirar (−) | EF01MA06, EF01MA08 | Conheça → só −1 com frutas riscadas → só −2 no quadro de dez → até −3 só com números → até −5 com corrida |
| 4 | Amigos do 10 | EF01MA06 | Conheça → completar o quadro de dez (6 a 9) → (1 a 5) → só com números → corrida |

Dentro de um módulo, cada unidade abre quando a anterior termina.

- A narração usa a voz pt-BR do próprio aparelho, porque o aluno do 1º ano ainda não lê.
- Não tem vidas nem cronômetro. A questão errada volta duas telas depois, e a fase só termina quando todas forem acertadas.
- A resposta numérica é corrigida sozinha quando o número de dígitos bate (igual à Corrida Matemática).
- Para ligar as frutas, a criança pode tocar numa e depois na outra, ou arrastar. Um "ímã" aceita toques perto da fruta.
- Para testar tudo, ligue o **Modo professor** no fim da tela inicial.

## Como o código está organizado (`index.html`)

O código segue as 6 camadas da Corrida Matemática:

1. **Trilha (dados):** cada fase é um registro `{tipo, nível, ajuda}`. Nenhuma conta é escrita à mão.
2. **Geradores:** `GEN.cmp` e `GEN.add` criam as questões sem repetir a última.
3. **Fila da fase:** quando a criança erra, a questão volta para a fila.
4. **Ciclo de resposta:** pergunta → resposta → feedback → próxima.
5. **Recompensa desacoplada:** a corrida só escuta os eventos de acerto e erro.
6. **Progresso:** fica salvo no navegador. O modo turma em rede ainda não existe.

As mecânicas foram inspiradas no GCompris (só ideias, sem código nem artes GPL). A estrutura é da Corrida Matemática do SuperTuxKart.

## Teste automático

```
npm install
npx playwright install chromium
npm test
```

Um jogador automático passa as 40 fases no PC (1920×1080) e no celular (390×844), errando de propósito em duas fases. Ele também salva prints em `testes/prints/`.

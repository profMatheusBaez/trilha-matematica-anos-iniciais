# 6º ano · plano detalhado (9 módulos × 4 unidades × 5 fases = 180 fases)

Arquivo a criar: `conteudo/ano6.js` (esqueleto na seção 2 de [00-MOTOR-E-CODIGO.md](00-MOTOR-E-CODIGO.md)).
Livro de referência: **Caderno do Futuro 6º ano (IBEP), "CF6"**, 120 páginas. As páginas citadas são as do PDF que o Matheus tem. Use o livro para o tipo de exercício e a faixa dos números; **não copie** enunciados.

Como ler cada unidade:
- **Livro**: páginas e o que os exercícios pedem (#n = número do exercício na página).
- **Modelo**: unidade já pronta para copiar a estrutura.
- **Conheça**: os passos `intro` (p = tela, s = fala). Escreva exatamente essa ideia, com palavras suas.
- **N1–N4**: o que `gen(l)` devolve em cada nível: tipo (`conta`/`opc`), sorteio, `p`, `eq`/`opts`, `ans`, `ajuda`, `dica`.

---

## Módulo 1 · Sistema de numeração e naturais · cor `#1565c0`

### `snd6` · Sistema de numeração decimal · EF06MA01, EF06MA02
- **Livro** CF6 p.10–13: completar ordens e classes (p10 #11–12), ler números grandes por extenso (p11 #13, #15), valor absoluto e relativo de um algarismo (p12 #16–18), decompor 7 802 = 7 000 + 800 + 2 (p13 #19).
- **Modelo**: `cls5` (extra5.js:31) e `ext5` (extra5.js:21); quadro `D.ordens`.
- **Conheça**:
  1. p "Placar do estádio: 45.218 pessoas" · s "No placar do estádio aparece quarenta e cinco mil, duzentos e dezoito pessoas." · html `<div class="eqbig">45.218</div>`.
  2. p "Cada algarismo vale conforme a casa" · s "O 5 está na casa do milhar: vale cinco mil." · html `D.ordens(45218,5)` com o 5 destacado.
  3. p "Valor relativo = quanto vale na casa" · s "O valor absoluto do 5 é cinco. O valor relativo dele é cinco mil."
- **N1** conta. n = rnd(10 000, 99 999); escolha uma casa k. p "No número 45.218, quanto vale o algarismo 5?" eq `5 vale {?}` ans = valor relativo. ajuda `D.ordens(n,5)` com a coluna em destaque.
- **N2** conta. Decompor: p "Complete: 7.802 = 7.000 + {?} + 2" (número de 4 a 6 algarismos, falta uma parcela). ans natural.
- **N3** opc `txt`. Escrever por extenso: número de 4 a 7 algarismos; 3 opções (certa, troca de "mil" por "milhão", troca de duas casas). Gere com `ext()` ampliado para milhões.
- **N4** opc `txt`. "Qual é o maior?" 3 números de 6 a 7 algarismos com os mesmos dígitos em ordem diferente (p8 #8). ans = o maior.
- **dica** típica: "Conte as casas da direita para a esquerda: unidade, dezena, centena, milhar..."

### `ret6` · Sucessor, antecessor e reta numérica · EF06MA01
- **Livro** CF6 p.4–9: próximo elemento de uma sequência (p4 #1), lacunas em sequências (p5 #2), sucessor e antecessor (p6–7 #4, #6), comparar com > e < (p8 #7–8), completar lacunas na reta (p8 #9), V/F sobre N (p7 #5).
- **Modelo**: `ord5` (extra5.js:27) com `D.retaN`.
- **Conheça**: 1) p "Fila da senha: 128, 129, 130…" s "Na fila do banco, depois da senha 129 vem a 130: é o sucessor." 2) p "Antes de 129 vem 128: antecessor" 3) p "Na reta, quem está à direita é maior" html `D.retaN(120,1,10,-1,'todos')`.
- **N1** conta. p "Qual é o sucessor de 3.999?" (números até 99.999 que viram a casa: x99, x999). ajuda "sucessor = número + 1".
- **N2** conta. Reta: `D.retaN(ini, passo, 10, k, 'pontas')` com passo ∈ {1,10,100,1000}; p "Que número fica na seta? A reta vai de ini a fim, de passo em passo." ans = ini + k·passo.
- **N3** conta. Sequência com regra +n ou ×2 (p4–5): p "Complete a sequência: 7, 14, 21, {?}" (regra mostrada no `ok`).
- **N4** opc `txt`. V ou F sobre N (p7 #5): banco de frases fixas no arquivo, ex.: "Todo número natural tem sucessor" (V), "O zero tem antecessor natural" (F), "O conjunto dos naturais acaba no 1 milhão" (F). Sorteie uma.

### `ope6` · Quatro operações e expressões · EF06MA03
- **Livro** CF6 p.14–36: nomes dos termos (parcela, soma, minuendo, subtraendo, diferença, fatores, produto, dividendo, divisor, quociente, resto; p14 #1, p18 #13, p24 #24, p31 #41), propriedades comutativa/associativa/elemento neutro/distributiva (p15–16 #6–9, p27 #30–32), operação inversa e "letra que falta" (p17 #12, p23 #22), divisão com resto e D = d·q + r (p33 #44–45), expressões com ( ) [ ] { } (p24 #24 o–r, p35 #50), dobro/triplo e linguagem matemática (p29 #36–39).
- **Modelo**: `ver4` (extra4.js:43), `inv4` (ano4.js:161), `pro5` (ano5.js:90).
- **Conheça**: 1) p "Lanche: 3 sucos de R$ 4 e 1 sanduíche de R$ 9" s "Primeiro as vezes, depois a soma: três vezes quatro é doze, mais nove, vinte e um." html `<div class="eqbig">3 × 4 + 9 = 12 + 9 = 21</div>`. 2) p "Ordem: ( ) → [ ] → { }; depois × e ÷; depois + e −". 3) p "Divisão: dividendo = divisor × quociente + resto" html `D.armada` da divisão 17 ÷ 3.
- **N1** conta. Expressão de 2 operações com a ordem marcada: p "Quanto é 5 + 4 × 3?" eq `5 + 4 × 3 = {?}`; ajuda "Primeiro 4 × 3 = 12".
- **N2** opc `txt`. Termo da operação (p14, p18, p24, p31): mostre `28 ÷ 4 = 7` e pergunte "Como se chama o 28?" opções dividendo/divisor/quociente.
- **N3** conta. Expressão com parênteses e colchetes (p35): gere de dentro para fora com naturais pequenos e resultado ≥ 0: `2 × [10 − (3 + 4)] = {?}`.
- **N4** conta. Problema de 2 etapas (dobro/triplo, troco, divisão com resto): "Caio tem 47 figurinhas e cola 6 por página. Quantas páginas completas?" ans = quociente; ou "Qual o dividendo? divisor 7, quociente 8, resto 3" (p33 #45).

### `pot6` · Potências e raiz quadrada exata · EF06MA03
- **Livro** CF6 p.37–45: produto de fatores iguais → potência (p37 #2), quadro base/expoente/potência (p38 #4), calcular potências e potência de 10 (p39 #6), propriedades de mesma base e potência de potência (p40–41 #7–9), ler "cinco ao cubo" (p42 #10), raiz quadrada exata e índice/radicando (p42–43 #12–14), assinale (p44 #16).
- **Modelo**: exemplo `pot6` na seção 1 de `PLANO-6-AO-9.md`; `pct5` para estrutura.
- **Conheça**: 1) p "Uma caixa tem 3 pacotes, cada pacote 3 saquinhos, cada saquinho 3 balas" s "Três vezes três vezes três: vinte e sete balas." html `D.arranjo(3,3)` + `<div class="eqbig">3 × 3 × 3 = 3³ = 27</div>`. 2) p "3³: base 3 (o número que se repete), expoente 3 (quantas vezes)". 3) p "Raiz quadrada: o contrário do quadrado" html `<div class="eqbig">5² = 25 → √25 = 5</div>`.
- **N1** conta. b ∈ [2,5], e ∈ [2,3]. p "Quanto é 4³?" eq `4<sup>3</sup> = {?}`; ajuda "4 × 4 × 4".
- **N2** opc `txt`. "Qual potência é 6 × 6 × 6 × 6?" opções 6⁴, 4⁶, 6 × 4 (o erro comum).
- **N3** conta. √n com n ∈ {4,9,…,225}: p "Quanto é √81?" eq `√81 = {?}`; dica "Que número vezes ele mesmo dá 81?".
- **N4** conta. Propriedade (p40–41): `2⁵ × 2³ = 2^{?}` (ans 8) ou `(3²)³ = 3^{?}`, ou expressão `3² + 4² = {?}`. Alterne.

---

## Módulo 2 · Múltiplos, divisores e primos · cor `#2e7d32`

### `mul6` · Múltiplos e divisores · EF06MA05
- **Livro** CF6 p.46–49: listar os múltiplos (p46 #1), V/F "12 é múltiplo de 4" (p46 #2, p47 #4), listar os divisores (p48 #6), "15 é múltiplo de 5, então 5 é divisor de 15" (p48 #7), V/F de divisores (p48 #8, p49 #9).
- **Modelo**: `mlt4` (ano4.js:153), `dvs4` (extra4.js:89).
- **Conheça**: 1) p "Ônibus a cada 4 minutos: 0, 4, 8, 12…" s "Os horários são os múltiplos de 4." 2) p "Dividir 12 balas em grupos iguais" html `D.grupos(3,4)` s "Doze dá para dividir em grupos de 1, 2, 3, 4, 6 e 12: são os divisores de 12."
- **N1** opc V/F. "24 é múltiplo de 6?" (metade das vezes verdadeiro); ajuda "Divida 24 por 6 e veja se sobra".
- **N2** conta. "Qual é o próximo múltiplo de 7 depois de 63?" eq `63, {?}`.
- **N3** conta. "Quantos divisores tem 18?" n ∈ {6,8,10,12,15,16,18,20,24,30,36}; ajuda lista com lacuna no N1 retry.
- **N4** opc `txt`. "Qual NÃO é divisor de 36?" 4 opções (3 divisores + 1 não).

### `cdv6` · Critérios de divisibilidade · EF06MA04
- **Livro** CF6 p.49–53: completar "é / não é divisível" (p49 #10–11), assinalar com X os divisíveis por 2, 3, 4, 5, 6, 8, 9, 10 (p50–52 #12–19), explicar por quê (p52 #20), "O número 4 125 é divisível por…" (p53 #22–24).
- **Modelo**: `dvs4`.
- **Conheça**: 1) p "Por 2: termina em 0, 2, 4, 6, 8" 2) p "Por 3: some os algarismos" html `<div class="eqbig">417 → 4+1+7 = 12 → divide por 3</div>` 3) p "Por 5: termina em 0 ou 5. Por 10: termina em 0".
- **N1** opc `txt` Sim/Não. Divisor d ∈ {2,5,10}; p "438 é divisível por 2?" ajuda "Olhe o último algarismo".
- **N2** opc Sim/Não. d ∈ {3,9}; ajuda (só retry) mostra a soma dos algarismos.
- **N3** opc `txt`. "Qual destes é divisível por 6?" (6 = 2 e 3 ao mesmo tempo), 3 números de 3 algarismos.
- **N4** opc `txt`. "4.125 é divisível por:" opções "3 e 5", "2 e 5", "5 e 10" — monte pelas regras (p53 #22).

### `pri6` · Números primos e fatoração · EF06MA05
- **Livro** CF6 p.53–57: definição de primo (p53 #25), divisores primos (p54 #26), V/F "o único primo par é 2" (p54 #27), assinalar os primos (p54 #28), decompor em fatores primos em coluna (p56 #29), "o menor primo é…" e "se é primo então…" (p57 #30–32).
- **Modelo**: `cdv6` acima; fatoração em coluna como `D.tabela`.
- **Conheça**: 1) p "7 balas: só dá grupos de 1 ou de 7" s "Sete só tem dois divisores, um e ele mesmo: é primo." 2) p "12 = 2 × 2 × 3" html tabela de divisões sucessivas `12|2, 6|2, 3|3, 1|`.
- **N1** opc Primo/Composto. n ∈ [2, 50].
- **N2** opc `txt`. "Qual destes é primo?" 3 ímpares (um primo, dois compostos como 21, 27, 33, 39, 49, 51).
- **N3** conta. Fatoração em coluna com uma lacuna: `D.tabela(['número','fator'], [[60,2],[30,2],[15,'?'],[5,5],[1,'']])` p "Complete a fatoração de 60" ans 3.
- **N4** conta. "60 = 2² × 3 × {?}" ou "Que número é 2³ × 5?" (ans 40).

### `mmc6` · MMC e MDC · EF06MA06
- **Livro** CF6 p.57–67: mdc por listas de divisores (p57 #33), por divisões sucessivas (p58 #34–35), por fatoração (p62 #36), primos entre si (p63 #37), mmc por listas de múltiplos (p64 #38–39), mmc por fatoração simultânea (p65 #40), problemas.
- **Modelo**: `pro4` (extra4.js:67) para problemas.
- **Conheça**: 1) p "Dois ônibus: um a cada 6 min, outro a cada 8 min. Quando saem juntos de novo?" s "Os múltiplos de 6 e de 8 se encontram no 24: é o MMC." html linhas de múltiplos com o 24 destacado. 2) p "Fitas de 12 cm e 18 cm em pedaços iguais, os maiores possíveis" s "O maior divisor comum é 6: é o MDC."
- **N1** conta. mdc por listas: mostre `D(12) = {1,2,3,4,6,12}` e `D(18) = {...}`; p "Qual é o maior divisor comum de 12 e 18?".
- **N2** conta. mmc por listas de múltiplos de dois números ≤ 12.
- **N3** conta. mmc ou mdc sem listas (números até 60); a palavra MMC/MDC aparece em destaque no `p`.
- **N4** conta. Problema: ônibus/semáforos (MMC) ou fitas/kits (MDC). O `p` diz o contexto em uma frase.

---

## Módulo 3 · Frações · cor `#ef6c00`

### `fre6` · Ideia de fração, tipos e número misto · EF06MA07
- **Livro** CF6 p.68–73: completar a fração da figura (p68 #1–3), pintar a fração (p69 #4), ler frações (p70 #5), própria/imprópria/aparente (p70–71 #6–7), problemas simples (p71 #8), misto ↔ imprópria (p72–73 #10–11).
- **Modelo**: `fra4` (ano4.js:122), `fra5`.
- **Conheça**: 1) p "Pizza em 8 pedaços, comi 3" html `D.pizza(3,8)` s "Comi três oitavos: 3 é o numerador (quantas partes peguei), 8 o denominador (em quantas partes dividi)." 2) p "Própria: menor que 1 inteiro. Imprópria: maior ou igual a 1." 3) p "7/4 = 1 inteiro e 3/4" html duas pizzas.
- **N1** conta. Figura `D.pizza(n,d)` ou `D.barraFr(n,d)`; p "Quantas partes estão pintadas? Escreva a fração" eq `${D.fr('{?}',d)}`.
- **N2** opc `txt`. "Como se lê 5/12?" opções "cinco doze avos", "doze quintos", "cinco doze" (p70 #5).
- **N3** opc Própria/Imprópria/Aparente (p71 #7).
- **N4** conta. Misto → imprópria: `2 ³⁄₄ = {?}/4` (ans 11), ou o contrário pedindo o inteiro.

### `fcm6` · Equivalentes, simplificação e comparação · EF06MA07
- **Livro** CF6 p.73–76: completar equivalentes (p73 #12, p74 #13), simplificar (p74–75 #14–15), > ou < (p75 #16), regra "mesmo numerador/mesmo denominador" (p76 #17).
- **Modelo**: `fra5` N1 e N3.
- **Conheça**: 1) p "1/2 da barra = 2/4 da barra" html `D.barraFr(1,2)` + `D.barraFr(2,4)`. 2) p "Simplificar: dividir em cima e embaixo pelo mesmo número" html `<div class="eqbig">12/18 ÷6 → 2/3</div>`.
- **N1** conta. `3/4 = {?}/12` com barras no `pic`.
- **N2** conta. Simplificar uma vez: `8/12 = {?}/3` (ans 2).
- **N3** conta. Forma irredutível: pede numerador com o denominador final dado (`18/24 = {?}/4`).
- **N4** opc com 2 frações de denominadores diferentes; "Qual é a maior?" (botões com `D.fr`); dica "Deixe com o mesmo denominador".

### `fso6` · Somar e subtrair frações · EF06MA10
- **Livro** CF6 p.76–77: mesmo denominador (p76 #18), denominadores diferentes com mmc (p77 #19); expressões e associar o valor (p79 #23).
- **Modelo**: `fsm5` (extra5.js:62).
- **Conheça**: 1) p "2/8 de pizza + 3/8 = 5/8" html pizzas. 2) p "1/2 + 1/3: troque por sextos" html `<div class="eqbig">3/6 + 2/6 = 5/6</div>` s "Use o MMC dos denominadores: seis."
- **N1** conta. Mesmo denominador, soma ≤ 1: `2/7 + 3/7 = {?}/7`.
- **N2** conta. Subtração de mesmo denominador.
- **N3** conta. Denominadores em que um é múltiplo do outro (2 e 4, 3 e 6, 5 e 10): `1/2 + 1/4 = {?}/4`.
- **N4** conta. Denominadores primos entre si (2 e 3, 3 e 4, 2 e 5): `1/3 + 1/4 = {?}/12`.

### `fqt6` · Fração de quantidade, × e ÷ de frações · EF06MA09
- **Livro** CF6 p.78–86: multiplicar (p78 #20), dividir (p78–79 #21–22), potência de fração (p80 #24), problemas "3/4 de 160", "turma de 40, vieram 7/8" (p82–86 #26–43).
- **Modelo**: `frq4` (extra4.js:77), `fra5` N2.
- **Conheça**: 1) p "Turma de 40 alunos; 3/4 vieram" s "Quarenta dividido por quatro é dez; dez vezes três, trinta." html `D.grupos(4,10)` com 3 grupos pintados. 2) p "Multiplicar frações: em cima × em cima, embaixo × embaixo".
- **N1** conta. `3/4 de 20 = {?}` (total múltiplo do denominador); ajuda "20 ÷ 4 = 5".
- **N2** conta. Multiplicação `2/3 × 4/5 = {?}/15`.
- **N3** conta. Divisão por inversão: `1/2 ÷ 1/4 = {?}`.
- **N4** conta. Problema de 2 frações (p85 #38): "60 balas; 1/3 no 1º dia e 1/4 no 2º. Quantas comidas?".

---

## Módulo 4 · Decimais e porcentagem · cor `#6a1b9a`

### `dec6` · Frações decimais e números decimais · EF06MA01, EF06MA08
- **Livro** CF6 p.87–90: assinalar frações decimais (p87 #1), "2,35 = 2 inteiros e 35 centésimos" (p88 #2), ler decimais (p88 #3), fração decimal ↔ decimal (p89 #4–5), associar (p90 #6), > ou < (p90 #7).
- **Modelo**: `dec5` (ano5.js:32), `cen4` (extra4.js:81).
- **Conheça**: 1) p "R$ 2,35 = 2 reais e 35 centavos" html `D.dinheiro`. 2) p "35 centésimos = 35/100 = 0,35".
- **N1** conta `virgula`. `52/10 = {?}` (ans '5,2').
- **N2** conta. `3,07 = {?}/100` (ans 307).
- **N3** opc `txt`. Leitura: "Como se lê 4,09?" (nove centésimos × nove décimos × noventa centésimos).
- **N4** opc com 3 decimais "Qual é o maior?" usando armadilhas 0,3 / 0,25 / 0,125 (p90 #7).

### `doe6` · Operações com decimais · EF06MA11
- **Livro** CF6 p.91–96: somar e subtrair com vírgula embaixo de vírgula, multiplicar, dividir e × ÷ por 10, 100, 1000.
- **Modelo**: `opd5` (ano5.js:74), `x105` (extra5.js:47).
- **Conheça**: 1) p "Vírgula embaixo de vírgula" html `D.armada(['12,50','3,75'],'+')`. 2) p "× 10: a vírgula anda 1 casa para a direita".
- **N1** conta `virgula`. a + b com 1 casa decimal. ajuda conta armada.
- **N2** conta. a × 10/100/1000 ou a ÷ 10/100 (copie as regras de `x105`; limite a 3 casas).
- **N3** conta. decimal × natural (2,5 × 4), decimal ÷ natural exato (7,5 ÷ 3).
- **N4** conta. Troco e compras: "Comprei 3 cadernos de R$ 7,40. Paguei com R$ 50. Troco?".

### `frd6` · Fração, decimal, porcentagem e dízimas · EF06MA08
- **Livro** CF6 p.97–99: dízimas simples e compostas (p97 #12, p98 #13), fração geratriz (p99 #14–15, use só como opc).
- **Modelo**: `fra5` N4.
- **Conheça**: 1) p "3/4 = 0,75 = 75%" html `D.pizza(3,4)` + eqbig. 2) p "1/3 = 0,333… (não acaba: dízima)".
- **N1** opc `txt`. Fração → decimal (1/2, 1/4, 3/4, 1/5, 2/5, 1/10, 3/10).
- **N2** conta. Decimal → % (`0,35 = {?}%`).
- **N3** opc `txt`. "Qual vira dízima (não acaba)?" 1/3, 2/9, 5/6 × 1/4, 3/8.
- **N4** opc `txt`. "Qual é a fração de 0,555…?" 5/9, 5/10, 55/100.

### `pct6` · Porcentagem de quantidade · EF06MA13
- **Livro**: não tem capítulo no CF6; use a BNCC e o modelo `pct5`.
- **Conheça**: 1) p "10% de 80 = 8 (divide por 10)". 2) p "25% = 1/4; 50% = metade; 75% = 3/4".
- **N1** conta. 10% e 50% de múltiplos de 10.
- **N2** conta. 25% e 75% de múltiplos de 4.
- **N3** conta. x% de y com x ∈ {5,15,20,30,40} e y múltiplo de 20; ajuda "Calcule 10% e depois…".
- **N4** conta. Desconto/acréscimo: "Tênis de R$ 120 com 15% de desconto. Quanto pago?".

---

## Módulo 5 · Proporção e álgebra inicial · cor `#c2185b`

### `prp6` · Partilha em partes iguais e desiguais · EF06MA15
- **Livro** CF6 p.84–86 (frações em problemas de partilha, #40–41).
- **Modelo**: `prp5` (ano5.js:120).
- **Conheça**: p "Dividir 60 figurinhas: Ana fica com o dobro de Léo" html barras 1 parte × 2 partes s "São 3 partes iguais de vinte. Léo fica com vinte, Ana com quarenta."
- **N1** conta. Partes iguais: total ÷ n.
- **N2** conta. Razão 1:2 ou 1:3, pergunta a parte menor (com barras no `pic`).
- **N3** conta. Razão 2:3, pergunta a maior.
- **N4** conta. "Prêmio de R$ 120 dividido na razão de 3 para 5. Quanto recebe quem tem 5 partes?".

### `raz6` · Razão e escala · EF06MA13, EF06MA28
- **Livro**: (no CF7 p.74–76 há velocidade e escala; aqui use só razão simples).
- **Modelo**: `amp5` (ano5.js:157).
- **Conheça**: 1) p "3 meninas para 5 meninos: razão 3 para 5 (3/5)". 2) p "Escala 1 : 100 = 1 cm no papel vale 100 cm (1 m) de verdade".
- **N1** opc `txt`. Escrever a razão de uma figura (bolinhas de duas cores) como fração.
- **N2** conta. Escala 1:100: "3 cm no desenho = {?} m".
- **N3** conta. Escala 1:50 000 em mapa: "2 cm = {?} km" (ans 1).
- **N4** conta. Razão equivalente: "Em cada 4 alunos, 3 usam ônibus. Numa turma de 32, quantos?".

### `igu6` · Igualdade e o valor que falta · EF06MA14
- **Livro** CF6 p.17 #12 ("se x + 4 = 7…"), p.23 #22 (letras em subtrações), p.29–31 #38–40 (linguagem matemática, "um número mais o seu triplo é 20").
- **Modelo**: `equ5` (ano5.js:111), `eqd4` (extra4.js:95), `D.balanca`.
- **Conheça**: 1) p "Balança equilibrada: dos dois lados a mesma massa" html `D.balanca` com ▢+3 = 8. 2) p "Tirei 3 dos dois lados: ▢ = 5".
- **N1** conta. `x + 6 = 15` com balança.
- **N2** conta. `x − 7 = 12` ou `4 × x = 28`.
- **N3** conta. `3 × x + 5 = 20`.
- **N4** conta. Frase → equação: "Um número mais o seu triplo dá 32. Qual é?" ajuda "x + 3x = 32".

### `flx6` · Fluxograma e sequências · EF06MA04, EF06MA34
- **Livro** CF6 p.4–5 (sequências, próximo elemento).
- **Modelo**: `seq` do 1º ano (index.html, RENDER.seq) só como ideia; use `D.tabela`.
- **Conheça**: p "Máquina: entra 5 → × 2 → + 3 → sai 13" html caixas com setas (HTML com `.eqbig`).
- **N1** conta. Máquina de 1 operação.
- **N2** conta. Máquina de 2 operações.
- **N3** conta. Máquina ao contrário: "Saiu 17 da máquina × 2 → + 3. Que número entrou?".
- **N4** conta. Termo de uma sequência de figuras: "Na figura 1 há 4 palitos, na 2 há 7, na 3 há 10. E na figura 6?".

---

## Módulo 6 · Plano cartesiano e figuras planas · cor `#00838f`

### `car6` · Plano cartesiano (1º quadrante) · EF06MA16
- **Livro**: não tem no CF6; BNCC.
- **Modelo**: `car5` (ano5.js:135).
- **Conheça**: 1) p "Batalha naval: coluna e linha" 2) p "(3, 2): 3 para a direita, 2 para cima" html `D.plano(6,[{x:3,y:2,rot:'(3, 2)'}])`.
- **N1** opc `txt`. Coordenadas do ponto vermelho (igual `car5` N1, até 8).
- **N2** opc `mini`. 3 pontos A, B, C; "Qual está em (5, 1)?".
- **N3** opc `txt`. Polígono: 3 vértices marcados, falta o 4º de um retângulo; "Onde fica o 4º vértice?".
- **N4** conta. Distância na horizontal ou vertical entre dois pontos com mesma linha: "De (2, 3) até (7, 3) são quantas unidades?".

### `pol6` · Polígonos: lados, vértices, diagonais, regulares · EF06MA18
- **Livro** CF6 p.101–103: curvas abertas e fechadas, simples e não simples (p101–102 #1–3).
- **Modelo**: `pol5` (ano5.js:146). Desenho novo `D.poligonoReg`.
- **Conheça**: 1) p "Polígono: linha fechada só com segmentos de reta" 2) p "Regular: todos os lados e ângulos iguais".
- **N1** conta. "Quantos lados tem?" com `D.plana`/`D.poligonoReg`.
- **N2** opc `txt`. Nome: triângulo, quadrilátero, pentágono, hexágono, octógono.
- **N3** opc `cenas`. "Qual é polígono?" 3 figuras: uma com lado curvo, uma aberta, uma polígono (p101–102).
- **N4** opc `cenas`. "Qual é regular?" (regular × irregular de mesmo nº de lados).

### `tri6` · Triângulos e quadriláteros · EF06MA19, EF06MA20
- **Livro**: base no CF7 p.101–104; aqui só classificação.
- **Modelo**: `pol5`; desenho novo `D.triangulo`.
- **Conheça**: 1) p "Equilátero: 3 lados iguais; isósceles: 2; escaleno: nenhum" 2) p "Retângulo, acutângulo, obtusângulo (pelo ângulo)" 3) p "Quadriláteros: quadrado, retângulo, losango, paralelogramo, trapézio".
- **N1** opc `txt`. Triângulo com medidas nos lados → equilátero/isósceles/escaleno.
- **N2** opc `txt`. Triângulo com um ângulo marcado → retângulo/acutângulo/obtusângulo.
- **N3** opc `txt`. Quadrilátero desenhado → nome.
- **N4** opc V/F. "Todo quadrado é retângulo" (V), "Todo losango é quadrado" (F)…

### `amp6` · Ampliar e reduzir na malha · EF06MA21
- **Livro**: BNCC.
- **Modelo**: `amp5` (ano5.js:157), `D.malha`.
- **Conheça**: p "Dobro dos lados: o perímetro dobra e a área fica 4 vezes" html duas malhas.
- **N1** conta. Retângulo a×b na malha; "Ampliado 2 vezes, qual o novo lado maior?".
- **N2** conta. Perímetro do ampliado.
- **N3** conta. Área do ampliado (×4).
- **N4** opc `txt`. "Dobrei os lados. A área ficou: o dobro / o triplo / 4 vezes".

---

## Módulo 7 · Ângulos, retas e sólidos · cor `#5d4037`

### `ang6` · Medir e classificar ângulos · EF06MA25, EF06MA27
- **Livro**: (CF7 p.91–97 tem graus e minutos; aqui só graus inteiros).
- **Modelo**: `ang5` (extra5.js:88); desenho novo `D.transferidor`.
- **Conheça**: 1) p "Volta inteira = 360°; meia volta = 180°; canto do caderno = 90°" 2) p "Transferidor: o zero em cima do lado do ângulo".
- **N1** conta. Ler o transferidor em múltiplos de 10.
- **N2** opc `txt`. Agudo/reto/obtuso/raso.
- **N3** conta. Ler em múltiplos de 5.
- **N4** conta. "Um giro de 3/4 de volta são quantos graus?" (90, 180, 270, 360).

### `ret76` · Retas, segmentos, paralelas e perpendiculares · EF06MA22, EF06MA23
- **Livro** CF6 p.103–105: ideia de ponto, reta, plano (p103 #4: "estrelas no céu"), V/F (p103 #5, p104 #7, p105 #10), associar reta/segmento/semirreta (p104 #8).
- **Modelo**: `ang5` (opc com desenho).
- **Conheça**: 1) p "Reta: não tem começo nem fim. Semirreta: tem começo. Segmento: começo e fim" 2) p "Paralelas nunca se encontram (trilhos); perpendiculares formam 90° (esquina)".
- **N1** opc `txt`. Desenho → reta/semirreta/segmento.
- **N2** opc `txt`. Objeto → dá ideia de ponto, reta ou plano (estrela, fio esticado, tampo da mesa).
- **N3** opc `txt`. Par de retas → paralelas/perpendiculares/concorrentes.
- **N4** opc V/F. Frases do tipo "Por dois pontos passa uma única reta".

### `sol6` · Prismas e pirâmides · EF06MA17
- **Livro** CF7 p.111–114 (vértices, arestas, faces; relação de Euler V + F = A + 2).
- **Modelo**: `pri4` (ano4.js:205) e `D.solido`.
- **Conheça**: 1) p "Prisma de base com n lados: n + 2 faces, 3n arestas, 2n vértices". 2) p "Pirâmide: n + 1 faces, 2n arestas, n + 1 vértices".
- **N1** conta. Contar faces de um cubo/paralelepípedo/pirâmide desenhado.
- **N2** conta. Prisma de base n (3 a 8): "Quantas arestas?".
- **N3** conta. Pirâmide de base n: vértices ou arestas.
- **N4** conta. Euler: "Um sólido tem 6 vértices e 10 arestas. Quantas faces?".

### `vis6` · Vistas e planificações · EF06MA17
- **Livro** CF7 p.113 #44 (planificação do cilindro).
- **Modelo**: opc `cenas`; desenhos novos `D.planif` e `D.vistas`.
- **Conheça**: p "Abrir a caixa de leite: planificação" html planificação do cubo.
- **N1** opc `cenas`. "Qual planificação monta o cubo?" (1 certa, 2 erradas).
- **N2** opc `txt`. Planificação → nome do sólido.
- **N3** opc `cenas`. Pilha de cubinhos → vista de cima.
- **N4** opc `cenas`. Vista de frente.

---

## Módulo 8 · Grandezas e medidas · cor `#3949ab`

### `cmp6` · Comprimento, massa e capacidade · EF06MA24
- **Livro** CF6 p.111–119: unidades e abreviaturas (p111 #1–3), converter para metros e entre unidades (p112 #4–6), capacidade kL a mL (p116–117 #14–19), massa kg/g/t (p118–119 #20–23).
- **Modelo**: `cnv5` (ano5.js:168), `med4`.
- **Conheça**: p "km → hm → dam → m → dm → cm → mm: cada passo × 10" html escada de unidades.
- **N1** conta. m ↔ cm, kg ↔ g, L ↔ mL (números inteiros).
- **N2** conta `virgula`. "432 mm = {?} m" (ans '0,432').
- **N3** opc `txt`. Associar abreviatura (kL, dag, hm…) ao nome.
- **N4** conta. Problema: "Uma garrafa tem 1,5 L. Quantos copos de 250 mL?".

### `per6` · Perímetro e área · EF06MA24, EF06MA29
- **Livro** CF6 p.105–110: perímetro de polígonos (p105 #11), comprimento da circunferência (p106 #12), áreas de quadrado, retângulo, losango, trapézio, círculo (p108–109 #13–17).
- **Modelo**: `arp5` (ano5.js:178).
- **Conheça**: 1) p "Perímetro = volta toda (soma dos lados)". 2) p "Área = quantos quadradinhos cobrem" html `D.malha`.
- **N1** conta. Perímetro de um polígono com lados rotulados.
- **N2** conta. Área de retângulo na malha.
- **N3** conta. Área de retângulo/quadrado sem malha (medidas no desenho).
- **N4** conta. Área de triângulo ou trapézio (fórmula na `ajuda`) com resultado inteiro.

### `vol6` · Volume e capacidade · EF06MA24
- **Livro** CF6 p.115–117: unidades de volume m³, dm³, cm³ (p115 #12–13), relação 1 dm³ = 1 L.
- **Modelo**: `vol5` (ano5.js:189) e `cubos()`.
- **Conheça**: p "Volume = comprimento × largura × altura" html `cubos(3,2,2)`.
- **N1** conta. Contar cubinhos (até 30).
- **N2** conta. a × b × c.
- **N3** conta. "1 dm³ = 1 L. Uma caixa de 2 dm × 3 dm × 5 dm cabe quantos litros?".
- **N4** conta. Aquário em cm → litros (÷ 1000, resultado inteiro).

### `tmp6` · Tempo e temperatura · EF06MA24
- **Livro**: BNCC.
- **Modelo**: `tem5` (extra5.js:97), `tmp4` (ano4.js:238).
- **Conheça**: p "1 h = 60 min; 1 min = 60 s" html `D.relogio`.
- **N1** conta. Horas → minutos.
- **N2** conta. Duração entre dois horários (no mesmo dia).
- **N3** conta. Variação de temperatura positiva com `D.termometro` (de 12 °C para 27 °C).
- **N4** conta. "Filme de 2 h 15 min começou às 19 h 50. Termina às 22 h {?} min".

---

## Módulo 9 · Probabilidade e estatística · cor `#558b2f`

### `prb6` · Probabilidade · EF06MA30
- **Modelo**: `prb5` (ano5.js:199), `D.saco`, `D.dado`.
- **Conheça**: p "Probabilidade = casos que quero ÷ casos possíveis" html `D.saco` com 3 vermelhas e 5 azuis.
- **N1** conta. Numerador: "Quantas bolas vermelhas?" eq `P = {?}/8`.
- **N2** conta. Dado: "Chance de sair par" eq `{?}/6`.
- **N3** opc `txt`. Fração ↔ % (1/4 = 25%).
- **N4** opc `txt`. "Qual é mais provável?" dois sacos.

### `tab6` · Tabelas e gráficos de colunas · EF06MA31, EF06MA32
- **Modelo**: `gra5` (ano5.js:208), `D.barras`, `D.tabela`.
- **N1** conta. Ler um valor no gráfico. **N2** conta. Diferença entre duas colunas. **N3** conta. Total. **N4** opc `txt`. "Qual gráfico combina com a tabela?" (`cls:'cenas'`).
- **Conheça**: p "A altura da coluna mostra a quantidade; olhe o eixo do lado".

### `gra6` · Setores e pictogramas · EF06MA32
- **Modelo**: `D.picto`, `D.pizza`; desenho novo `D.setores`.
- **N1** conta. Pictograma: cada ícone vale 5. **N2** opc `txt`. Setor maior. **N3** conta. "O setor é 1/4. Na turma de 40, quantos?". **N4** conta. % do setor.
- **Conheça**: p "Meia pizza = 50%, um quarto = 25%".

### `pes6` · Pesquisa: coletar e organizar · EF06MA33
- **Modelo**: `mod4` (extra4.js:124), `dpl4` (extra4.js:132).
- **N1** conta. Contar votos em tracinhos (IIII). **N2** opc `txt`. Mais votado (moda). **N3** conta. Total de entrevistados. **N4** opc `txt`. "Qual pergunta serve para a pesquisa?" (uma clara, uma ambígua, uma que não mede).
- **Conheça**: p "Perguntar → anotar → contar → mostrar na tabela".

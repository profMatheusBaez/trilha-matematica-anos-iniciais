# 7º ano · plano detalhado (9 módulos × 4 unidades × 5 fases = 180 fases)

Arquivo a criar: `conteudo/ano7.js`. Leia antes [00-MOTOR-E-CODIGO.md](00-MOTOR-E-CODIGO.md).
Livro: **Caderno do Futuro 7º ano (IBEP), "CF7"**, 120 páginas.

**Antes de começar o 7º ano, faça a tecla "−"** (seção 6.1 do guia). Muitas respostas são negativas. Enquanto não existir, use `opc`.
Formato de inteiro na tela: sempre com sinal e parênteses quando vier depois de operação: `(−3) + (+5)`. Use o sinal de menos tipográfico "−" no `p`/`eq`, mas `ans:'-3'` com hífen comum.

---

## Módulo 1 · Múltiplos, potências e porcentagem · cor `#1565c0`

### `mmc7` · MMC e MDC em problemas · EF07MA01
- **Livro**: revisão do CF6 p.57–67 (mdc e mmc).
- **Modelo**: `mmc6` (6º ano).
- **Conheça**: 1) p "Pisca-pisca: luz azul a cada 4 s, vermelha a cada 6 s" s "Elas piscam juntas a cada doze segundos: o MMC de 4 e 6." 2) p "Kits iguais com 24 lápis e 36 borrachas, o maior número de kits" s "O MDC de 24 e 36 é 12."
- **N1** conta. MMC de dois números ≤ 15 (listas de múltiplos na `ajuda`).
- **N2** conta. MDC de dois números ≤ 60.
- **N3** opc `txt`. "Este problema é de MMC ou de MDC?" (frase de encontro no tempo → MMC; dividir em partes iguais maiores → MDC).
- **N4** conta. Problema completo (encontro de ônibus, kits, ladrilhos quadrados no maior tamanho).

### `pct7` · Porcentagem e juro simples · EF07MA02
- **Livro** CF7 p.85–90: fração → porcentagem (p85 #1), porcentagem → razão centesimal (p85 #2–3), problemas (p86 #4), juro simples j = C·i·t/100 (p88–90 #5–13: "R$ 300 a 6% ao ano por 5 anos").
- **Modelo**: `pct5` (ano5.js:59).
- **Conheça**: 1) p "8% = 8/100" 2) p "Juro simples: todo mês rende o mesmo" html `D.tabela(['mês','juro','total'], ...)` com 3 linhas de R$ 1.000 a 2% ao mês.
- **N1** conta. `7% = {?}/100` ou `3/4 = {?}%`.
- **N2** conta. x% de y (x múltiplo de 5).
- **N3** conta. Acréscimo ou desconto: preço final.
- **N4** conta. Juro simples: "R$ 600 a 3% ao mês por 4 meses. Quanto de juro?" (ans 72); C·i·t sempre inteiro.

### `cal7` · Potências e raízes com inteiros · EF07MA04
- **Livro** CF7 p.21–24: potência de inteiro, (−3)² × −3² (p21 #12, p23 #15–16), propriedades com base negativa (p22 #14), raiz quadrada (p24 #17–18).
- **Modelo**: `pot6`.
- **Conheça**: 1) p "(−2)² = (−2) × (−2) = +4" 2) p "(−2)³ = −8: expoente ímpar mantém o sinal" 3) p "Cuidado: −2² = −4 (o expoente é só do 2)".
- **N1** conta. (−b)² com b ∈ [2,9] (positivo).
- **N2** opc `txt` ou conta `menos`. (−b)³.
- **N3** opc `txt`. "Qual é o valor de −3²?" opções −9, 9, −6.
- **N4** conta. `(−2)⁵ × (−2)³ = (−2)^{?}` ou √ de quadrado perfeito ≤ 400.

### `ord7` · Expressões numéricas · EF07MA02, EF07MA04
- **Livro** CF7 p.15 #6, p.20 #11 ("3 − 7 × 3"), p.21 #13.
- **Modelo**: `ope6` N3.
- **Conheça**: p "Ordem: potência e raiz → × e ÷ → + e −; parênteses primeiro" html eqbig com um exemplo resolvido linha a linha.
- **N1** conta. Expressão natural com potência: `2³ + 4 × 3 = {?}`.
- **N2** conta. Com parênteses e raiz.
- **N3** conta `menos`. Com inteiros: `3 − 7 × 3 = {?}` (ans −18).
- **N4** conta `menos`. Com [ ] e potência de negativo.

---

## Módulo 2 · Números inteiros · cor `#2e7d32`

### `int7` · Inteiros no dia a dia e na reta · EF07MA03
- **Livro** CF7 p.4–8: ler números negativos (p4 #2), temperaturas abaixo de zero (p4 #3), saldo bancário e extrato (p5 #4–5), altímetro e andares de subsolo (p5 #6–7), gols marcados e sofridos (p6 #8), "abaixo do nível do mar" (p6 #9), reta com letras A, B, C, D (p8 #14).
- **Modelo**: `ord5` (extra5.js:27) com `D.retaN(-5,1,10,k)`, e `D.termometro`.
- **Conheça**: 1) p "Termômetro: 3 graus abaixo de zero = −3 °C" html `D.termometro(-3)` 2) p "Saldo: deve R$ 20 = −20" 3) p "Na reta, à esquerda do zero ficam os negativos" html `D.retaN(-5,1,10,-1,'todos')`.
- **N1** opc `txt`. Situação → número: "8 °C abaixo de zero" → −8 / +8 / 8 − 0.
- **N2** conta `menos`. Termômetro: "Qual é a temperatura?" com `D.termometro(t)` t ∈ [−10, 10].
- **N3** conta `menos`. Reta: seta em posição k de `D.retaN(-6,1,12,k)`.
- **N4** conta `menos`. Extrato: "Saldo de R$ 50, gastei R$ 80. Saldo agora?" (ans −30).

### `cmp7` · Comparar, oposto e módulo · EF07MA03
- **Livro** CF7 p.7–11: comparar na reta (p7 #13), sucessor e antecessor de negativos (p8 #16), oposto/simétrico (p9 #17–20), consecutivos (p10 #23–25), módulo |−3| = 3 (p10 #26), eliminar parênteses −(−3) (p11 #27–29).
- **Modelo**: opc `txt` como `fra5` N3.
- **Conheça**: 1) p "−8 °C é mais frio que −2 °C: −8 < −2" 2) p "Oposto de 5 é −5 (mesma distância do zero)" 3) p "Módulo = distância até o zero: |−7| = 7".
- **N1** opc `txt`. "Qual é maior: −3 ou −7?".
- **N2** conta. Módulo: `|−12| = {?}`.
- **N3** conta `menos`. Oposto, sucessor ou antecessor: "Antecessor de −5" (ans −6).
- **N4** opc `txt`. Ordenar 3 inteiros: "Qual está em ordem crescente?" 3 listas.

### `soi7` · Adição e subtração de inteiros · EF07MA04
- **Livro** CF7 p.12–15: sinais iguais (p12 #1), sinais diferentes (p13 #2), mais de dois números (p13 #3), subtração = somar o oposto (p14 #4–5), expressões (p15 #6).
- **Modelo**: `ord5` com setas na reta (desenhe a seta de ida no `pic`).
- **Conheça**: 1) p "Elevador: estou no −2 e subo 5 andares → +3" html reta com seta. 2) p "Sinais iguais: soma e repete o sinal. Diferentes: subtrai e fica o sinal do maior". 3) p "Subtrair = somar o oposto: 3 − (−4) = 3 + 4".
- **N1** conta `menos`. (−a) + (−b), a, b ≤ 9, com reta no `pic`.
- **N2** conta `menos`. (+a) + (−b) e (−a) + (+b).
- **N3** conta `menos`. Subtração com parênteses: (−3) − (−8).
- **N4** conta `menos`. 3 parcelas, ou problema de saldo/temperatura.

### `mui7` · Multiplicação e divisão de inteiros · EF07MA04
- **Livro** CF7 p.16–20: multiplicações (p16–17 #7–8), distributiva com negativos (p18 #9), divisões (p19 #10), expressões (p20 #11).
- **Modelo**: `cal7`.
- **Conheça**: 1) p "Sinais iguais → resultado +; diferentes → resultado −" html tabela de sinais `D.tabela(['×','+','−'],[['+','+','−'],['−','−','+']])` 2) p "Na divisão vale a mesma regra".
- **N1** opc `txt`. "Qual é o sinal de (−4) × (+6)?" + / −.
- **N2** conta `menos`. Multiplicação com fatores até 12.
- **N3** conta `menos`. Divisão exata.
- **N4** conta `menos`. 3 fatores ou distributiva `(−3) × (8 + 4)`.

---

## Módulo 3 · Números racionais · cor `#ef6c00`

### `rac7` · Racionais na reta · EF07MA10
- **Livro** CF7 p.25: Q contém N e Z; frações e decimais negativos na reta.
- **Modelo**: `fre5` (extra5.js:58).
- **Conheça**: p "Entre 0 e 1 há infinitos números: 0,5; 1/4; 0,75…" html `D.retaN(-2,0.5,8,-1,'todos',v=>decS(v))`.
- **N1** opc `mini`. Reta com A, B, C; "Qual letra é −1,5?".
- **N2** conta `virgula` `menos`. Seta na reta de meio em meio.
- **N3** opc `txt`. Fração negativa ↔ decimal (−3/4 = −0,75).
- **N4** opc `txt`. "Qual número está entre −1 e −2?" (−1,5 / −0,5 / −2,5).

### `orr7` · Comparar e ordenar racionais · EF07MA10
- **Livro** CF7 p.25–28 (sinais e comparação).
- **N1** opc `txt`. Maior entre dois decimais negativos. **N2** opc. Maior entre fração e decimal (−1/2 e −0,4). **N3** opc. Ordem crescente de 3. **N4** opc V/F "−0,3 > −0,25".
- **Conheça**: p "Entre negativos, maior é o mais perto do zero".
- **Modelo**: `cmp7`.

### `opr7` · Operações com racionais · EF07MA11, EF07MA12
- **Livro** CF7 p.26–37: somar frações com sinal e simplificar (p26 #1–2), somar decimais (p27 #3), quadro de sinais (p28 #4), multiplicar decimais (p30 #6), expressões (p31–32 #7–8), potência de fração e expoente negativo (p33–35 #9–10), raiz de decimal √0,0169 (p36 #11), expressões (p36–37 #12–13).
- **Modelo**: `fso6`, `doe6`.
- **Conheça**: 1) p "−1/2 + 3/4 = −2/4 + 3/4 = 1/4" 2) p "(2/3)² = 4/9" 3) p "√0,25 = 0,5".
- **N1** conta. Fração com sinal, mesmo denominador, resultado positivo: `−2/7 + 5/7 = {?}/7`.
- **N2** conta `virgula` `menos`. Decimais: 1,2 − 3,5.
- **N3** conta. Potência de fração: `(3/4)² = {?}/16`.
- **N4** conta `virgula`. √ de decimal (0,04; 0,09; 0,16; 0,25; 0,36; 0,49; 0,64; 0,81; 1,21; 1,44).

### `fop7` · Fração como razão e como operador · EF07MA08, EF07MA09
- **Livro** CF7 p.74–76: razão, velocidade média 250 km em 5 h (p74 #1–2), densidade demográfica (p75 #3–4), escala (p75–76 #5–7).
- **Modelo**: `raz6`.
- **Conheça**: 1) p "Velocidade média = distância ÷ tempo: 240 km em 3 h = 80 km/h" 2) p "Densidade = habitantes ÷ área" 3) p "Escala 1 : 200".
- **N1** conta. Velocidade média (resultado inteiro).
- **N2** conta. Densidade (hab/km², inteiro).
- **N3** conta. Escala: "10 m reais estão em 5 cm no desenho. Escala 1 : {?}" (ans 200).
- **N4** conta. Miniatura 1:50: "carrinho de 8 cm; carro real tem {?} cm".

---

## Módulo 4 · Linguagem algébrica · cor `#6a1b9a`

### `exp7` · Valor numérico · EF07MA13
- **Livro** CF6 p.29 #36 ("o quádruplo de c é 4c"); CF8 p.12 (valor numérico; aqui só com 1 letra).
- **Conheça**: p "3x + 2 quando x = 5: troque o x por 5 → 17".
- **N1** conta. `2x + 1` para x natural. **N2** conta. `x² + 1`. **N3** conta `menos`. x negativo em `3x − 4`. **N4** conta. Duas letras `a + 2b`.
- **Modelo**: `equ5`.

### `seq7` · Sequências e termo geral · EF07MA14, EF07MA15
- **Livro** CF6 p.4–5.
- **Conheça**: p "Figuras de palitos: 4, 7, 10… → 3n + 1" html sequência de quadradinhos (`D.malha` em 3 tamanhos).
- **N1** conta. Próximo termo. **N2** conta. 10º termo de uma sequência aritmética. **N3** opc `txt`. "Qual fórmula gera 5, 8, 11…?" (3n + 2 / n + 3 / 5n). **N4** opc `txt`. Sequência recursiva × não recursiva.

### `equ7` · Expressões equivalentes · EF07MA16
- **Livro** CF6 p.27 #32 (distributiva).
- **Conheça**: p "2(x + 3) = 2x + 6" html retângulo 2 × (x + 3) dividido em 2x e 6.
- **N1** opc `txt`. "Qual é igual a 3(x + 2)?" 3x + 6 / 3x + 2 / x + 6. **N2** opc. Reduzir termos semelhantes: `4x + 2x − x`. **N3** conta. "5x + 3x = {?}x". **N4** opc. "Qual NÃO é equivalente a 2x + 4?".

### `var7` · Traduzir frases para a matemática · EF07MA13
- **Livro** CF6 p.29 #37–38 ("passe da linguagem comum para a matemática"), CF7 p.49–55 (problemas).
- **Conheça**: p "O dobro de um número mais 5 → 2x + 5".
- **N1** opc `txt`. Frase → expressão (dobro, triplo, metade, sucessor). **N2** opc. Expressão → frase. **N3** opc. Frase com 2 operações ("o triplo de um número menos 4"). **N4** opc. Problema → equação ("a soma de dois consecutivos é 25" → x + x + 1 = 25).

---

## Módulo 5 · Equações do 1º grau · cor `#c2185b`

### `eq17` · Equação na balança · EF07MA18
- **Livro** CF7 p.39–40: x − 2 = 10 (p39 #1), x/2 = 5 (p40 #3).
- **Modelo**: `igu6`, `D.balanca`.
- **Conheça**: 1) p "Balança equilibrada = igualdade" 2) p "O que faço de um lado faço do outro: x + 7 = 15 → x = 8".
- **N1** conta. x + a = b com balança. **N2** conta. x − a = b. **N3** conta. a·x = b. **N4** conta. x / a = b.

### `eq27` · Equações em duas etapas · EF07MA18
- **Livro** CF7 p.41–48: 7x + 5 = 68 − 2x (p41 #4), 8x − 16 = 6x − 10 (p45 #6), 10 + 8x = 50 (p48 #7).
- **Conheça**: p "3x − 4 = 11 → 3x = 15 → x = 5" (cada passo numa linha).
- **N1** conta. ax + b = c (natural). ajuda "Tire b dos dois lados". **N2** conta. ax − b = c. **N3** conta. x nos dois lados: ax + b = cx + d. **N4** conta `menos`. Solução negativa ou com parênteses 2(x + 3) = 14.

### `eq37` · Problemas com equação · EF07MA18
- **Livro** CF7 p.49–55: "subtraindo 32 de um número dá 18" (p49), dobro + 10 = 20, consecutivos com soma 25 (p50 #16), dividir 104 em duas partes (p51 #18), idade do pai = 4 × filho, soma 55 (p52 #27), área do retângulo (p54 #35), "um número mais sua metade = 12" (p54 #32).
- **Conheça**: p "Pai + filho = 55 anos; pai = 4 × filho → x + 4x = 55 → x = 11".
- **N1** conta. "Um número mais 20 dá 37". **N2** conta. "O dobro de um número mais 3 dá 17". **N3** conta. Consecutivos/partes. **N4** conta. Idades ou área. A equação aparece na `ajuda`.

### `prp7` · Regra de três · EF07MA17
- **Livro** CF7 p.76–84: proporções e "valor de x" (p76–78 #9–10), regra de três simples direta (4 m de tecido custam R$ 18; p80 #2–3) e inversa (velocidade × tempo; p80 #1, p81 #5), composta (p82–84, opcional no N4).
- **Modelo**: `rec5` (extra5.js:78).
- **Conheça**: 1) p "Mais tecido, mais caro: direta" html `D.tabela(['metros','R$'],[[4,18],[12,'?']])` 2) p "Mais velocidade, menos tempo: inversa".
- **N1** conta. Proporção `2/5 = 6/{?}`. **N2** conta. Direta. **N3** opc `txt`. "Direta ou inversa?". **N4** conta. Inversa (operários × dias).

---

## Módulo 6 · Transformações e polígonos · cor `#00838f`

### `sim7` · Simetria: reflexão, rotação, translação · EF07MA19–21
- **Modelo**: `sim4` (ano4.js:190), `D.malha`.
- **Conheça**: p "Espelho: reflexão. Girar: rotação. Deslizar: translação".
- **N1** opc `txt`. Qual transformação? **N2** opc `cenas`. Qual é o reflexo? **N3** opc `cenas`. Rotação de 90°. **N4** conta. "A figura andou quantas casas para a direita?".

### `cpl7` · Transformações no plano cartesiano · EF07MA19, EF07MA20
- **Modelo**: desenho novo `D.planoZ`.
- **Conheça**: p "Multiplicar x por −1: reflexão no eixo vertical".
- **N1** opc `txt`. Coordenadas com negativos. **N2** opc `txt`. Ponto refletido no eixo x. **N3** opc. Multiplicar por 2 (ampliação). **N4** opc. Transladar (+3, −2).

### `ain7` · Soma dos ângulos internos · EF07MA27
- **Livro** CF7 p.101–104: triângulos (p102 #30: valor de x), quadriláteros (p104 #32).
- **Modelo**: desenho novo `D.triangulo`.
- **Conheça**: 1) p "Recorte os 3 cantos de um triângulo: juntos formam 180°" 2) p "Polígono de n lados: (n − 2) × 180°".
- **N1** conta. Triângulo com 2 ângulos: o 3º. **N2** conta. Quadrilátero com 3 ângulos. **N3** conta. Soma para n = 5 a 10. **N4** conta. Ângulo interno do regular (360/n inteiro).

### `pre7` · Polígonos regulares e mosaicos · EF07MA27, EF07MA28
- **Conheça**: p "Hexágonos encaixam sem buraco: 3 × 120° = 360°".
- **N1** conta. Ângulo interno do regular (3, 4, 6). **N2** opc `txt`. "Quantos cabem em volta de um ponto?". **N3** opc `txt`. "Este polígono forma mosaico sozinho?". **N4** conta. Ângulo externo (360/n).

---

## Módulo 7 · Ângulos, triângulos e circunferência · cor `#5d4037`

### `ang7` · Ângulos: graus e minutos, complemento e suplemento · EF07MA23
- **Livro** CF7 p.91–100: representar e ler graus (p91 #1), 1° = 60' (p91 #2–4), somar/subtrair/multiplicar/dividir ângulos (p93–95 #5–7), reto/agudo/obtuso (p96 #8), complementares e suplementares (p97–98 #9–11), problemas "um ângulo mais seu complemento…" (p99–100 #12–26).
- **Modelo**: `ang5`, `angS`.
- **Conheça**: 1) p "1 grau = 60 minutos (como a hora)" 2) p "Complementares somam 90°; suplementares somam 180°".
- **N1** conta. Complemento de g.
- **N2** conta. Suplemento de g.
- **N3** conta. Graus e minutos: `15° 40' + 20° 30' = 36° {?}'` (ans 10).
- **N4** conta. Problema: "Um ângulo e o seu dobro são complementares. Qual é o ângulo?".

### `tri7` · Triângulos: classificação, existência e soma · EF07MA24, EF07MA25
- **Livro** CF7 p.101–102: classificar quanto aos lados (p101 #27) e ângulos (p101 #28), valor de x (p102 #30).
- **Conheça**: 1) p "Com palitos de 2, 3 e 9 cm não fecha: cada lado menor que a soma dos outros dois" 2) p "Triângulo é rígido (não entorta), por isso está nas pontes".
- **N1** opc `txt`. Lados → classificação. **N2** opc Sim/Não. "Forma triângulo?". **N3** conta. 3º ângulo. **N4** conta. Triângulo isósceles: ângulo do topo dado, base?

### `cir7` · Circunferência: elementos e comprimento · EF07MA22, EF07MA33
- **Livro** CF7 p.105–108: raio (p105 #33), cálculos (p106 #34–35), valor de x (p107 #36), ângulos (p108 #37).
- **Modelo**: desenho novo `D.circulo`.
- **Conheça**: 1) p "Raio: do centro à borda; diâmetro = 2 raios" 2) p "Volta da roda: C = 2 × 3,14 × r".
- **N1** opc `txt`. Elemento destacado → raio/diâmetro/corda. **N2** conta. Diâmetro ↔ raio. **N3** conta `virgula`. C = 2·3,14·r, r ∈ [1,10] (ans com 2 casas). **N4** conta. "Roda de raio 30 cm deu 10 voltas. Andou quantos cm?" (use π = 3).

### `alg7` · Construções passo a passo · EF07MA26
- **Conheça**: p "Para construir um triângulo de lados 5, 4 e 3: régua → compasso → compasso → ligar".
- **N1–N4** opc `txt`. "Qual é o próximo passo?" mostrando os passos já feitos como lista. Níveis aumentam o número de passos (3 → 6).

---

## Módulo 8 · Área e volume · cor `#3949ab`

### `are7` · Área de triângulo, paralelogramo e trapézio · EF07MA31, EF07MA32
- **Livro** CF6 p.108–109 (fórmulas).
- **Modelo**: `per6`.
- **Conheça**: 1) p "Paralelogramo = retângulo deitado: base × altura" 2) p "Triângulo = metade do paralelogramo" 3) p "Trapézio = (base maior + base menor) × altura ÷ 2".
- **N1** conta. Paralelogramo. **N2** conta. Triângulo (resultado inteiro). **N3** conta. Trapézio. **N4** conta. Achar a altura dada a área.

### `ar27` · Área por decomposição · EF07MA31, EF07MA32
- **Modelo**: `D.malha` com células pintadas em forma de L ou casa.
- **N1** conta. Contar quadradinhos. **N2** conta. Figura em L (2 retângulos). **N3** conta. Retângulo menos um buraco. **N4** conta. Figura com meio quadradinho (triângulos na malha).

### `vol7` · Volume e capacidade · EF07MA30
- **Livro** CF7 p.111–114 (sólidos), CF6 p.115–117.
- **Modelo**: `vol6`.
- **N1** conta. Bloco a×b×c. **N2** conta. Cubo de aresta a. **N3** conta. dm³ → L. **N4** conta. "Caixa d'água de 2 m × 1 m × 1 m: quantos litros?".

### `med7` · Medidas em situações reais · EF07MA29
- **Livro** CF6 p.111–119 (conversões).
- **N1** conta. Conversão de comprimento. **N2** conta. Massa. **N3** conta. Capacidade. **N4** conta. Problema com 2 unidades ("3 km e 250 m são quantos metros?").

---

## Módulo 9 · Estatística e probabilidade · cor `#558b2f`

### `prb7` · Frequência e probabilidade · EF07MA34
- **Modelo**: `prb6`.
- **Conheça**: p "Joguei a moeda 20 vezes: 12 caras. Frequência 12/20; a chance teórica é 1/2".
- **N1** conta. Frequência em tabela. **N2** conta. Probabilidade em dado. **N3** opc `txt`. Frequência relativa em %. **N4** opc `txt`. "Com mais jogadas, a frequência fica perto de…".

### `med97` · Média e amplitude · EF07MA35
- **Modelo**: `gra5` N4 (média, ano5.js:215).
- **Conheça**: p "Média: some tudo e divida pela quantidade. Amplitude: maior − menor".
- **N1** conta. Média de 3 números (inteira). **N2** conta. Média de 5. **N3** conta. Amplitude. **N4** conta. "Média de 4 provas é 7. Três notas: 6, 8, 7. Qual a 4ª?".

### `gra7` · Gráfico de setores · EF07MA37
- **Modelo**: `gra6`, `D.setores`.
- **N1** opc `txt`. Maior setor. **N2** conta. % de um setor. **N3** conta. Quantas pessoas são 25% de 80. **N4** conta. Ângulo do setor (25% = 90°).

### `pes7` · Pesquisa amostral · EF07MA36
- **Modelo**: `pes6`.
- **N1** opc `txt`. População × amostra. **N2** opc. Amostra boa ou ruim (só amigos × sorteio). **N3** conta. Total na tabela de frequência. **N4** opc. Melhor gráfico para os dados.

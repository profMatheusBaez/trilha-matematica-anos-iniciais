# 8º ano · plano detalhado (9 módulos × 4 unidades × 5 fases = 180 fases)

Arquivo a criar: `conteudo/ano8.js`. Leia antes [00-MOTOR-E-CODIGO.md](00-MOTOR-E-CODIGO.md). Precisa da tecla "−" (seção 6.1).
Livro: **Caderno do Futuro 8º ano (IBEP), "CF8"**, 104 páginas.

Álgebra na tela: escreva expoente com `<sup>` (`x<sup>2</sup>`), nunca "x2". Respostas algébricas (polinômios) vão em `opc` com 3 alternativas: a certa e dois erros típicos (esquecer o 2ab, errar o sinal, somar expoentes errado). Respostas numéricas vão em `conta`.

---

## Módulo 1 · Potências, raízes e números reais · cor `#1565c0`

### `not8` · Notação científica · EF08MA01
- **Livro**: não tem; BNCC.
- **Modelo**: `x105` (extra5.js:47).
- **Conheça**: 1) p "Distância da Terra ao Sol: 150.000.000 km = 1,5 × 10⁸ km" 2) p "Número entre 1 e 10 vezes uma potência de 10".
- **N1** conta. `3 × 10⁴ = {?}` (ans 30000).
- **N2** conta. Expoente: `45.000 = 4,5 × 10^{?}`.
- **N3** opc `txt`. "Qual está em notação científica?" (2,3 × 10⁵ / 23 × 10⁴ / 0,23 × 10⁶).
- **N4** opc `txt`. Número pequeno: 0,0007 = 7 × 10⁻⁴ (opções com expoentes −3, −4, 4).

### `pot8` · Propriedades das potências · EF08MA01
- **Livro** CF8 p.7–10: assinalar a propriedade aplicada (p7–8 #1–4), distributiva (p8 #5), propriedades com letras (p9 #6: (3²)⁵ = 3¹⁰), escrever como potência (p10 #7).
- **Modelo**: `pot6` N4.
- **Conheça**: 1) p "Mesma base, multiplicando: soma os expoentes" 2) p "Dividindo: subtrai" 3) p "Potência de potência: multiplica" 4) p "a⁻² = 1/a²".
- **N1** conta. `5³ × 5⁴ = 5^{?}`. **N2** conta. Divisão `7⁸ ÷ 7³ = 7^{?}`. **N3** conta. `(2³)⁴ = 2^{?}`. **N4** conta. `2⁻³ = 1/{?}` (ans 8).

### `rai8` · Raízes e expoente fracionário · EF08MA02
- **Livro** CF8 p.11 #8 (escrever potência de expoente fracionário como radical).
- **Conheça**: 1) p "∛8 = 2 porque 2³ = 8" 2) p "9^(1/2) = √9".
- **N1** conta. √ de quadrado perfeito até 400. **N2** conta. ∛ de cubo perfeito (8, 27, 64, 125, 216, 1000). **N3** opc `txt`. "5^(1/3) é igual a…" ∛5 / √5 / 5/3. **N4** opc `txt`. "Entre quais inteiros fica √50?" 7 e 8 / 6 e 7 / 49 e 51.

### `dzp8` · Racionais, irracionais e dízimas · EF08MA05
- **Livro** CF8 p.4–6: associar símbolos N Z Q I R (p5 #1), escrever Q ou I (p5 #3), assinalar os não racionais (p6 #4), V/F (p6 #5), colocar no diagrama (p6 #6); fração geratriz (CF6 p.99 #14–15).
- **Conheça**: 1) p "Racional = pode ser fração; 0,333… = 1/3" 2) p "√2 = 1,41421… nunca repete: irracional".
- **N1** opc Racional/Irracional (√4, √5, 0,25, π, 2/3, 0,121212…). **N2** opc `txt`. Geratriz de dízima simples (0,4444… = 4/9). **N3** conta. `0,272727… = {?}/99`. **N4** opc `txt`. Conjunto: "−3 pertence a qual conjunto menor?" N / Z / Q.

---

## Módulo 2 · Contagem e porcentagem · cor `#2e7d32`

### `prc8` · Princípio multiplicativo · EF08MA03
- **Modelo**: `cnt5` (ano5.js:103), `cmb4` (ano4.js:84), `D.arranjo`.
- **Conheça**: p "3 camisetas e 4 bermudas = 3 × 4 = 12 jeitos de se vestir" html `D.arranjo(3,4)`.
- **N1** conta. 2 escolhas. **N2** conta. 3 escolhas (lanche, suco, sobremesa). **N3** conta. Senha de 3 dígitos com algarismos 1–5 que podem repetir (5³). **N4** conta. Sem repetir (5 × 4 × 3).

### `pct8` · Porcentagens sucessivas · EF08MA04
- **Livro** CF7 p.85–86 (porcentagem).
- **Modelo**: `pct7`.
- **Conheça**: p "Aumento de 10% e depois desconto de 10% NÃO volta ao preço" html 100 → 110 → 99.
- **N1** conta. Aumento de x% (preço final). **N2** conta. Dois aumentos seguidos. **N3** opc `txt`. "Volta ao preço?" Sim/Não/Fica menor. **N4** conta. "Fator 1,2 = aumento de {?}%".

### `juc8` · Juros simples × compostos · EF08MA04
- **Livro** CF7 p.88–90 (juros simples, j = C·i·t/100).
- **Conheça**: p "Composto: o juro do mês entra na conta e rende também" html tabela 3 meses de R$ 1.000 a 10%.
- **N1** conta. Juro simples. **N2** conta. Montante simples. **N3** conta. Composto 2 meses (1000 → 1100 → 1210). **N4** opc `txt`. "Qual rende mais em 3 meses?".

### `raz8` · Razões e taxas · EF08MA04, EF08MA12
- **Livro** CF7 p.74–76 (velocidade média, densidade, escala).
- **Modelo**: `fop7`.
- **N1** conta. Velocidade média. **N2** conta. Consumo km/L. **N3** conta. Densidade demográfica. **N4** opc `txt`. "Qual é mais econômico?" (preço por kg).

---

## Módulo 3 · Expressões e polinômios · cor `#ef6c00`

### `vnu8` · Valor numérico e termo algébrico · EF08MA06
- **Livro** CF8 p.12–15: valor numérico com várias letras (p12 #1: 5a + 2b + c para a = 2…), coeficiente e parte literal (p14 #2), contar os termos (p15 #3), "valor de b² − 4ac" (p19 #7).
- **Modelo**: `exp7`.
- **Conheça**: 1) p "Em 7x²y: coeficiente 7, parte literal x²y" 2) p "Valor numérico: troque as letras pelos números".
- **N1** opc `txt`. Coeficiente do termo. **N2** conta. Valor de 2a + 3b. **N3** conta `menos`. b² − 4ac com a, b, c pequenos (resultado pode ser negativo). **N4** opc `txt`. Quantos termos tem a expressão.

### `mon8` · Monômios e polinômios: classificar e operar · EF08MA06
- **Livro** CF8 p.16–31: monômio/binômio/trinômio (p16 #1), grau (p17 #2–3), monômios semelhantes (p18 #4–6), somar e subtrair polinômios eliminando parênteses (p22–23 #2–4), multiplicar monômios e monômio × polinômio (p24–25 #5–7), polinômio × polinômio (p26–27 #8–9), dividir (p27–28 #10–11), potência e raiz de monômios (p30–31 #13–14).
- **Conheça**: 1) p "x + y: binômio (2 termos)" 2) p "Semelhantes: mesma parte literal → 4y + 6y = 10y" 3) p "2a³ × a² = 2a⁵".
- **N1** opc `txt`. Monômio/binômio/trinômio. **N2** conta. Somar semelhantes: `3x + 7x = {?}x`. **N3** conta. Grau ou expoente: `2a³ · 5a² = 10a^{?}`. **N4** opc `txt`. `3x(x − 2) = ?` (3x² − 6x / 3x² − 2 / 3x − 6x).

### `pnt8` · Produtos notáveis · EF08MA06
- **Livro** CF8 p.34–37: completar (a+b)² (p34 #1), desenvolver (x+y)², (x−3)², (x+6)(x−6) (p34–36 #2–5), assinalar (p37 #6).
- **Modelo**: desenho novo `D.quadradoAB`.
- **Conheça**: 1) p "(a + b)²: quadrado de lado a + b = a² + ab + ab + b²" html `D.quadradoAB` 2) p "(a − b)² = a² − 2ab + b²" 3) p "(a + b)(a − b) = a² − b²".
- **N1** conta. `(x + 3)² = x² + {?}x + 9` (ans 6). **N2** conta. Termo independente: `(x − 5)² = x² − 10x + {?}`. **N3** opc `txt`. (x + 4)(x − 4). **N4** opc `txt`. (2x + y)² com erros típicos.

### `fat8` · Fatoração · EF08MA06
- **Livro** CF8 p.38–42: fator comum (p38 #1), agrupamento (p39 #3), diferença de quadrados (p39), trinômio quadrado perfeito: verificar e fatorar (p40–41 #5–6), mistura (p42 #7).
- **Conheça**: 1) p "3a + 6b = 3(a + 2b): o 3 está nos dois" 2) p "x² − 16 = (x + 4)(x − 4)" 3) p "x² + 6x + 9 = (x + 3)²".
- **N1** conta. `6x + 9 = 3(2x + {?})`. **N2** opc `txt`. Fator comum com letra (a²b + a). **N3** opc `txt`. Diferença de quadrados. **N4** opc Sim/Não. "É trinômio quadrado perfeito?".

---

## Módulo 4 · Equações e sistemas · cor `#6a1b9a`

### `eq18` · Equação do 1º grau e reta · EF08MA07
- **Livro** CF8 p.58–60: domínio de equação fracionária (p58 #1), conjunto verdade (p59 #2), equações literais (p60 #3).
- **Modelo**: `eq27`, desenho novo `D.planoZ` com `reta`.
- **Conheça**: 1) p "y = 2x + 1: para x = 0, y = 1; para x = 1, y = 3" html tabela + reta 2) p "Os pontos de uma equação do 1º grau ficam numa reta".
- **N1** conta. y para um x dado. **N2** opc `mini`. "Qual ponto está na reta?" (A, B, C). **N3** conta. Equação com fração: `x/3 + 2 = 6`. **N4** opc `txt`. "Em x/(x − 2) = 3, x não pode ser…" 2 / 0 / 3.

### `sis8` · Sistemas 2 × 2 · EF08MA08
- **Livro** CF7 p.62–73: problema dos carros e motos, 44 veículos e 152 rodas (p63 #1), sistemas por substituição e adição (p64–68 #2–5), com frações (p69–70), problemas (p72 #8).
- **Conheça**: 1) p "Carros + motos = 44; rodas = 152" html tabela 2) p "Somando as equações, o y some" html eqbig x + y = 7 e x − y = 1 → 2x = 8.
- **N1** conta. x + y = s e x − y = d (ans x). **N2** conta. Mesmo sistema, ans y. **N3** conta. 2x + y = a e x + y = b. **N4** conta. Problema: galinhas e coelhos (cabeças e pés).

### `eq28` · Equação ax² = b · EF08MA09
- **Livro** CF9 p.20–21 (incompletas).
- **Conheça**: p "x² = 49 → x = 7 ou x = −7" (duas respostas).
- **N1** conta. Raiz positiva de x² = n. **N2** conta. 3x² = 75. **N3** opc `txt`. Solução completa ("7 e −7" / "7" / "49"). **N4** conta. "Quadrado de área 81 m²: lado?".

### `ine8` · Inequações do 1º grau · EF08MA08 (complemento)
- **Livro** CF7 p.56–60: ler x > 5 (p56), resolver 2x > 10 e 2x − 9 > 17 em Z (p57–58 #1–2).
- **Conheça**: p "x + 3 > 7 → x > 4: todos maiores que 4" html reta com bolinha aberta no 4 e seta.
- **N1** opc `txt`. Ler a inequação. **N2** opc `txt`. Resolver x + a > b. **N3** conta. "Menor inteiro que satisfaz 3x > 14" (ans 5). **N4** opc `txt`. Reta que representa x ≤ −2.

---

## Módulo 5 · Grandezas proporcionais e sequências · cor `#c2185b`

### `dpr8` · Direta e inversamente proporcionais · EF08MA12, EF08MA13
- **Livro** CF7 p.79–84 (regra de três simples e composta).
- **Modelo**: `prp7`.
- **N1** conta. Completar tabela direta. **N2** conta. Inversa (velocidade × tempo). **N3** opc `txt`. Direta/inversa/nenhuma. **N4** conta. Regra de três composta simples (máquinas × horas × peças, números redondos).

### `npr8` · Reconhecer o que não é proporcional · EF08MA12
- **Conheça**: p "Idade × altura não é proporcional; táxi com bandeirada também não".
- **N1–N4** opc `txt`. Tabela ou situação → "proporcional?" Sim/Não, depois "direta ou inversa", depois "qual tabela é proporcional?" (3 tabelas, `cls:'cenas'` com `D.tabela`).

### `seq8` · Sequências recursivas · EF08MA10, EF08MA11
- **Modelo**: `seq7`.
- **N1** conta. Próximo termo de a(n+1) = a(n) + 4. **N2** conta. a(n+1) = 2·a(n). **N3** conta. Termo geral a(n) = 3n − 1, n = 20. **N4** opc `txt`. "Qual fórmula gera a tabela?".

### `fun8` · Tabela → fórmula · EF08MA11
- **Conheça**: p "Táxi: R$ 5 + R$ 2 por km → P = 5 + 2k".
- **N1** conta. Preço para k km. **N2** conta. km para um preço. **N3** opc `txt`. Fórmula da tabela. **N4** conta. Plano de celular: valor fixo + por GB.

---

## Módulo 6 · Congruência e construções · cor `#00838f`

### `cgr8` · Congruência de triângulos · EF08MA14
- **Livro** CF8 p.76–79: pares congruentes (p77–78 #13–16), escrever o caso LLL, LAL, ALA, LAAo (p79 #17).
- **Modelo**: desenho novo `D.triangulo` com marcas iguais (tracinhos e arcos).
- **Conheça**: p "Dois triângulos com os 3 lados iguais são congruentes (LLL)" + p com cada caso.
- **N1** opc `txt`. Desenho → caso (LLL/LAL/ALA). **N2** opc Sim/Não. "São congruentes?". **N3** opc `txt`. LAAo incluso. **N4** opc `txt`. "AAA garante congruência?" Não.

### `bis8` · Pontos notáveis, mediatriz e bissetriz · EF08MA15
- **Livro** CF8 p.81–82: incentro, baricentro, circuncentro, ortocentro (p82 #18).
- **Conheça**: 1) p "Mediatriz: pontos à mesma distância de A e B" 2) p "Bissetriz: divide o ângulo ao meio".
- **N1** opc `txt`. Desenho → mediatriz/bissetriz/mediana/altura. **N2** conta. Bissetriz de ângulo g: cada metade. **N3** opc `txt`. Encontro das bissetrizes = incentro/… **N4** opc `mini`. "Qual ponto está à mesma distância das duas casas?".

### `pol8` · Diagonais e construção de polígonos regulares · EF08MA15, EF08MA16
- **Livro** CF8 p.70–71: número de diagonais d = n(n − 3)/2 (p71 #10).
- **Modelo**: desenho novo `D.poligonoReg` com diagonais.
- **N1** conta. Contar diagonais desenhadas (4, 5 lados). **N2** conta. Fórmula para n ≤ 12. **N3** conta. Ângulo central 360/n. **N4** opc `txt`. "Qual polígono tem 9 diagonais?".

### `trf8` · Transformações e semelhança · EF08MA18
- **Livro** CF8 p.96–99: semelhança de polígonos, V/F (p97 #36–38), valor de x (p98–99 #39–40).
- **Modelo**: `sim7`.
- **N1** opc `txt`. Transformação. **N2** opc V/F "Dois quadrados são sempre semelhantes". **N3** conta. Razão de semelhança. **N4** conta. x em triângulos semelhantes (lados inteiros).

---

## Módulo 7 · Ângulos e quadriláteros · cor `#5d4037`

### `ang8` · Paralelas cortadas por transversal · EF08MA14
- **Livro** CF8 p.63–69: ângulos sem transferidor (p64–65 #1–3), valores das incógnitas (p66–68 #4–7), traçar paralela auxiliar (p68–69 #8–9).
- **Modelo**: desenho novo `D.paralelas`.
- **Conheça**: 1) p "Correspondentes: iguais" 2) p "Alternos internos: iguais" 3) p "Colaterais: somam 180°".
- **N1** conta. Correspondente de g. **N2** conta. Suplementar (lado a lado). **N3** opc `txt`. Nome do par. **N4** conta. Equação: 2x + 10 e 3x − 20 correspondentes → x.

### `qdr8` · Quadriláteros · EF08MA14
- **Livro** CF8 p.83–88: diagonais (p83 #21), V/F (p83 #22), valor de x (p84–85 #22–23), classificação: paralelogramos e trapézios (p87–88 #24).
- **N1** opc `txt`. Nome. **N2** conta. 4º ângulo. **N3** conta. Ângulos opostos do paralelogramo. **N4** opc V/F "Todo retângulo é paralelogramo".

### `ain8` · Ângulos internos e externos · EF08MA16
- **Livro** CF8 p.88–95: soma dos internos (p89 #25), polígono pela soma (p90 #26), ângulo interno do regular (p92 #27), externo (p93–94 #28–34), problemas (p95 #35).
- **Modelo**: `ain7`.
- **N1** conta. Soma para n. **N2** conta. Interno do regular. **N3** conta. Externo (360/n). **N4** conta. "Ângulo externo de 40°: quantos lados?".

### `tri8` · Triângulos: existência, isósceles e equilátero · EF08MA14
- **Livro** CF8 p.71–74 (valor de x, p72 #11; problemas, p74 #12), condição de existência (p82 #19–20).
- **N1** opc Sim/Não. "Forma triângulo?" **N2** conta. Base do isósceles. **N3** conta. Ângulo externo = soma dos 2 internos não adjacentes. **N4** conta. Equação nos ângulos (x, 2x, 3x).

---

## Módulo 8 · Área, volume e capacidade · cor `#3949ab`

### `are8` · Área do círculo · EF08MA19
- **Livro** CF6 p.109 #15 (área do círculo, π = 3,14).
- **Modelo**: desenho novo `D.circulo`.
- **N1** conta `virgula`. A = 3,14 · r² (r ≤ 10). **N2** conta. Com π = 3. **N3** conta. Área da coroa (π = 3). **N4** conta. Meio círculo.

### `afi8` · Figuras compostas · EF08MA19
- **Modelo**: `ar27`.
- **N1** conta. Retângulo + triângulo. **N2** conta. Quadrado − círculo (π = 3). **N3** conta. Trapézio + retângulo. **N4** conta. Problema de terreno.

### `vol8` · Volume de prisma e cilindro · EF08MA20, EF08MA21
- **Conheça**: p "Volume = área da base × altura".
- **N1** conta. Bloco. **N2** conta. Prisma de base triangular. **N3** conta. Cilindro com π = 3. **N4** conta. Lata em mL.

### `cap8` · Volume ↔ capacidade · EF08MA21
- **Livro** CF6 p.115–117.
- **N1** conta. dm³ → L. **N2** conta. cm³ → mL. **N3** conta. m³ → L. **N4** conta. "Piscina de 5 × 3 × 1,5 m: quantos litros?".

---

## Módulo 9 · Estatística e probabilidade · cor `#558b2f`

### `prb8` · Probabilidade, soma = 1 · EF08MA22
- **Modelo**: `prb6`.
- **N1** conta. P de um evento. **N2** conta. P do contrário (1 − p em fração). **N3** opc `txt`. Dois dados: soma 7. **N4** conta. Número de casos com dois dados.

### `mmm8` · Média, moda e mediana · EF08MA25
- **Modelo**: `med97`.
- **N1** conta. Média. **N2** opc `txt`. Moda. **N3** conta. Mediana (ímpar). **N4** conta. Mediana (par).

### `amo8` · Amostra e variáveis · EF08MA24, EF08MA26
- **N1** opc `txt`. Qualitativa/quantitativa. **N2** opc. Discreta/contínua. **N3** opc. Amostra representativa? **N4** opc. Tipo de amostragem (casual, sistemática, estratificada).

### `gra8` · Escolher e interpretar gráficos · EF08MA23, EF08MA27
- **Modelo**: `gra5`, `D.linhas`.
- **N1** opc `txt`. Melhor gráfico para "evolução no tempo" (linhas). **N2** conta. Ler um ponto no gráfico de linhas. **N3** opc `txt`. Melhor para "partes de um todo" (setores). **N4** conta. Variação entre dois meses.

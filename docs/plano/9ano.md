# 9º ano · plano detalhado (9 módulos × 4 unidades × 5 fases = 180 fases)

Arquivo a criar: `conteudo/ano9.js`. Leia antes [00-MOTOR-E-CODIGO.md](00-MOTOR-E-CODIGO.md). Precisa da tecla "−" (seção 6.1).
Livro: **Caderno do Futuro 9º ano (IBEP), "CF9"**, 112 páginas.

Radicais na tela: `√` + número; índice com `<sup>` antes (`<sup>3</sup>√8`). Resposta com radical (ex.: 3√2) vai em `opc`. Respostas numéricas exatas vão em `conta`.

---

## Módulo 1 · Números reais e radicais · cor `#1565c0`

### `irr9` · Racionais e irracionais · EF09MA01
- **Livro** CF8 p.4–6 (Q e I), CF9 p.4 (raízes exatas).
- **Modelo**: `dzp8`.
- **Conheça**: 1) p "A diagonal de um quadrado de lado 1 mede √2 = 1,4142…" 2) p "Irracional: decimal infinito sem repetir".
- **N1** opc Racional/Irracional. **N2** opc `txt`. "Qual é irracional?" 3 números. **N3** opc V/F. **N4** opc `txt`. "π está entre…" 3,1 e 3,2 / 3 e 3,1 / 3,2 e 3,3.

### `rrt9` · Reais na reta · EF09MA02
- **Conheça**: p "√20 fica entre 4 (√16) e 5 (√25)" html `D.retaN(0,1,8,-1,'todos')` com √20 marcado.
- **N1** opc `txt`. Entre quais inteiros fica √n. **N2** opc `mini`. Reta com A, B, C; qual é √10? **N3** conta `virgula`. √n com 1 casa por aproximação (√2 ≈ 1,4). **N4** opc `txt`. Ordem crescente de √5, 2, 2,5.

### `pot9` · Radicais: simplificar e operar · EF09MA03
- **Livro** CF9 p.4–19: índice, radical, radicando (p4 #2), equivalências (p5 #3–5), simplificar índice e expoente pelo mdc (p6 #6), simplificar radicais √12 = 2√3 (p7 #9), V/F (p8 #10), radicais semelhantes (p9 #13), somar 7√7 + 8√7 (p11 #1–2), multiplicar √3 · √2 = √6 (p13 #3–4), potência (p14 #5–6), racionalizar (p15–19 #7–13).
- **Conheça**: 1) p "√12 = √(4 × 3) = 2√3" 2) p "Semelhantes somam como x: 3√2 + 5√2 = 8√2" 3) p "√3 × √2 = √6".
- **N1** conta. Coeficiente: `3√5 + 4√5 = {?}√5`. **N2** opc `txt`. Simplificar √18, √50, √72 (3√2 / 9√2 / 2√3). **N3** conta. `√2 · √8 = {?}` (ans 4). **N4** opc `txt`. Racionalizar 6/√3 → 2√3 / 6√3 / √3/6.

### `ncs9` · Notação científica em problemas · EF09MA04
- **Modelo**: `not8`.
- **N1** conta. Expoente de um número grande. **N2** opc `txt`. Número pequeno (tamanho de célula). **N3** conta. Produto (2 × 10³) × (3 × 10⁴) = 6 × 10^{?}. **N4** opc `txt`. "Qual é maior?" 3 números em notação científica.

---

## Módulo 2 · Matemática financeira · cor `#2e7d32`

### `pct9` · Porcentagens sucessivas · EF09MA05
- **Modelo**: `pct8`.
- **N1** conta. Fator de aumento (20% → 1,2) com `virgula`. **N2** conta. Dois descontos seguidos. **N3** opc `txt`. Desconto total de 10% + 10% (19%). **N4** conta. Preço antes do aumento ("depois de 25% de aumento custa 150").

### `jur9` · Juros compostos · EF09MA05
- **Modelo**: `juc8` com `D.tabela` mês a mês.
- **N1** conta. 1º mês. **N2** conta. 2º mês. **N3** conta. Montante em 3 meses (taxas 10% e valores redondos). **N4** opc `txt`. Simples × composto: qual rende mais e quanto a mais.

### `inf9` · Inflação, desconto e prestação · EF09MA05
- **N1** conta. Prestação: valor ÷ parcelas. **N2** conta. À vista com desconto. **N3** opc `txt`. "Qual é mais barato?" à vista × parcelado. **N4** conta. Juro embutido: parcelado − à vista.

### `raz9` · Razões entre grandezas diferentes · EF09MA07
- **Livro** CF7 p.74–76.
- **Modelo**: `raz8`.
- **N1** conta. Velocidade. **N2** conta. Densidade (g/cm³). **N3** conta. Escala em mapa (km). **N4** conta. Tempo de viagem a uma velocidade.

---

## Módulo 3 · Funções · cor `#ef6c00`

### `fun9` · Função: tabela, fórmula e valor · EF09MA06
- **Livro** CF9 p.47–50: produto cartesiano A × B (p47 #1–2), relação binária (p48 #3–4), diagramas que são funções (p49 #5), valor numérico f(0), f(2) (p50 #6–8: f(x) = 3x + 7, f(x) = x² + 7x + 10).
- **Modelo**: `fun8`.
- **Conheça**: 1) p "Função: cada x tem um único y" html diagrama de flechas (HTML/SVG simples) 2) p "f(x) = 3x + 7 → f(2) = 13".
- **N1** conta. f(a) de 1º grau. **N2** conta `menos`. f(a) com x negativo. **N3** conta. f(a) de 2º grau. **N4** opc `cenas`. "Qual diagrama é função?" (3 diagramas).

### `afi9` · Função afim e gráfico · EF09MA06
- **Livro** CF9 p.51–54: construir gráfico de y = 2x + 2, y = x (p52–53 #9–10).
- **Modelo**: `D.planoZ` com `reta`.
- **N1** conta. Onde corta o eixo y (b). **N2** opc `txt`. Crescente/decrescente (sinal de a). **N3** conta `menos`. Zero da função (−b/a inteiro). **N4** opc `cenas`. "Qual gráfico é y = 2x − 1?".

### `lin9` · Função quadrática e leitura de gráfico · EF09MA06
- **Livro** CF9 p.55–58: completar a tabela e construir o gráfico de y = 2x² (p56 #11).
- **Modelo**: `D.linhas` / `D.planoZ`.
- **N1** conta. Completar a tabela de y = x² (valor que falta). **N2** opc `txt`. Concavidade (a > 0 para cima). **N3** conta. Vértice de y = x² − 4 (y do vértice, `menos`). **N4** opc `cenas`. Qual parábola é y = −x².

### `prp9` · Proporcionalidade como função linear · EF09MA08
- **N1** conta. y = kx, achar y. **N2** conta. Achar k. **N3** opc `txt`. "Esta tabela é y = kx?". **N4** opc `cenas`. Gráfico de proporcional passa pela origem.

---

## Módulo 4 · Equações do 2º grau · cor `#6a1b9a`

### `fat9` · Fatoração e produtos notáveis (revisão) · EF09MA09
- **Livro** CF8 p.34–42.
- **Modelo**: `pnt8`, `fat8`.
- **N1** conta. (x + a)² termo do meio. **N2** opc `txt`. Fatorar x² − 25. **N3** opc `txt`. Fatorar x² + 10x + 25. **N4** opc `txt`. Fatorar x² + 5x + 6 = (x + 2)(x + 3).

### `eq29` · Equação do 2º grau: coeficientes e incompletas · EF09MA09
- **Livro** CF9 p.20–23: coeficientes a, b, c (p20 #1–2), incompletas 5x² = 0 e x² − 7 = 0 (p21–23 #3–4).
- **Conheça**: 1) p "ax² + bx + c = 0: a acompanha x², b acompanha x, c sozinho" 2) p "x² − 9 = 0 → x = 3 ou −3" 3) p "x² − 5x = 0 → x(x − 5) = 0 → 0 ou 5".
- **N1** conta `menos`. Coeficiente pedido (a, b ou c). **N2** conta. Raiz positiva de x² − n = 0. **N3** conta. Raiz não nula de x² − kx = 0. **N4** opc `txt`. Conjunto solução completo.

### `bha9` · Bhaskara: Δ, raízes, soma e produto · EF09MA09
- **Livro** CF9 p.24–38: resolver completas (p24–28 #5–7), calcular só o Δ e dizer quantas raízes (p31 #8), valores de m para raízes iguais (p33–34 #9–18), soma e produto sem resolver (p35 #19), formar a equação pelas raízes (p36 #20), "dois números com soma 15 e produto 14" (p37 #21–23).
- **Conheça**: 1) p "Δ = b² − 4ac" 2) p "Δ > 0: duas raízes; Δ = 0: uma; Δ < 0: nenhuma real" 3) p "x = (−b ± √Δ) / 2a".
- **N1** conta `menos`. Calcular Δ (a = 1, b e c pequenos).
- **N2** opc `txt`. Pelo Δ: duas raízes / uma / nenhuma.
- **N3** conta. Maior raiz de x² − sx + p = 0 com raízes inteiras positivas (sorteie as raízes primeiro).
- **N4** conta. Soma ou produto das raízes (S = −b/a, P = c/a) sem resolver.

### `pq29` · Problemas com 2º grau · EF09MA09
- **Livro** CF9 p.37 (soma e produto), p.45–46 (problemas: "um número ao quadrado mais o dobro…", polígono pelo número de diagonais).
- **N1** conta. "Quadrado de área 64": lado. **N2** conta. "Retângulo com lado x e x + 3, área 40": x. **N3** conta. "Dois números com soma 10 e produto 21": o maior. **N4** conta. "Polígono com 20 diagonais: quantos lados?" (n(n − 3)/2 = 20).

---

## Módulo 5 · Semelhança e Tales · cor `#c2185b`

### `sem9` · Razão e figuras semelhantes · EF09MA12
- **Livro** CF9 p.62: razão entre segmentos AB/CD (p62 #1), triângulo ampliado (p62 #2).
- **Modelo**: `trf8`.
- **N1** opc `txt`. Razão entre dois segmentos (fração simplificada). **N2** conta. Lado ampliado com razão k. **N3** opc Sim/Não. "São semelhantes?" (retângulos 2×3 e 4×6). **N4** conta. Razão das áreas (k²).

### `tal9` · Teorema de Tales · EF09MA10
- **Livro** CF9 p.63–65: segmentos proporcionais (p63 #3), x em feixes de paralelas (p63 #4), x em triângulos (p65 #5).
- **Modelo**: desenho novo `D.feixe`.
- **Conheça**: p "Paralelas cortam as transversais em partes proporcionais: a/b = c/x" html `D.feixe(4,6,'?',...)`.
- **N1** conta. x com razão 1:2. **N2** conta. a/b = c/x geral (inteiro). **N3** conta. x em triângulo com paralela à base. **N4** conta. Problema de lotes entre ruas paralelas.

### `stg9` · Semelhança de triângulos · EF09MA12
- **Livro** CF9 p.66–67: x e y em triângulos semelhantes (p66 #6).
- **Conheça**: p "Sombra do prédio × sombra do poste: mesma razão".
- **N1** conta. x por proporção. **N2** conta. y. **N3** conta. Altura do prédio pela sombra. **N4** opc `txt`. Caso de semelhança (AA).

### `esc9` · Escalas e mapas · EF09MA12
- **Modelo**: `raz6`.
- **N1** conta. cm → m em 1:100. **N2** conta. cm → km em 1:100 000. **N3** conta. Achar a escala. **N4** conta. Área real a partir da planta (k²).

---

## Módulo 6 · Triângulo retângulo · cor `#00838f`

### `pit9` · Teorema de Pitágoras · EF09MA13, EF09MA14
- **Livro** CF9 p.75–76: diagonal do quadrado (p75 #6), altura do triângulo equilátero (p76 #7), problemas (p76 #8).
- **Modelo**: desenho novo `D.triangulo` tipo 'retangulo'.
- **Conheça**: 1) p "Quadrados nos lados: 9 + 16 = 25" html triângulo 3-4-5 com os quadrados 2) p "a² = b² + c² (a = hipotenusa, o lado oposto ao ângulo reto)".
- **N1** conta. Hipotenusa com ternas 3-4-5, 6-8-10, 5-12-13, 8-15-17, 9-12-15. **N2** conta. Cateto. **N3** opc `txt`. Diagonal do quadrado de lado L (L√2). **N4** opc Sim/Não. "Lados 7, 24 e 25 formam triângulo retângulo?".

### `ppr9` · Pitágoras em problemas · EF09MA14
- **N1** conta. Escada encostada no muro. **N2** conta. Diagonal da TV/tela. **N3** conta. Distância andando em L (norte e leste). **N4** conta. Altura de pipa (linha e distância).

### `rmt9` · Relações métricas e trigonometria · EF09MA13
- **Livro** CF9 p.68–74 (relações métricas: elemento desconhecido, p68–73 #1–5), p.79–83 (seno, cosseno e tangente com tabela, #9–17), p.84–87 (triângulo qualquer e classificação pelos lados: 3, 4, 5 → retângulo, p87 #3).
- **Conheça**: 1) p "h² = m · n (altura relativa à hipotenusa)" 2) p "seno = oposto ÷ hipotenusa".
- **N1** conta. h² = m·n (quadrados perfeitos). **N2** conta. b² = a·m. **N3** opc `txt`. Seno/cosseno/tangente de um ângulo no desenho (frações). **N4** opc `txt`. Classificar pelos lados: retângulo/acutângulo/obtusângulo (compare a² com b² + c²).

### `dis9` · Distância entre pontos · EF09MA16
- **Modelo**: `D.planoZ`.
- **N1** conta. Mesma horizontal. **N2** conta. Mesma vertical com negativos. **N3** conta. Pitágoras com ternas (de (1,1) a (4,5) = 5). **N4** conta. Perímetro de triângulo no plano.

---

## Módulo 7 · Circunferência e polígonos · cor `#5d4037`

### `ain9` · Ângulo central e inscrito · EF09MA11
- **Livro** CF9 p.88–91 (calcular x, assinalar).
- **Modelo**: `D.circulo`.
- **Conheça**: p "Ângulo inscrito = metade do central que vê o mesmo arco".
- **N1** conta. Inscrito a partir do central. **N2** conta. Central a partir do inscrito. **N3** conta. Inscrito no diâmetro = 90° (opc ou conta). **N4** conta. Quadrilátero inscrito: opostos somam 180°.

### `pir9` · Polígonos regulares inscritos · EF09MA15
- **Livro** CF9 p.95–100: assinalar inscritos (p96 #7), ângulo central 360/n (p97 #8), polígono pelo ângulo central (p97 #9), lado e apótema (p99–100 #10–11).
- **N1** conta. Ângulo central. **N2** opc `txt`. Polígono pelo ângulo central. **N3** conta. Lado do hexágono inscrito = raio. **N4** opc `txt`. Lado do quadrado inscrito (r√2).

### `cir9` · Comprimento e áreas · EF09MA15
- **Livro** CF9 p.93 (comprimento C = 2πr), p.104–107 (áreas de quadrado, retângulo, triângulo, paralelogramo, losango, trapézio, círculo, #12–22).
- **Modelo**: `are7`, `are8`.
- **N1** conta `virgula`. Comprimento (π = 3,14). **N2** conta. Lado do quadrado pela área (√). **N3** conta. Área do losango (D·d/2). **N4** conta. Área do círculo (π = 3,14, `virgula`).

### `pmd9` · Ponto médio · EF09MA16
- **Modelo**: `D.planoZ`.
- **N1** conta. Ponto médio na reta numérica. **N2** opc `txt`. Ponto médio no plano. **N3** conta `menos`. Coordenada com negativos. **N4** conta. Achar a outra ponta dado o médio.

---

## Módulo 8 · Volume e vistas · cor `#3949ab`

### `vpr9` · Volume de prismas e cilindros · EF09MA19
- **Modelo**: `vol8`.
- **N1** conta. Prisma retangular. **N2** conta. Prisma triangular. **N3** conta. Cilindro (π = 3). **N4** conta. Quantos copos cabem na jarra.

### `vis9` · Vistas ortogonais · EF09MA17
- **Modelo**: `vis6`, `D.vistas`.
- **N1–N4** opc `cenas`. Frontal, lateral, de cima; N4: "qual pilha tem estas 3 vistas?".

### `uni9` · Unidades muito grandes e muito pequenas · EF09MA18
- **N1** conta. kB → B (1000). **N2** opc `txt`. Ano-luz é medida de… distância. **N3** conta. GB → MB. **N4** opc `txt`. Nanômetro em notação científica (10⁻⁹ m).

### `cap9` · Volume e capacidade em problemas · EF09MA19
- **Modelo**: `cap8`.
- **N1** conta. m³ → L. **N2** conta. Tempo para encher (litros ÷ vazão). **N3** conta. Altura da água. **N4** conta. Custo da água (R$ por m³).

---

## Módulo 9 · Estatística e probabilidade · cor `#558b2f`

### `prb9` · Eventos dependentes e independentes · EF09MA20
- **N1** conta. P de duas moedas darem cara: 1/{?}. **N2** opc `txt`. Dependente/independente (com ou sem reposição). **N3** conta. Sem reposição: 2 bolas vermelhas. **N4** opc `txt`. P em %.

### `gra9` · Gráficos enganosos · EF09MA21
- **Modelo**: `D.barras` com eixo que não começa no zero.
- **N1–N4** opc `txt`. "O que está errado neste gráfico?" (eixo cortado, escala irregular, área desproporcional, falta fonte).

### `mmm9` · Média, moda, mediana e amplitude · EF09MA22
- **Modelo**: `mmm8`.
- **N1** conta. Média. **N2** conta. Mediana. **N3** conta. Amplitude. **N4** opc `txt`. "Qual medida representa melhor salários com um valor muito alto?" (mediana).

### `pes9` · Pesquisa e relatório · EF09MA23
- **Modelo**: `pes7`.
- **N1** opc `txt`. Etapas da pesquisa em ordem. **N2** opc. Melhor amostra. **N3** conta. % de uma resposta na tabela. **N4** opc. Conclusão correta a partir do gráfico.

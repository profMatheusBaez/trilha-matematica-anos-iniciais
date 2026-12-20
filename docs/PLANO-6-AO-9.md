# Plano de atividades · 6º ao 9º ano

Este plano é para a IA que vai continuar o projeto (ChatGPT, Codex ou outra). **Leia antes o [`AGENTS.md`](../AGENTS.md)** e a skill [`skills/trilha-gamificada-escolar`](../skills/trilha-gamificada-escolar/SKILL.md).

> **Plano detalhado (use este):** pasta [`docs/plano/`](plano/).
> 1. [`00-MOTOR-E-CODIGO.md`](plano/00-MOTOR-E-CODIGO.md): como o código funciona, desenhos que existem, modelos para copiar e testes.
> 2. [`6ano.md`](plano/6ano.md), [`7ano.md`](plano/7ano.md), [`8ano.md`](plano/8ano.md), [`9ano.md`](plano/9ano.md): cada unidade com as páginas do livro, os tipos de exercício, o Conheça e o que cada nível (N1–N4) pede.
>
> Este arquivo é o resumo. Se algo aqui for diferente do detalhado, vale o detalhado.

Fontes usadas:
- BNCC 6º–9º ano, a partir dos planejamentos do prof. Leonardo Portal que o Matheus enviou.
- Caderno do Futuro, 6º–9º ano (IBEP), como banco de exercícios.

Esses arquivos **não** estão no repositório, porque têm direitos autorais. Peça ao Matheus se precisar deles.

---

## 1. Regras que valem para TODAS as unidades (iguais às do 1º ao 5º ano)

1. **Cada módulo tem 4 unidades.**
   - Cada unidade tem 5 fases: **Conheça → Faça igual → Varie → Sem ajuda → Desafio**. Isso dá **20 fases por módulo**.
   - O motor já monta as 5 fases sozinho. Você só escreve `U({...})` com `intro` (o Conheça) e `gen(nível)` para os níveis 1 a 4.
   - Nível 1 = Faça igual (com `ajuda`), 2 = Varie, 3 = Sem ajuda, 4 = Desafio (corrida de kart).
2. **90% dos alunos jogam sem som.**
   - `p`, o texto da tela, tem que ter TODA a informação de `s`, a fala.
   - Rode `node testes/audio.mjs` e corrija o que ele listar.
3. **Tem que caber no celular** (390×844 e iPhone).
   - Rode o jogador: ele mede cortes e grava `cortes.txt` (o esperado é `cortes: 0`).
   - O motor encolhe o desenho se precisar, mas prefira desenhos com largura em `calc(Npx*var(--z))` ou `min(..%, ...)`.
4. **Formato das questões.**
   - Resposta numérica: `t:'conta'`. O teclado corrige sozinho quando o número de dígitos bate.
   - Decimal: `virgula:true`, com a resposta em texto, como `'3,5'`.
   - Negativo: ainda **não existe** tecla de menos.
     - Primeira opção: use `t:'opc'`.
     - Segunda opção: acrescente uma tecla "−" no `pad()` do `index.html`, igual à vírgula (`q.menos`), e ajuste o regex `^\d+(,\d+)?$` em `GEN.G` e no jogador.
   - Escolha: `t:'opc'` com 2 a 4 opções; `cls:'txt'` para texto e `cls:'cenas'` para desenhos.
5. **Sem vidas no Conheça, 5 vidas nas outras fases.** Já está no motor.
6. **Desenhos.**
   - Reaproveite `api.D` (`conteudo/desenhos.js`): `retaN`, `malha`, `plano`, `barras`, `tabela`, `pizza`, `barraFr`, `fr`, `balanca`, `plana`, `solido`, `regua`, `relogio`, `dado`, `saco`, `arranjo`...
   - Desenho novo vai em `desenhos.js`, sempre em SVG próprio.
7. **Arquivos.**
   - Crie `conteudo/ano6.js` … `ano9.js`.
   - Inclua cada arquivo com `<script src>` no `index.html`, depois de `extra5.js`.
   - Acrescente os arquivos em `FILES` no `sw.js` e suba o `CACHE`.
   - As abas de ano na tela inicial aparecem sozinhas para cada `ano` registrado com `MOD`.
8. **IDs.** Os IDs têm que ser únicos. Use o sufixo do ano: `pot6`, `int7`, `sis8`, `eq29`...
9. **Antes de publicar:**
   - `N=200 node testes/fuzz.mjs`: tem que dar "sem problemas".
   - `ANO=6 node testes/jogador.mjs`: tem que dar `errors: none` e `cortes: 0`.
   - `node testes/audio.mjs`.
   - Revise os prints em `testes/prints/` no PC e no celular.
   - Trabalhe na branch `desenvolvimento` e faça merge na `main` para publicar.
10. **Público de 11 a 14 anos.**
    - Lê, mas não gosta de ler: uma frase curta por tela.
    - Situação do dia a dia primeiro, nome técnico no fim.
    - Termo técnico com sentido simples entre parênteses, por exemplo "expoente (quantas vezes multiplica)".

Modelo pronto (copie e adapte):

```js
window.TRILHA_CONTEUDO.push(api => {
  const { U, MOD, rnd, pick, shuffle, D } = api;
  const ano = 6, O = (v,h,a)=>({v,h,a});
  const pot6 = U({ ano, id:'pot6', title:'Potências', bncc:'EF06MA03', color:'#3949ab',
    intro:[ { p:'2 × 2 × 2 = 2³', s:'Quando o mesmo número se multiplica várias vezes, escrevemos uma potência: dois elevado a três.', html:`<div class="eqbig">2 × 2 × 2 = 2<sup>3</sup> = 8</div>` } ],
    gen(l){
      const b = rnd(2, l<=2?5:10), e = rnd(2, l<=2?3:4);
      return { t:'conta', p:`Quanto é ${b}<sup>${e}</sup>?`, s:`Quanto é ${b} elevado a ${e}?`, eq:`${b}<sup>${e}</sup> = {?}`, ans:b**e,
        ok:`${Array(e).fill(b).join(' × ')} = ${b**e}.`, dica:`Multiplique o ${b} por ele mesmo ${e} vezes.`, ajuda: l===1 ? `${Array(e).fill(b).join(' × ')}` : '' };
    } });
  MOD(ano, 'Módulo 1 · Números naturais', [pot6, /* + 3 unidades */]);
});
```

---

## 2. 6º ANO · 9 módulos, 36 unidades, 180 fases

Cada linha abaixo é uma unidade, no formato `id`, Título (BNCC), seguido do que cada nível pede.

### Módulo 1 · Sistema de numeração e números naturais
- `snd6` Sistema decimal e outros sistemas (EF06MA01, EF06MA02).
  - N1: valor posicional em números até milhões.
  - N2: ler e escrever por extenso.
  - N3: números romanos (opc).
  - N4: comparar e ordenar números grandes.
- `ret6` Reta numérica de naturais (EF06MA01).
  - N1–N4: ponto na reta com passos de 1, 10, 100, 1000 e 10 000 (`D.retaN`).
- `ope6` Quatro operações com naturais (EF06MA03).
  - N1: conta armada.
  - N2: cálculo mental.
  - N3: expressão com parênteses.
  - N4: problema de várias etapas.
- `pot6` Potências e raiz quadrada exata (EF06MA03).
  - N1: bᵉ pequeno.
  - N2: potência de 10.
  - N3: quadrados perfeitos e √.
  - N4: expressão com potência.

### Módulo 2 · Múltiplos, divisores e primos
- `mul6` Múltiplos e divisores (EF06MA05).
  - N1: é múltiplo? (opc).
  - N2: lista de divisores.
  - N3: o próximo múltiplo.
  - N4: problema.
- `cdv6` Critérios de divisibilidade por 2, 3, 4, 5, 6, 9 e 10 (EF06MA04).
  - Opc: "divide por 3?", com a soma dos algarismos mostrada no N1.
- `pri6` Números primos e compostos (EF06MA05).
  - N1: primo? (opc).
  - N2: fatorar em primos (árvore, preencher o fator que falta).
  - N3–N4: decomposição completa.
- `mmc6` MMC e MDC em problemas (EF06MA06).
  - Exemplos: ônibus que saem juntos (MMC) e dividir em grupos iguais com o maior tamanho (MDC).

### Módulo 3 · Frações
- `fre6` Frações equivalentes e simplificação (EF06MA07).
  - N1: completar uma fração equivalente.
  - N2: simplificar.
  - N3: forma irredutível.
  - N4: comparar.
- `fcm6` Comparar e ordenar frações (EF06MA07).
  - N1–N2: mesmo denominador.
  - N3: mesmo numerador.
  - N4: denominadores diferentes.
  - Usar `D.barraFr`.
- `fso6` Somar e subtrair frações (EF06MA10).
  - N1: mesmo denominador.
  - N2: denominador múltiplo.
  - N3: MMC.
  - N4: problema.
- `fqt6` Fração de quantidade e fração mista (EF06MA09, EF06MA07).
  - N1: ²⁄₃ de 18.
  - N2: imprópria → mista.
  - N3: mista → imprópria.
  - N4: problema.

### Módulo 4 · Decimais e porcentagem
- `dec6` Decimais: ler, comparar e na reta (EF06MA01, EF06MA08).
- `doe6` Operações com decimais (EF06MA11).
  - N1: + e −.
  - N2: × por 10, 100 e 1000.
  - N3: × e ÷ por natural.
  - N4: dinheiro.
- `frd6` Fração ↔ decimal ↔ porcentagem (EF06MA08).
  - Exemplos: ¾ = 0,75 = 75%. Opc e conta.
- `pct6` Porcentagem de quantidade (EF06MA13).
  - N1: 10% e 50%.
  - N2: 25% e 75%.
  - N3: x%.
  - N4: desconto e acréscimo.

### Módulo 5 · Proporção e álgebra inicial
- `prp6` Partilha em partes iguais e desiguais (EF06MA15).
  - Exemplo: dividir 60 em partes 1:2.
- `raz6` Razão e escala (EF06MA13, EF06MA28).
  - Exemplo: na escala 1:100, 3 cm vira quantos metros?
- `igu6` Igualdade e o valor que falta (EF06MA14).
  - Exemplo: 3 × ? + 5 = 20, com a balança `D.balanca` nos níveis 1–2.
- `flx6` Fluxograma e sequências (EF06MA04, EF06MA34).
  - Exemplo: entra 5 → ×2 → +3 → sai ?, e a regra de uma sequência.

### Módulo 6 · Plano cartesiano e figuras planas
- `car6` Plano cartesiano, 1º quadrante (EF06MA16).
  - N1: ler coordenadas.
  - N2: tocar no ponto (`data-v` no `D.plano`).
  - N3–N4: vértices de um polígono.
- `pol6` Polígonos: nome, lados, vértices e regulares (EF06MA18).
- `tri6` Triângulos e quadriláteros: classificação (EF06MA19, EF06MA20).
  - Triângulos: lados e ângulos.
  - Quadriláteros: paralelogramo, trapézio, retângulo, losango e quadrado (opc com desenho).
- `amp6` Ampliar e reduzir na malha (EF06MA21).
  - Exemplo: o dobro dos lados; o perímetro e a área mudam quanto?

### Módulo 7 · Ângulos, retas e sólidos
- `ang6` Ângulos: medir com transferidor e classificar (EF06MA25, EF06MA27).
  - Desenhar o transferidor em `desenhos.js`.
  - Classes: agudo, reto, obtuso e raso.
- `ret76` Retas paralelas e perpendiculares (EF06MA22, EF06MA23).
  - Opc com desenho; seguir um algoritmo de construção, passo a passo.
- `sol6` Prismas e pirâmides: faces, arestas e vértices (EF06MA17).
  - Contar com as fórmulas n+2, 3n e 2n.
- `vis6` Vistas e planificações (EF06MA17).
  - Opc: "qual planificação monta o cubo?" Fazer os desenhos novos em SVG.

### Módulo 8 · Grandezas e medidas
- `cmp6` Comprimento, massa e capacidade: converter (EF06MA24).
  - km, m, cm e mm; t, kg e g; L e mL.
- `per6` Perímetro e área de retângulos e quadrados (EF06MA24, EF06MA29).
  - Com malha nos níveis 1–2; problemas de terreno.
- `vol6` Volume de bloco retangular (EF06MA24).
  - Cubinhos (reaproveite `cubos` do `ano5.js`); cm³ ↔ mL.
- `tmp6` Tempo e temperatura (EF06MA24).
  - Duração com horas e minutos; °C e variação.

### Módulo 9 · Probabilidade e estatística
- `prb6` Probabilidade como fração, decimal e % (EF06MA30).
  - Dado, roleta e saco de bolas (`D.saco`, `D.dado`).
- `tab6` Tabelas e gráficos de colunas e barras (EF06MA31, EF06MA32).
  - Ler, comparar e calcular o total.
- `gra6` Gráfico de setores e pictograma (EF06MA32).
  - Fazer o desenho de setores com `D.pizza`; ler a %.
- `pes6` Pesquisa: planejar, coletar e organizar (EF06MA33).
  - Contar votos com tracinhos, montar a tabela e achar o mais frequente.

---

## 3. 7º ANO · 9 módulos, 36 unidades, 180 fases

### Módulo 1 · Múltiplos, divisores e problemas
- `mmc7` MMC e MDC em problemas (EF07MA01).
- `pct7` Porcentagem: acréscimo, desconto e juros simples (EF07MA02).
- `cal7` Cálculo mental e estimativa (EF07MA01, EF07MA02).
- `ord7` Expressões numéricas com potência e raiz (EF07MA02).

### Módulo 2 · Números inteiros
- `int7` Inteiros na reta e em situações reais (EF07MA03).
  - Temperatura, saldo e altitude; usar `D.retaN` com negativos.
- `cmp7` Comparar, oposto e módulo (EF07MA03). Opc.
- `soi7` Adição e subtração de inteiros (EF07MA04).
  - Reta com setas. Precisa da tecla "−", ou use opc.
- `mui7` Multiplicação e divisão de inteiros (EF07MA04).
  - Regra de sinais; opc ou tecla "−".

### Módulo 3 · Números racionais
- `rac7` Racionais na reta: fração, decimal e negativo (EF07MA10).
- `orr7` Comparar e ordenar racionais (EF07MA10).
- `opr7` Operações com racionais (EF07MA11, EF07MA12).
- `fop7` Fração como operador e como razão (EF07MA08, EF07MA09).

### Módulo 4 · Linguagem algébrica
- `exp7` Expressão algébrica: valor numérico (EF07MA13).
- `seq7` Sequências: termo geral e próximo termo (EF07MA14, EF07MA15).
- `equ7` Expressões equivalentes (EF07MA16).
  - Exemplo: 2(x+3) = 2x+6 (opc).
- `var7` Variável e incógnita: traduzir frases (EF07MA13).
  - Exemplo: "o dobro de um número mais 5" (opc).

### Módulo 5 · Equações do 1º grau
- `eq17` Equação na balança (EF07MA18).
  - Exemplo: x + 7 = 15 com `D.balanca`.
- `eq27` Equações com duas etapas (EF07MA18).
  - Exemplo: 3x − 4 = 11.
- `eq37` Problemas com equação (EF07MA18).
  - Idades, troco, perímetro.
- `prp7` Grandezas proporcionais e regra de três (EF07MA17).
  - Diretamente e inversamente proporcionais.

### Módulo 6 · Geometria: transformações e polígonos
- `sim7` Simetria de reflexão, rotação e translação (EF07MA19, EF07MA20, EF07MA21). Usar `D.malha`.
- `cpl7` Transformações no plano cartesiano (EF07MA19, EF07MA20).
  - Exemplo: multiplicar as coordenadas por −1 ou por 2.
- `ain7` Soma dos ângulos internos dos polígonos (EF07MA27).
  - Usar (n−2)·180°; triângulo = 180°.
- `pre7` Polígonos regulares e mosaicos (EF07MA27, EF07MA28).
  - Ângulo interno; "encaixa sem buraco?"

### Módulo 7 · Triângulos, circunferência e ângulos
- `tri7` Existência do triângulo e rigidez (EF07MA24, EF07MA25).
- `ang7` Ângulos com paralelas e transversal (EF07MA23).
  - Alternos e correspondentes (opc com desenho).
- `cir7` Circunferência: raio, diâmetro e comprimento (EF07MA22, EF07MA33).
  - Usar C = 2πr, com π ≈ 3,14.
- `alg7` Algoritmo de construção (EF07MA26).
  - Ordenar os passos (opc).

### Módulo 8 · Medidas: área e volume
- `are7` Área de triângulo, paralelogramo e trapézio (EF07MA31, EF07MA32).
- `ar27` Área por decomposição na malha (EF07MA31, EF07MA32).
- `vol7` Volume de bloco retangular e capacidade (EF07MA30).
- `med7` Medidas em situações reais (EF07MA29).

### Módulo 9 · Estatística e probabilidade
- `prb7` Experimentos aleatórios: frequência e probabilidade (EF07MA34).
- `med97` Média aritmética e amplitude (EF07MA35).
- `gra7` Gráfico de setores: ler e calcular a % (EF07MA37).
- `pes7` Pesquisa amostral e organização em tabela (EF07MA36).

---

## 4. 8º ANO · 9 módulos, 36 unidades, 180 fases

### Módulo 1 · Potências, raízes e notação científica
- `not8` Notação científica (EF08MA01).
  - Exemplo: 3,2 × 10⁵ = ?, e o contrário (opc).
- `pot8` Propriedades das potências e expoente negativo (EF08MA01).
- `rai8` Raiz quadrada e cúbica, e potência com expoente fracionário (EF08MA02).
- `dzp8` Dízimas periódicas e a fração geratriz (EF08MA05).

### Módulo 2 · Contagem e porcentagem
- `prc8` Princípio multiplicativo (EF08MA03).
  - Senhas, roupas e placas; usar `D.arranjo` no nível 1.
- `pct8` Porcentagens sucessivas (EF08MA04).
  - Exemplo: aumento de 10% e depois desconto de 10% (opc: "volta ao preço?").
- `juc8` Juros simples × compostos (EF08MA04), com tabela mês a mês.
- `raz8` Razões e taxas: velocidade e densidade (EF08MA04, EF08MA12).

### Módulo 3 · Expressões e polinômios
- `vnu8` Valor numérico de expressões (EF08MA06).
- `mon8` Monômios e polinômios: somar e multiplicar (EF08MA06).
- `pnt8` Produtos notáveis com área de quadrados (EF08MA06).
  - Usar (a+b)² = a²+2ab+b² com o desenho do quadrado dividido.
- `fat8` Fatoração simples: fator comum (EF08MA06).

### Módulo 4 · Equações e sistemas
- `eq18` Equação do 1º grau e reta no plano (EF08MA07).
  - Exemplo: os pontos de y = 2x + 1.
- `sis8` Sistemas 2×2 (EF08MA08).
  - Substituição; problemas de "galinhas e coelhos".
- `eq28` Equação do 2º grau do tipo ax² = b (EF08MA09).
- `ine8` Inequações simples (EF08MA08). Opc: "x > ?".

### Módulo 5 · Grandezas proporcionais e sequências
- `dpr8` Variação direta e inversamente proporcional (EF08MA12, EF08MA13).
  - Ler a tabela e completar.
- `npr8` Não proporcional: reconhecer (EF08MA12). Opc.
- `seq8` Sequências recursivas e não recursivas (EF08MA10, EF08MA11).
- `fun8` Tabela → fórmula (EF08MA11).
  - Exemplo: "táxi: 5 + 2 por km".

### Módulo 6 · Geometria: congruência e construções
- `cgr8` Casos de congruência de triângulos (EF08MA14).
  - LLL, LAL, ALA e LAAo (opc com desenhos).
- `bis8` Mediatriz e bissetriz (EF08MA15).
  - Opc: "qual ponto está à mesma distância?"
- `pol8` Polígonos regulares: construção e ângulos de 30°, 45°, 60° e 90° (EF08MA15, EF08MA16).
- `trf8` Transformações: reflexão, rotação e translação (EF08MA18).

### Módulo 7 · Lugares geométricos e quadriláteros
- `qdr8` Propriedades dos quadriláteros (EF08MA14).
- `lug8` Circunferência como lugar geométrico (EF08MA17).
- `ain8` Ângulos internos e externos de polígonos (EF08MA16).
- `ang8` Ângulos em triângulo isósceles e equilátero (EF08MA14).

### Módulo 8 · Área, volume e capacidade
- `are8` Área do círculo (EF08MA19).
  - Usar A = πr², com π ≈ 3,14 e `virgula`.
- `afi8` Área de figuras compostas (EF08MA19).
- `vol8` Volume de cilindro e bloco (EF08MA20, EF08MA21).
- `cap8` Volume ↔ capacidade: 1 dm³ = 1 L (EF08MA21).

### Módulo 9 · Estatística e probabilidade
- `prb8` Probabilidade: soma das probabilidades = 1 (EF08MA22).
- `mmm8` Média, moda e mediana (EF08MA25).
- `amo8` Amostra e população; tipos de variável (EF08MA24, EF08MA26).
- `gra8` Escolher o gráfico certo e interpretar (EF08MA23, EF08MA27).

---

## 5. 9º ANO · 9 módulos, 36 unidades, 180 fases

### Módulo 1 · Números reais
- `irr9` Racionais e irracionais (EF09MA01). Opc: "√2 é racional?"
- `rrt9` Reais na reta: localizar √ (EF09MA02).
  - Exemplo: entre quais inteiros fica √20?
- `pot9` Potências com expoente fracionário e radicais (EF09MA03).
- `ncs9` Notação científica em problemas (EF09MA04).

### Módulo 2 · Porcentagem e matemática financeira
- `pct9` Porcentagens sucessivas (EF09MA05).
- `jur9` Juros compostos com tabela (EF09MA05).
- `inf9` Inflação, desconto e prestação (EF09MA05).
- `raz9` Razões entre grandezas de espécies diferentes (EF09MA07).
  - Velocidade, densidade e escala.

### Módulo 3 · Funções
- `fun9` Função: tabela, fórmula e gráfico (EF09MA06).
- `afi9` Função afim: coeficientes e gráfico (EF09MA06).
- `lin9` Ler o gráfico: crescente, decrescente e zero (EF09MA06).
- `prp9` Proporcionalidade como função linear (EF09MA08).

### Módulo 4 · Equações do 2º grau
- `fat9` Fatoração e produtos notáveis (EF09MA09).
- `eq29` Equação do 2º grau incompleta (EF09MA09).
- `bha9` Fórmula de Bhaskara: Δ e raízes (EF09MA09).
  - Usar uma conta para Δ e opc para as raízes.
- `pq29` Problemas com equação do 2º grau (EF09MA09).
  - Área e número.

### Módulo 5 · Semelhança e Tales
- `sem9` Figuras semelhantes: razão de semelhança (EF09MA12).
- `tal9` Teorema de Tales: feixe de paralelas (EF09MA10).
- `stg9` Semelhança de triângulos: sombra e altura (EF09MA12).
- `esc9` Escalas e mapas (EF09MA12).

### Módulo 6 · Relações métricas e Pitágoras
- `pit9` Teorema de Pitágoras (EF09MA13, EF09MA14).
  - Usar ternas 3-4-5, 6-8-10, 5-12-13 e 8-15-17.
- `ppr9` Pitágoras em problemas: escada e diagonal (EF09MA14).
- `rmt9` Relações métricas no triângulo retângulo (EF09MA13).
- `dis9` Distância entre dois pontos no plano (EF09MA16).

### Módulo 7 · Circunferência e polígonos
- `ain9` Ângulo inscrito e central (EF09MA11).
- `pir9` Polígonos regulares inscritos (EF09MA15).
- `cir9` Comprimento e área do círculo (EF09MA15).
- `pmd9` Ponto médio de um segmento (EF09MA16).

### Módulo 8 · Volume e vistas
- `vpr9` Volume de prismas e cilindros (EF09MA19).
- `vis9` Vistas ortogonais (EF09MA17).
- `uni9` Unidades de medida muito grandes e muito pequenas (EF09MA18).
  - Byte, ano-luz e nanômetro.
- `cap9` Volume e capacidade em problemas (EF09MA19).

### Módulo 9 · Estatística e probabilidade
- `prb9` Eventos dependentes e independentes (EF09MA20).
- `gra9` Gráficos enganosos na mídia (EF09MA21).
  - Opc: "o que está errado neste gráfico?"
- `mmm9` Média, moda, mediana e amplitude (EF09MA22).
- `pes9` Pesquisa amostral: relatório (EF09MA23).

---

## 6. Atividades dos livros (Caderno do Futuro, IBEP) associadas às habilidades e unidades

Use o livro como **banco de exercícios**: tipo de questão, números típicos e problemas. Leia as páginas indicadas e transforme cada tipo de exercício em um gerador com parâmetros.

- **Não copie** o enunciado nem as ilustrações do livro, porque têm direitos autorais. Escreva questões próprias com a mesma ideia.
- Verbos mais usados nos livros:
  - 6º: "Complete", "Calcule", "Determine", "Represente", "Assinale", "Associe".
  - 7º: "Determine", "Resolva", "Calcule", "Efetue".
  - 8º: "Efetue", "Assinale", "Desenvolva", "Fatore".
  - 9º: "Calcule", "Determine", "Resolva", "Simplifique".
- Como converter cada tipo:
  - "Complete" e "Calcule" viram `conta`.
  - "Assinale" e "Associe" viram `opc`.
  - "Represente" vira tocar no ponto ou na figura (`[data-v]` no desenho).
  - "Problemas" viram questão com historinha no `p`. Um problema por tela, com números sorteados.

### 6º ano (Caderno do Futuro 6, 120 p.)
| Capítulo · seção (página) | Atividades típicas no livro | Habilidade BNCC | Unidade do plano |
| --- | --- | --- | --- |
| 1 · Sequências (4) | descobrir o próximo elemento | EF06MA34 (fluxograma/sequência) | `flx6` |
| 1 · Números naturais, sucessor/antecessor, ordem (6–8) | completar sucessor e antecessor, comparar com < e > | EF06MA01 | `snd6` |
| 1 · Reta numérica (8) | marcar números na reta | EF06MA01 | `ret6` |
| 1 · Sistema de numeração decimal (10) | valor posicional, decompor, ler | EF06MA01, EF06MA02 | `snd6` |
| 2 · Adição, subtração, multiplicação, divisão (14–31) | contas armadas, termos da operação, propriedades, problemas | EF06MA03 | `ope6` |
| 2 · Expressões numéricas (35) | resolver com parênteses e colchetes | EF06MA03 | `ope6` (N3–N4) |
| 3 · Potenciação e radiciação (37–42) | calcular potências, quadrados, raiz exata | EF06MA03 | `pot6` |
| 4 · Múltiplos e divisores (46–48) | listar múltiplos e divisores | EF06MA05 | `mul6` |
| 4 · Critérios de divisibilidade (49) | assinalar números divisíveis | EF06MA04 | `cdv6` |
| 4 · Números primos (53) | primo ou composto, decompor em fatores | EF06MA05 | `pri6` |
| 4 · mdc e mmc (57–64) | calcular e resolver problemas | EF06MA06 | `mmc6` |
| 5 · Ideia e tipos de fração (68–70) | representar parte do todo, própria/imprópria/aparente | EF06MA07 | `fre6`, `fqt6` |
| 5 · Equivalentes, simplificação, comparação (73–75) | completar, simplificar, comparar | EF06MA07 | `fre6`, `fcm6` |
| 5 · Adição e subtração (76) | mesmo e diferente denominador | EF06MA10 | `fso6` |
| 5 · ×, ÷ e potência de frações, expressões, problemas (78–82) | calcular, fração de quantidade | EF06MA09 | `fqt6` |
| 6 · Frações decimais, operações com decimais (87–91) | fração ↔ decimal, contas | EF06MA08, EF06MA11 | `dec6`, `doe6`, `frd6` |
| 6 · Dízimas periódicas (97) | identificar dízima | EF06MA08 | `frd6` (N4, opc) |
| 7 · Curvas, ponto, reta, plano, segmento, semirreta (101–104) | identificar e nomear | EF06MA22 | `ret76` |
| 7 · Perímetro e área (105–106) | calcular na malha | EF06MA24, EF06MA29 | `per6` |
| 8 · Medidas de comprimento, área, volume, capacidade, massa (111–118) | converter unidades, problemas | EF06MA24 | `cmp6`, `vol6` |
| (não está no livro) | porcentagem, plano cartesiano, polígonos, ângulos, probabilidade, gráficos | EF06MA13, EF06MA16–21, EF06MA25–33 | crie a partir da BNCC |

### 7º ano (Caderno do Futuro 7, 120 p.)
| Capítulo · seção (página) | Atividades típicas | BNCC | Unidade |
| --- | --- | --- | --- |
| 1 · Conjunto Z, sucessor, opostos, consecutivos, módulo (4–10) | ler números negativos, temperaturas, opostos, módulo | EF07MA03 | `int7`, `cmp7` |
| 2 · Adição e subtração em Z (12–15) | mesmo sinal e sinais diferentes, expressões | EF07MA04 | `soi7` |
| 2 · ×, ÷, potência e raiz em Z (16–24) | regra de sinais, potência de negativo | EF07MA04 | `mui7` |
| 3 · Racionais: frações e decimais, operações, potência, raiz, expressões (25–36) | calcular com frações e decimais negativos | EF07MA10, EF07MA11, EF07MA12 | `rac7`, `orr7`, `opr7` |
| 4 · Equações e equação de 1º grau (39–48) | resolver ax + b = c, verificar a raiz | EF07MA18 | `eq17`, `eq27` |
| 4 · Problemas com equações de 1º grau (49) | traduzir e resolver | EF07MA13, EF07MA18 | `var7`, `eq37` |
| 5 · Inequação de 1º grau (56–57) | resolver e dar o conjunto solução | (extra; BNCC 8º) | opcional em `eq27` N4 |
| 6 · Sistemas de equações (62–71) | substituição e adição, problemas | EF08MA08 | use no 8º: `sis8` |
| 7 · Razão, velocidade média, densidade, escala, proporção (74–76) | calcular razões e escalas | EF07MA09, EF07MA17 | `fop7`, `prp7` |
| 8 · Regra de três simples e composta (79–82) | direta e inversa, problemas | EF07MA17 | `prp7` |
| 9 · Porcentagem e juro simples (85–88) | % de quantidade, juros | EF07MA02 | `pct7` |
| 10 · Ângulos: medidas, conversão, operações (91–93) | graus e minutos, somar ângulos | EF07MA23 | `ang7` |
| 10 · Reto, agudo, obtuso, congruentes, complementares e suplementares (96–97) | classificar e achar o complemento | EF07MA23 | `ang7` |
| 10 · Triângulos, quadriláteros (101–103) | classificar, soma dos ângulos | EF07MA24, EF07MA27 | `tri7`, `ain7` |
| 10 · Circunferência, arco, corda e diâmetro (105) | identificar elementos, comprimento | EF07MA22, EF07MA33 | `cir7` |
| 10 · Sólidos e corpos redondos (111–113) | faces, arestas, vértices | (revisão 6º) | `vol7` N1 |
| (não está no livro) | simetrias, área, estatística, probabilidade | EF07MA19–21, EF07MA31–37 | crie a partir da BNCC |

### 8º ano (Caderno do Futuro 8, 104 p.)
| Capítulo · seção (página) | Atividades típicas | BNCC | Unidade |
| --- | --- | --- | --- |
| 1 · Racionais e irracionais (4) | classificar números, dízimas | EF08MA05 | `dzp8` |
| 2 · Propriedades em R e da potenciação (7–9) | aplicar propriedades | EF08MA01 | `pot8` |
| 3 · Valor numérico e termo algébrico (12–14) | calcular o valor numérico, coeficiente e parte literal | EF08MA06 | `vnu8` |
| 4 · Monômio, binômio, trinômio, grau (16–17) | classificar e dar o grau | EF08MA06 | `mon8` |
| 5 · Operações com polinômios (21–31) | somar, multiplicar, dividir | EF08MA06 | `mon8` |
| 6 · Produtos notáveis (34–36) | desenvolver (a+b)², (a−b)², (a+b)(a−b) | EF08MA06 | `pnt8` |
| 7 · Fatoração (38–40) | fator comum, agrupamento, diferença de quadrados, trinômio | EF08MA06 | `fat8` |
| 8 · mdc e mmc de polinômios (44–45) | — | (além da BNCC) | opcional |
| 9 · Frações algébricas (47–55) | simplificar e operar | (além da BNCC) | opcional |
| 10 · Equações fracionárias e literais (58–60) | resolver | EF08MA07 | `eq18` N4 |
| 11 · Ângulos entre paralelas e transversal (63) | achar os ângulos | EF08MA14 | `ang8` |
| 11 · Polígonos, triângulos, congruência, pontos notáveis, existência (70–82) | casos de congruência, medianas e bissetrizes | EF08MA14, EF08MA15 | `cgr8`, `bis8` |
| 11 · Quadriláteros e classificação (83–87) | propriedades | EF08MA14 | `qdr8` |
| 11 · Soma dos ângulos internos, regular, ângulo externo (88–93) | calcular | EF08MA16 | `ain8`, `pol8` |
| 11 · Semelhança de polígonos (96) | razão de semelhança | (base para o 9º) | `trf8` N4 |
| (não está no livro) | notação científica, contagem, porcentagem, sistemas, área do círculo, volume, estatística | EF08MA01–04, EF08MA08, EF08MA19–27 | crie a partir da BNCC (para sistemas, use o cap. 6 do livro do 7º) |

### 9º ano (Caderno do Futuro 9, 112 p.)
| Capítulo · seção (página) | Atividades típicas | BNCC | Unidade |
| --- | --- | --- | --- |
| 1 · Raiz enésima e simplificação de radicais (4–9) | calcular raízes, simplificar | EF09MA03 | `pot9` |
| 2 · Operações com radicais e racionalização (11–18) | somar, multiplicar, racionalizar | EF09MA03 | `pot9` N3–N4 |
| 3 · Equações do 2º grau incompletas e completas (20–24) | resolver e achar coeficientes | EF09MA09 | `eq29`, `bha9` |
| 3 · Discussão das raízes, soma e produto, formar a equação (31–38) | Δ > 0, = 0, < 0; S e P | EF09MA09 | `bha9` N3–N4 |
| 4 · Equações biquadradas e irracionais (39–41) | — | (além da BNCC) | opcional |
| 5 · Sistemas de equações (44) | resolver | (revisão 8º) | `pq29` N4 |
| 6 · Produto cartesiano, função, valor numérico, 1º grau, quadrática (47–55) | f(x) para x dado, gráfico | EF09MA06 | `fun9`, `afi9`, `lin9` |
| 7 · Inequações do 2º grau (59) | — | (além da BNCC) | opcional |
| 8 · Razão entre segmentos, Tales, triângulos semelhantes (62–66) | calcular x no feixe e na semelhança | EF09MA10, EF09MA12 | `tal9`, `sem9`, `stg9` |
| 9 · Relações métricas e Pitágoras (68–75) | calcular lados, problemas | EF09MA13, EF09MA14 | `rmt9`, `pit9`, `ppr9` |
| 9 · Relações trigonométricas (81) | seno, cosseno e tangente com tabela | (extra) | opcional: `ppr9` N4 |
| 10 · Relações métricas em triângulo qualquer (87) | classificar pelos ângulos | EF09MA13 | `rmt9` N4 |
| 11 · Relações métricas na circunferência e nos polígonos regulares (88–95) | cordas, apótema | EF09MA11, EF09MA15 | `ain9`, `pir9` |
| 11 · Áreas de figuras planas (104) | calcular áreas | EF09MA15 | `cir9` |
| (não está no livro) | números reais na reta, financeira, vistas, unidades, estatística | EF09MA01–02, EF09MA05, EF09MA07, EF09MA17–23 | crie a partir da BNCC |

## 7. Ordem de trabalho sugerida

Faça **um ano por vez**: 6º, 7º, 8º e 9º. Para cada ano:

1. Antes de começar o 7º ano, acrescente a tecla "−" no motor (ver a regra 4).
2. Escreva os 9 módulos do ano, com 36 unidades.
3. Rode a fuzz, o audio e o jogador do ano, no PC e no celular. Revise os prints.
4. Faça merge na `main` e avise o Matheus com o link: https://profmatheusbaez.github.io/trilha-matematica-anos-iniciais/

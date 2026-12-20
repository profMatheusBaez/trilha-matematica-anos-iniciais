# Plano de atividades · Ciências, 1º ao 9º ano

Este plano é para a IA que vai construir as trilhas de Ciências (ChatGPT, Codex ou outra). Ele segue **o mesmo padrão** das trilhas de Matemática, Português, História e Geografia. Antes de começar, leia nesta ordem:
1. [`AGENTS.md`](../AGENTS.md): o projeto, o método e o fluxo de trabalho.
2. [`docs/plano/00-MOTOR-E-CODIGO.md`](plano/00-MOTOR-E-CODIGO.md): o motor `U()`, os tipos de questão, os desenhos e os testes. **Vale igual para Ciências.**
3. [`docs/PLANO-PORTUGUES.md`](PLANO-PORTUGUES.md), seções 1 e 2: as regras das disciplinas novas.
4. Este arquivo e o modelo testado [`docs/modelos/cie-modelo.js`](modelos/cie-modelo.js).

Fontes analisadas, página por página:
- **Caderno do Futuro, Ciências (IBEP, 2013), livros do professor, "CF1" a "CF9".**
  - 1º ao 5º ano: o livro é dividido em **blocos**, cada um com um quadro "CONTEÚDO" e um "Lembre que". CF1 80 p. (9 blocos), CF2 96 p. (10 blocos), CF3 96 p. (13 blocos), CF4 96 p. (9 blocos), CF5 96 p. (10 blocos).
  - 6º ao 9º ano: o livro é dividido em **capítulos** e os PDFs são **escaneados** (sem texto): foram lidos com OCR. CF6 104 p., CF7 112 p., CF8 102 p., CF9 112 p.
  - Atenção: os livros de 6º a 9º são **anteriores à BNCC** e organizados do jeito antigo:
    - **6º** é Terra, água, ar e Ecologia.
    - **7º** é seres vivos.
    - **8º** é corpo humano.
    - **9º** é Química e Física.
  - A BNCC distribui os temas de outro jeito. **Este plano segue a BNCC** e diz de que livro e página vem cada conteúdo, mesmo quando o conteúdo está no livro de outro ano.
  - São cerca de 890 páginas e uns 1.100 exercícios.
- Planejamentos BNCC de Ciências do prof. Leonardo Portal (1º ao 9º ano).
  - O planejamento do 8º ano só lista do EF08CI01 ao EF08CI11. Os códigos abaixo seguem a BNCC oficial, que vai até o EF08CI16.
  - Confira cada código antes de publicar.

Os livros e os planejamentos **não** estão no repositório (direitos autorais). Use do livro o **tipo** de exercício e o **conteúdo** (conceitos, fatos, experimentos). Nunca copie textos, esquemas, ilustrações nem cruzadinhas inteiras: os desenhos do app são próprios (seção 2.4).

### O que o livro pede, em números (contagem dos enunciados, todas as páginas)
| Tipo de exercício no livro | 1º–5º | 6º–9º |
| --- | --- | --- |
| "Como / Qual / Por que / Cite / Responda / O que é" | ~45% | ~40% |
| "Complete as frases / o esquema" | ~15% | ~15% |
| "Assinale, marque com X, pinte, circule" | ~15% | ~8% |
| "Classifique / separe nas colunas / relacione / associe" | ~10% | ~12% |
| "Numere em ordem / as etapas" (ciclos, germinação, digestão) | ~4% | ~5% |
| Esquemas para nomear (corpo, planta, célula, olho, ciclo da água, circuito) | ~4% | ~8% |
| Cruzadinha ("HORIZONTAIS/VERTICAIS") e caça-palavras | ~3% | ~7% |
| Cálculo (densidade, velocidade, força, trabalho, consumo, temperatura) | ~0% | ~5% (quase tudo no CF9) |
| "Pesquise, recorte, cole, desenhe, faça a experiência" | ~15% | ~3% |

Conclusão: Ciências vira **conceitos** (C), **classificar** (K), **toque no esquema** (T), **ciclos e sequências** (S) e **cálculo** (N). Os experimentos do livro viram "o que acontece se…?": uma previsão antes do resultado, mostrada em cenas.

---

## 1. Regras que valem para todas as unidades

1. **9 módulos × 4 unidades × 5 fases = 180 fases por ano.** Cada módulo tem 20 fases (Conheça → Faça igual → Varie → Sem ajuda → Desafio).
2. **90% jogam sem som.** O `p` tem toda a informação do `s`: nome do órgão, do animal e da etapa escritos na tela. No 1º e no 2º ano, as respostas são desenhos.
3. **Cabe no celular** (390×844), sem rolar. Esquemas com no máximo 8 pontos de toque.
4. **Uma ação por tela.** Leitura de até 3 linhas (1º–5º) ou 5 linhas (6º–9º).
5. **Do fenômeno ao conceito** (método da skill): primeiro o que o aluno vê (o gelo derretendo, a roupa secando), depois o nome ("fusão", "vaporização"). Termo técnico com o sentido simples entre parênteses na primeira vez: "herbívoro (come só plantas)".
6. **Ciência correta.** Nada de "o coração fica à esquerda" (fica no centro do peito, um pouco à esquerda); "baleia é peixe" é pegadinha a ser **corrigida**, nunca ensinada. Confira dados e números (o livro é de 2013: o Plutão já é planeta-anão).
7. **Saúde e corpo com cuidado** (5º e 8º ano: puberdade, reprodução, métodos contraceptivos, ISTs, drogas):
   - linguagem científica e respeitosa;
   - esquemas simples, sem desenho realista do corpo;
   - nada de piada;
   - o Conheça explica e a pergunta é de conceito.
   - Avise o Matheus antes de publicar esses módulos, porque a escola pode querer revisar.
8. **Sem experimento perigoso.** Fogo, eletricidade de tomada e produtos químicos aparecem só como cena e pergunta, nunca como "faça em casa".

## 2. Código: como encaixar Ciências no app que já existe

### 2.0 Referência do código (onde está cada coisa)

**Modelo pronto e testado:** [`docs/modelos/cie-modelo.js`](modelos/cie-modelo.js).
- Testado em 20/12/2026 carregado no app:
  - fuzz com 42 mil questões sem problemas;
  - jogador no PC e no celular (1º, 3º, 5º e 8º ano) com `errors: none` e `cortes: 0`.
- Copie esse arquivo para começar cada `conteudo/cieN.js`. Ele tem os padrões que cobrem o plano:

| Padrão | Função/unidade no modelo | Usado em |
| --- | --- | --- |
| **V** · Escolha com desenhos, para quem não lê ("toque no ser vivo") | `ser(k)` + unidade `vivo` (`viv1c`); também usa `D.objeto` | 1º e 2º ano: vivo/não vivo, natural/fabricado, higiene, alimentos, animais |
| **K** · Classificar: N1 "em que grupo fica?" com 2 grupos e ajuda → N2 3 grupos → N3 "qual destes é do grupo X?" → N4 V ou F | `classifica({ano,id,title,bncc,BANCO:[[item,grupo]],GRUPOS})` + unidade `ani` (`ani3c`) | Grupos de animais, estados físicos, renovável/não, condutor/isolante, misturas, reinos, ácido/base… |
| **T** · Toque no esquema (botões `?` sobre a figura) | `corpo(quais, rotulo)` + `orgaos` (`org5c`); `cicloAgua(rotulo)` + `agua` (`agu5c`) N1–N2 | Corpo, planta, célula, olho, ciclo da água, circuito, camadas da Terra |
| **S** · Ciclo e mudança de estado: "de X para Y, que nome tem?" e "que mudança é essa?" com exemplo do dia a dia | unidade `agua` (`agu5c`) N3–N4 (`MUD = [[de, para, nome]]`) | Mudanças de estado, ciclo de vida, digestão, fases da Lua, ciclo das estrelas |
| **C** · Banco de conceitos (O que é / V ou F / relacione) | `conceitos({...})` + unidade `sis` (`sis5c`) | A maioria das unidades do 3º ao 9º |
| **N** · Cálculo com resposta numérica (`conta`) | unidade `ener` (`ene8c`): Wh = W × h; Wh → kWh; custo | Densidade, velocidade, força, peso, trabalho, potência, consumo, temperatura |

Código do motor que você vai usar (mesmas linhas citadas em [`plano/00-MOTOR-E-CODIGO.md`](plano/00-MOTOR-E-CODIGO.md)):

| O quê | Onde |
| --- | --- |
| `U(sp)`: cria a unidade de 5 fases | `index.html` ~1627 |
| `MOD(ano, nome, unidades, disc)`: aqui `disc = 'cie'` | `index.html` ~1636 |
| `GEN.G`: confere `ans` (no `opc`, a certa em `opts` ou num `data-v` do `pic`; no `conta`, só dígitos ou `'3,5'` com `virgula:true`) | `index.html` ~1637–1645 |
| `RENDER.G`: desenha `opc` e `conta`; o clique vale para qualquer `#scene [data-v]` | `index.html` ~1650–1667 |
| Classes dos botões `opc`: `txt`, `cenas`, `mini`, `fila`, `grandes` | CSS `.gopts.*` ~297–331 |
| Página inicial: `DISC` já tem `cie` (cor e ilustração) | `index.html` ~680–728 |
| `api` recebida pelo arquivo | `index.html` ~1716 |
| Desenhos que já servem a Ciências: `D.termometro(t)` (−10 a 40 °C), `D.objeto`, `D.OBJNOME`, `D.crianca`, `D.calendario`, `D.relogio`, `D.balanca`, `D.regua`, `D.barras`, `D.tabela` | `conteudo/desenhos.js` |
| Questão decimal no teclado (densidade 2,5) | `virgula:true` em `conteudo/ano5.js` (procure `virgula`) |
| Jogador só de Ciências | `DISC=cie ANO=5 node testes/jogador.mjs` |

**Atenção (aprendido no teste):**
- Tudo que o aluno toca é **`<button data-v>` HTML**. O jogador usa `el.click()`, que não existe em SVG. Por isso os esquemas do modelo são um SVG com botões HTML posicionados em `%` por cima, como em `corpo()` e `cicloAgua()`.
- No esquema, os botões mostram `?` nas fases de pergunta e o nome só no Conheça (`rotulo=true`). Se o nome aparecesse no botão, a resposta ficaria entregue.
- O esquema do corpo precisa de pelo menos 300 px no PC; com menos, os botões se encostam.

### 2.1 Disciplina no `MOD`
```js
MOD(5, 'Módulo 2 · Água', [agu5c, veg5c, eco5c, mud5c], 'cie');
```
A série acende sozinha na página inicial.

### 2.2 Arquivos e IDs
- `conteudo/cie1.js` … `conteudo/cie9.js`, um por ano.
- IDs terminam em **`c` + ano**: `viv1c`, `ani3c`, `agu5c`, `ene8c`.
- `<script src>` no `index.html`, `FILES` no `sw.js` (suba o `CACHE`) e `README.md`.
- Testes:
  - `N=200 node testes/fuzz.mjs`
  - `node testes/audio.mjs`
  - `DISC=cie ANO=N node testes/jogador.mjs`
- `conceitos()` e `classifica()` são as mesmas funções dos modelos de História e Geografia: ponha todas num arquivo comum (`conteudo/comum.js`) em `api`.

### 2.3 Do livro para o app

| No livro | No app |
| --- | --- |
| "O que é / Para que serve / Cite / Explique" | **C**: "O que é: [explicação]?" com 3 nomes, ou "[Nome] é…" com 3 explicações |
| "Classifique / Separe nas colunas / Pinte de azul os…" | **K**: um item por tela, "em que grupo fica?" |
| "Escreva os nomes das partes indicadas" (corpo, planta, célula, olho) | **T**: toque no `?` da parte pedida; no N4, "qual parte faz [função]?" |
| "Numere as etapas / Coloque em ordem" | **S**: "O que vem depois de [etapa]?" com 3 opções, ou "qual vem primeiro?" |
| "Complete as frases" | `opc` `txt`: a frase com `<u>&nbsp;?&nbsp;</u>` e 3 palavras |
| "Assinale V ou F / as afirmações corretas" | **C** N2 ou **K** N4: uma afirmação por tela |
| "Relacione as colunas" | **C**: um par por questão |
| "Calcule a densidade / velocidade / força / o consumo" | **N**: `conta` com a fórmula no `eq` (`120 ÷ 40 = {?} g/cm³`) e números que dão resultado exato |
| "Faça a experiência e observe" | Previsão: cena "antes" e pergunta "o que vai acontecer?" (`opc` `cenas`); a resposta mostra a cena "depois" no `ok` |
| "Cruzadinha / caça-palavras" | **C** N1 com a pista como explicação |
| "Pesquise, recorte, cole, desenhe" | Não corrige sozinho. Troque por uma pergunta `opc` sobre a mesma ideia ou deixe para o professor fora do app |

### 2.4 Desenhos novos (passe do modelo para `conteudo/desenhos.js`)
Estilo de `desenhos.js` (contorno `#163040`, cores chapadas, `class="dsn"`, largura com `var(--z)`).
- **Prontos no modelo** (só mover):
  - `D.ser(nome)`: árvore, flor, peixe, pássaro, pedra e nuvem. Amplie o banco: gato, cachorro, sapo, borboleta, minhoca, cogumelo.
  - `D.corpo(quais, rotulo)`: 8 órgãos.
  - `D.cicloAgua(rotulo)`: 4 etapas.
- **A criar:**
  - `D.planta(quais, rotulo)`: raiz, caule, folha, flor, fruto, semente (1º–5º, 7º).
  - `D.celula(tipo, quais, rotulo)`: animal e vegetal; membrana, citoplasma, núcleo, parede, cloroplasto, vacúolo (6º, 8º).
  - `D.olho()` (córnea, cristalino, retina, nervo óptico) e `D.orelha()` (6º, 8º).
  - `D.camadasTerra()`: crosta, manto, núcleo externo e interno (6º, 7º).
  - `D.circuito(fechado, tipo)`: pilha, fio, lâmpada, interruptor; série/paralelo (5º, 8º).
  - `D.lua(fase)`: nova, crescente, cheia, minguante (3º–5º, 8º).
  - `D.sombra(hora)`: poste e sombra de manhã, ao meio-dia e à tarde (2º, 4º, 6º).
  - `D.estados(tipo)`: bolinhas juntas, soltas e espalhadas para sólido, líquido e gasoso (4º, 9º).
  - `D.cadeia(lista)`: setas entre seres (4º, 5º, 7º).
  - `D.alavanca(tipo)` (7º, 9º) e `D.ondas(comprimento)` (9º).
  - `D.alimento(nome)` e `D.higiene(obj)`: para o 1º–2º ano (escova, sabonete, toalha, pente; fruta, verdura, legume, doce).

### 2.5 Padrões de fase (N1 → N4)
- **V**: N1 2 desenhos e ajuda → N2 pergunta invertida ("o que NÃO é…") → N3 3 desenhos → N4 as duas perguntas misturadas.
- **K**: veja a função `classifica`. Banco com 12 a 20 itens; **pegadinhas no Conheça** (baleia, morcego, pinguim).
- **T**: N1 toque com ajuda da função → N2 toque sem ajuda → N3 "toque no que faz [função]" → N4 `opc` "qual parte faz [função]?".
- **S**: N1 "o que vem depois?" com ajuda da ordem → N2 "o que vem antes?" → N3 nome da etapa ("de sólido para líquido") → N4 exemplo do dia a dia ("o copo gelado fica molhado por fora").
- **N**: N1 a conta direta com ajuda da fórmula → N2 números maiores → N3 conversão (Wh → kWh, km/h, °C → K) → N4 conta inversa (achar o tempo, a massa ou o volume). Use números que dão divisão exata.

---

## 3. 1º ano · Eu, os seres vivos e o tempo (CF1, 80 p., 9 blocos)

O livro: natureza, seres vivos e elementos não vivos ("cole figuras", "numere", "do que os animais precisam", B1 p.4–9); corpo humano e órgãos dos sentidos ("circule as partes do corpo", "associe a imagem ao sentido", B2 p.10–14); animais: vertebrados, revestimento, reprodução, domésticos e silvestres ("pinte os terrestres, circule os aquáticos", "ligue cada animal ao modo como se locomove", B3 p.15–24); o ser humano e os animais (B4 p.25–27); vegetais e suas partes ("adivinhe o que sou", B5 p.28–30); alimentação (B6 p.31–34); cuidados com o corpo, higiene e lixo ("leve cada lixo para a lixeira correta", B7 p.35–40); recursos naturais: água, solo, ar (B8 p.41–49); a Terra, os movimentos e as estações (B9 p.50–56).

Habilidades: EF01CI01 a EF01CI06. **O 1º ano não lê:** respostas em desenho (`cls:'cenas'`).

| Módulo | Unidades (id · conteúdo · livro · BNCC · padrão) |
| --- | --- |
| 1 · Seres vivos | `viv1c` **Vivo ou não vivo (pronta no modelo)** (B1 p.4–9 · V) · `nat1c` Da natureza ou feito pelas pessoas (B1 p.4 · EF01CI01 · V) · `pla1c` Partes da planta: raiz, caule, folha, flor, fruto (B5 p.28–30 · T com `D.planta`) · `ond1c` Onde vive o animal: terra, água ou ar (B3 p.16 · V) |
| 2 · Animais | `cob1c` Pelos, penas ou escamas (B3 p.15–18 · V) · `nas1c` Nasce do ovo ou da barriga da mãe (B3 p.20 · V) · `dom1c` Doméstico ou silvestre (B3 p.21–24 · V) · `uti1c` O que o animal nos dá: leite, ovo, lã, mel (B4 p.25–27 · V) |
| 3 · Meu corpo | `cor1c` Partes do corpo: cabeça, tronco, braços, pernas (B2 p.10–11 · EF01CI02 · T na criança de frente) · `sen1c` Os cinco sentidos (B2 p.12–13 · EF01CI02 · V) · `qua1c` Que parte uso para ver, ouvir, cheirar (B2 p.13 · V) · `dif1c` Somos diferentes e iguais: respeito (EF01CI04 · V) |
| 4 · Higiene | `hig1c` Objetos de higiene (B7 p.36 · EF01CI03 · V com `D.higiene`) · `mao1c` Quando lavar as mãos (EF01CI03 · V) · `den1c` Escovar os dentes: o que vem depois (EF01CI03 · S com cenas) · `sau1c` Hábitos saudáveis: certo ou errado na cena (B7 p.35–39 · V) |
| 5 · Alimentação | `fru1c` Fruta, verdura ou legume (B6 p.31–32 · V) · `sad1c` Comer todo dia ou só às vezes (B6 p.33–34 · V) · `veg1c` Vem da planta ou do animal (B6 · V) · `lav1c` Lavar os alimentos e as mãos antes de comer (B6 p.31 · V) |
| 6 · Materiais | `mat1c` De que é feito: madeira, plástico, vidro, metal, papel (EF01CI01 · V) · `pro1c` Duro ou mole, transparente ou não (EF01CI01 · V) · `lix1c` Cada lixo na sua lixeira (B7 p.40 · T nas lixeiras, cores oficiais) · `reu1c` Reutilizar: o que dá para usar de novo (EF01CI01 · V) |
| 7 · Água, solo e ar | `agu1c` Para que usamos a água (B8 p.42–44 · V) · `eco1c` Economizar água: certo ou errado (B8 p.44 · V) · `sol1c` O que tem no solo (B8 p.46–47 · V) · `ar1c` Onde percebemos o ar: vento, bexiga, pipa (B8 p.48–49 · V) |
| 8 · Dia e noite | `dno1c` Dia ou noite: Sol e Lua no céu (B9 p.50–51 · EF01CI05 · V) · `per1c` Manhã, tarde ou noite (EF01CI05 · V) · `rot1c` O que faço em cada período (EF01CI05 · S) · `ceu1c` O que vemos no céu (B9 p.50 · V) |
| 9 · O tempo passa | `sem1c` Dias da semana (EF01CI06 · N com `D.calendario`; copie `tmp` de `ano1.js:150`) · `mes1c` Meses do ano (B9 p.55 · EF01CI06 · N) · `est1c` Estações: a árvore e a roupa (B9 p.54–55 · V) · `ont1c` Ontem, hoje e amanhã (EF01CI06 · N) |

---

## 4. 2º ano · Ambiente, animais, plantas e cuidados (CF2, 96 p., 10 blocos)

O livro: meio ambiente e seus componentes, como preservar (B1 p.4–11); seres vivos e reprodução (B2 p.12–15); animais: ciclo de vida, revestimento, locomoção, úteis, prejudiciais, peçonhentos e a dengue, domésticos e silvestres, herbívoros, carnívoros e onívoros (B3 p.16–30, o maior: "classifique cada animal", "decifre o código", caça-palavras); plantas: reprodução, partes, germinação, utilidade, horta, pomar e jardim (B4 p.31–43); extinção (B5 p.44–46); corpo e sentidos (B6 p.47–56); origem dos alimentos (B7 p.57–61); higiene e saúde (B8 p.62–68); dentição (B9 p.69–72); prevenção de doenças e acidentes, vacinas (B10 p.73–80).

Habilidades: EF02CI01 a EF02CI08.

| Módulo | Unidades (id · conteúdo · livro · BNCC · padrão) |
| --- | --- |
| 1 · Ambiente | `amb2c` Vivo e não vivo no ambiente (B1 p.4–9 · V) · `cui2c` Atitudes que preservam o ambiente (B1 p.10–11 · V) · `ext2c` Animais e plantas ameaçados de extinção (B5 p.44–46 · C com desenhos) · `aqs2c` O Sol aquece: o que esquenta mais, claro ou escuro, metal ou madeira (EF02CI08 · V) |
| 2 · Como vivem os animais | `cic2c` Ciclo de vida: nasce, cresce, reproduz, morre (B3 p.16–18 · S) · `loc2c` Anda, voa, nada, rasteja, salta (B3 p.20 · K) · `com2c` Herbívoro, carnívoro, onívoro (B3 p.29–30 · K) · `rev2c` Pelos, penas, escamas, carapaça (B3 p.21 · K) |
| 3 · Animais e nós | `uti2c` Animais úteis ao ser humano (B3 p.22–24 · C) · `pec2c` Peçonhentos e transmissores: aranha, escorpião, mosquito da dengue (B3 p.25–26 · C) · `dom2c` Doméstico ou silvestre (B3 p.27–28 · K) · `car2c` Características dos animais do cotidiano (EF02CI04 · C) |
| 4 · Plantas | `par2c` Partes da planta e para que servem (B4 p.33 · EF02CI06 · T) · `nec2c` Do que a planta precisa: água e luz (B4 p.34 · EF02CI05 · previsão "o que acontece se ficar no escuro?") · `ger2c` Da semente à planta: em ordem (B4 p.32, p.37 · S) · `hpj2c` Horta, pomar ou jardim (B4 p.43 · K) |
| 5 · Corpo | `cor2c` Partes do corpo (B6 p.47–49 · T) · `sen2c` Sentidos e órgãos (B6 p.53–56 · K) · `exe2c` Exercício, descanso e saúde (B6 p.49–50 · V) · `den2c` Dentes de leite e permanentes; escovar (B9 p.69–71 · C + N "quantos dentes de leite") |
| 6 · Alimentos | `ori2c` Origem animal, vegetal ou mineral (B7 p.57 · K) · `ind2c` Natural ou industrializado (B7 p.58 · K) · `vir2c` O que vira o quê: leite → queijo, trigo → pão, cana → açúcar (B7 p.57 · C) · `pra2c` Prato saudável (B7 p.60 · V) |
| 7 · Saúde | `hig2c` Higiene do corpo (B8 p.62–66 · V) · `cas2c` Higiene da casa e do lixo (B8 p.65 · V) · `vac2c` Para que servem as vacinas (B10 p.73 · C) · `doe2c` Como evitar doenças (B10 p.74 · V) |
| 8 · Acidentes e materiais | `aci2c` O que é perigoso em casa (B10 p.75 · EF02CI03 · V) · `alc2c` Remédio e produto de limpeza fora do alcance (EF02CI03 · V) · `ant2c` Objetos de antes e de hoje: de que eram feitos (EF02CI01 · S) · `usa2c` Qual material para cada uso: copo, guarda-chuva, panela (EF02CI02 · V) |
| 9 · Sol e sombra | `som2c` Onde fica a sombra (EF02CI07 · T com `D.sombra`) · `tam2c` Sombra comprida de manhã, curta ao meio-dia (EF02CI07 · S) · `pos2c` O Sol no céu: nasce, sobe, se põe (EF02CI07 · S) · `cal2c` Proteção do sol: boné, protetor, água (EF02CI08 · V) |

---

## 5. 3º ano · Som, luz, animais, Terra e saúde (CF3, 96 p., 13 blocos)

O livro: Universo, fases da Lua, movimentos da Terra (B1 p.4–11); orientação pelo Sol (B2 p.12–13); recursos naturais: ar, água, solo, subsolo e tipos de solo (B3 p.14–24, 24 exercícios); características dos seres vivos (B4 p.25–27); plantas: partes e reprodução (B5 p.28–35); animais aquáticos e terrestres, vertebrados, invertebrados, domésticos, úteis e nocivos (B6 p.36–47); equilíbrio ecológico e extinção (B7 p.48–49); ser humano e recursos naturais (B8 p.50–56); corpo: partes, respiratório, digestório, sentidos (B9 p.57–63); alimentação (B10 p.64–67); higiene (B11 p.68–70); transmissão de doenças e verminoses (B12 p.71–75); saneamento básico (B13 p.76–80). **O livro não tem som e luz**, que a BNCC pede: crie esses módulos só pela BNCC.

Habilidades: EF03CI01 a EF03CI10.

| Módulo | Unidades (id · conteúdo · livro · BNCC · padrão) |
| --- | --- |
| 1 · Som | `vib3c` O som vem da vibração (EF03CI01 · previsão com cenas: corda, tambor) · `alt3c` Forte ou fraco, agudo ou grave (EF03CI01 · K) · `fon3c` Fontes de som (EF03CI01 · C) · `ouv3c` Cuidar da audição: volume, fone (EF03CI03 · V) |
| 2 · Luz | `tra3c` Transparente, translúcido ou opaco (EF03CI02 · K) · `esp3c` Espelho reflete; sombra (EF03CI02 · previsão) · `vis3c` Cuidar da visão: luz, distância da tela (EF03CI03 · V) · `som3c` Como se forma a sombra (EF03CI02 · C) |
| 3 · Animais | `ani3c` **Grupos de vertebrados (pronta no modelo)** (B6 p.36–45 · EF03CI06 · K) · `inv3c` Invertebrados: insetos, aranhas, minhocas, moluscos (B6 p.44–46 · K) · `aqt3c` Aquático ou terrestre (B6 p.36 · K) · `utn3c` Úteis ou nocivos (B6 p.47 · K) |
| 4 · Vida dos animais | `cic3c` Ciclos de vida: sapo, borboleta, galinha (EF03CI05 · S) · `des3c` Como nascem e crescem os filhotes (EF03CI04 · C) · `equ3c` Equilíbrio e extinção (B7 p.48–49 · C) · `car3c` Características dos seres vivos (B4 p.25–27 · C) |
| 5 · Plantas | `par3c` Partes da planta (B5 p.28–33 · T) · `rep3c` Flor → fruto → semente → planta (B5 p.33–35 · S) · `fot3c` Do que a planta precisa para viver (B5 · C) · `uso3c` Para que usamos as plantas (B5 · K) |
| 6 · Terra e céu | `for3c` A forma da Terra: globo e mapa; água e terra (EF03CI07 · C) · `ceu3c` O que vemos no céu de dia e de noite (B1 p.4–6 · EF03CI08 · K) · `lua3c` Fases da Lua (B1 p.7–9 · S com `D.lua`) · `ori3c` O Sol nasce a leste: orientação (B2 p.12–13 · C) |
| 7 · Solo | `tso3c` Arenoso, argiloso, humífero (B3 p.20–24 · EF03CI09 · K) · `uss3c` Usos do solo: plantar, construir, extrair (EF03CI10 · K) · `rec3c` Recursos naturais: ar, água, solo, subsolo (B3 p.14–19 · C) · `hum3c` O ser humano e os recursos naturais (B8 p.50–56 · C) |
| 8 · Corpo | `crp3c` Partes do corpo e órgãos (B9 p.57 · T com `D.corpo`) · `res3c` Respiração: o caminho do ar (B9 p.58–60 · S) · `dig3c` Digestão: o caminho do alimento (B9 p.61–62 · S) · `ali3c` Alimentação: origem animal, vegetal, mineral (B10 p.64–67 · K) |
| 9 · Saúde | `hig3c` Higiene e hábitos saudáveis (B11 p.68–70 · V) · `ver3c` Verminoses: como pegamos e como evitar (B12 p.71–75 · C) · `san3c` Saneamento básico (B13 p.76–80 · C) · `agf3c` Água filtrada ou fervida (B13 · V) |

---

## 6. 4º ano · Matéria, cadeias alimentares, microrganismos e céu (CF4, 96 p., 9 blocos)

O livro: forma da Terra, movimentos, Lua, fases, eclipse, calendário e constelações (B1 p.4–19, 39 exercícios); matéria, estados físicos, água, ciclo e mudanças de estado (B2 p.20–29, com "teste"); atmosfera, ar e formação dos ventos (B3 p.30–33); crosta, solo, erosão, tipos de solo e vegetação (B4 p.34–40); som, luz e sombra, combustão e combustíveis (B5 p.41–50); animais nativos, domésticos e urbanos, peçonhentos, comportamento, nutrição de plantas e animais (B6 p.51–60); sistemas digestório, circulatório, respiratório, urinário e locomoção (B7 p.61–72); alimentos: origem, função, vitaminas, conservação (B8 p.73–82); poluição e saúde, tratamento da água, saneamento, energia elétrica e economia (B9 p.83–96).

Habilidades: EF04CI01 a EF04CI11.

| Módulo | Unidades (id · conteúdo · livro · BNCC · padrão) |
| --- | --- |
| 1 · Misturas e transformações | `mis4c` Misturas do dia a dia: dá para ver as partes? (EF04CI01 · K) · `aqr4c` O que acontece ao aquecer e resfriar (EF04CI02 · previsão) · `rev4c` Reversível ou irreversível (EF04CI03 · K) · `est4c` Sólido, líquido, gasoso (B2 p.20–23 · K com `D.estados`) |
| 2 · Água e ar | `cic4c` Ciclo da água (B2 p.24–26 · T com `D.cicloAgua`) · `mud4c` Mudanças de estado (B2 p.27–29 · S, copie N3–N4 de `agu5c`) · `atm4c` Atmosfera e propriedades do ar (B3 p.30–31 · C) · `ven4c` Brisa, ventania, furacão: como se forma o vento (B3 p.32–33 · S) |
| 3 · Cadeias alimentares | `cad4c` Quem come quem (EF04CI04 · S com `D.cadeia`) · `pcd4c` Produtor, consumidor, decompositor (EF04CI05 · K) · `dec4c` Decompositores e o ciclo da matéria (EF04CI06 · C) · `nut4c` Nutrição de plantas e animais (B6 p.57–58 · C) |
| 4 · Microrganismos | `mic4c` Microrganismos que ajudam: pão, iogurte, queijo (EF04CI07 · C) · `mdo4c` Microrganismos e doenças (EF04CI08 · C) · `pre4c` Prevenir: lavar, cozinhar, vacinar (EF04CI08 · V) · `con4c` Conservação dos alimentos (B8 p.80–81 · K) |
| 5 · Animais | `ndu4c` Nativo, doméstico ou urbano (B6 p.51–53 · K) · `pec4c` Peçonhentos e venenosos (B6 p.54–55 · C) · `cpt4c` Comportamento e ambiente (B6 p.56 · C) · `uti4c` Utilidade dos seres vivos (B6 p.59–60 · C) |
| 6 · Corpo | `dig4c` Sistema digestório (B7 p.61–64 · T com `D.corpo`) · `cir4c` Sistema circulatório (B7 p.65–66 · C) · `res4c` Sistema respiratório (B7 p.67–68 · S) · `uri4c` Sistema urinário e locomotor (B7 p.69–72 · C) |
| 7 · Alimentação | `fun4c` Energia, construção ou regulação (B8 p.73–76 · K) · `vit4c` Vitaminas e onde estão (B8 p.77–78 · C) · `org4c` Origem dos alimentos (B8 p.73 · K) · `sau4c` Alimentos e saúde (B8 p.82 · V) |
| 8 · Céu e orientação | `gno4c` Gnômon: a sombra mostra os pontos cardeais (EF04CI09 · T com `D.sombra`) · `bus4c` A bússola (EF04CI10 · C) · `lua4c` Fases da Lua e eclipse (B1 p.10–15 · S com `D.lua`) · `cal4c` Calendário: dia, mês, ano e ciclos (B1 p.16–19 · EF04CI11 · N) |
| 9 · Solo, som e energia | `sol4c` Solo e erosão (B4 p.34–40 · C) · `slz4c` Som, luz e sombra (B5 p.41–47 · K) · `cmb4c` Combustão e combustíveis (B5 p.48–50 · C) · `ene4c` Energia elétrica, economia e água tratada (B9 p.83–96 · V) |

---

## 7. 5º ano · Materiais, água, corpo e céu (CF5, 96 p., 10 blocos)

O livro: atmosfera, clima, ventos, chuva, neve, granizo e geada (B1 p.4–11); estações, dias e noites, pontos de referência, constelações e bússola (B2 p.12–18); mudanças de estado e o calor do Sol (B3 p.19–21); água na natureza, ciclo e interferências nos cursos d'água (B4 p.22–26); solo fértil, minerais e separação de misturas (B5 p.27–32); propriedades da matéria, reflexão da luz, gravidade, ímã e magnetismo terrestre (B6 p.33–41); bons e maus condutores de eletricidade, calor e som, a luz e a corrente elétrica (B7 p.42–50); reprodução humana, infância e adolescência, sistema nervoso e sentidos (B8 p.51–61); diferenças entre os animais, comportamento, alimentação e reprodução das plantas (B9 p.62–73); poluição sonora, cadeias alimentares e ação humana, medicamentos, fumo e álcool, primeiros socorros (B10 p.74–96).

Habilidades: EF05CI01 a EF05CI13.

| Módulo | Unidades (id · conteúdo · livro · BNCC · padrão) |
| --- | --- |
| 1 · Propriedades dos materiais | `pro5c` Propriedades gerais da matéria (B6 p.33–35 · EF05CI01 · C) · `cnd5c` Condutor ou isolante: eletricidade e calor (B7 p.42–46 · K) · `ima5c` O ímã atrai ou não atrai (B6 p.38–41 · K) · `fla5c` Afunda ou flutua (EF05CI01 · previsão) |
| 2 · Água | `agu5c` **Ciclo da água e mudanças de estado (pronta no modelo)** (B4 p.22–26, B3 p.19–21 · EF05CI02 · T + S) · `veg5c` Vegetação, chuva e rios (EF05CI03 · C) · `eco5c` Uso consciente da água (EF05CI04 · V) · `cur5c` Interferências nos rios: represas, desvios, poluição (B4 p.26 · C) |
| 3 · Consumo e materiais | `rrr5c` Reduzir, reutilizar, reciclar (EF05CI05 · K) · `sep5c` Separação de misturas: catação, peneira, filtração (B5 p.30–32 · K) · `sol5c` Solo fértil e minerais (B5 p.27–29 · C) · `ele5c` Corrente elétrica: o circuito acende? (B7 p.47–50 · T com `D.circuito`) |
| 4 · Nutrição do corpo | `org5c` **Órgãos do corpo (pronta no modelo)** (EF05CI06 · T) · `sis5c` **Sistemas do corpo (pronta no modelo)** (EF05CI06, EF05CI07 · C) · `cir5c` O caminho do sangue (EF05CI07 · S) · `car5c` Cardápio equilibrado (EF05CI08 · K grupos de alimentos) |
| 5 · Saúde | `dis5c` Distúrbios nutricionais: obesidade, desnutrição (EF05CI09 · C) · `med5c` Uso correto de medicamentos (B10 · V) · `fum5c` Fumo e álcool fazem mal (B10 · C) · `soc5c` Primeiros socorros: o que fazer (B10 · V) |
| 6 · Crescer | `ner5c` Sistema nervoso e sentidos (B8 p.56–61 · C) · `ado5c` Infância e adolescência: mudanças no corpo (B8 p.53–55 · C, linguagem respeitosa) · `rep5c` Reprodução humana em esquema (B8 p.51–52 · C; **avise o Matheus**) · `psn5c` Poluição sonora e audição (B10 · C) |
| 7 · Céu | `cst5c` Constelações: Cruzeiro do Sul, Órion (B2 p.16 · EF05CI10 · C) · `rot5c` Rotação: o Sol "anda" no céu (B2 p.13–14 · EF05CI11 · S) · `fas5c` Fases da Lua: cerca de 29 dias e meio (EF05CI12 · S + N "quantos dias de uma lua cheia à outra?" = 29 ou 30) · `ins5c` Luneta, periscópio, lupa (EF05CI13 · C) |
| 8 · Tempo e clima | `atm5c` Atmosfera e clima (B1 p.4–7 · C) · `pre5c` Chuva, neve, granizo, geada (B1 p.8–11 · K) · `est5c` Estações e dias longos no verão (B2 p.12–15 · C) · `bus5c` Bússola e magnetismo terrestre (B2 p.17–18, B6 p.41 · C) |
| 9 · Seres vivos | `dan5c` Diferenças e semelhanças entre animais (B9 p.62–65 · K) · `cpa5c` Comportamento animal (B9 p.66–68 · C) · `cad5c` Cadeia alimentar e ação humana (B9, B10 p.74–76 · S) · `pla5c` Reprodução das plantas: polinização (B9 p.70–73 · S) |

---

## 8. 6º ano · Matéria, célula, corpo e Terra (CF6, 104 p., 30 capítulos, escaneado)

O CF6 traz: noções de astronomia, o Universo e o Sistema Solar (cap.1–2 p.4–12); a estrutura da Terra e as rochas (cap.3 p.13); origem e composição do solo, preparo, preservação e erosão (cap.4–6 p.14–26); o solo e a saúde (cap.7 p.27–30); o subsolo brasileiro e as jazidas (cap.8 p.31–33); a água: composição e eletrólise, mudanças de estado, purificação, a água e a saúde (esquistossomose), densidade, flutuação, pressão, vasos comunicantes, energia e ciclo (cap.9–20 p.34–64); o ar: existência e propriedades, pressão atmosférica, ventos e brisas, composição, previsão do tempo, ar e saúde (cap.21–27 p.65–84); Ecologia: fundamentos, relações entre seres vivos e desequilíbrios (cap.28–30 p.85–104). Muitas cruzadinhas e "complete".

Habilidades: EF06CI01 a EF06CI14.

| Módulo | Unidades (id · conteúdo · livro · BNCC · padrão) |
| --- | --- |
| 1 · Misturas | `mis6c` Homogênea ou heterogênea (EF06CI01 · K) · `sep6c` Filtração, decantação, destilação, evaporação (EF06CI03; CF6 cap.12 p.40–42 · K "que método separa…") · `trq6c` Sinais de transformação química: gás, cor, calor (EF06CI02 · K) · `sin6c` Materiais sintéticos e seus impactos (EF06CI04 · C) |
| 2 · Água | `est6c` Estados e mudanças da água (cap.10 p.36–38 · S) · `den6c` Densidade d = m ÷ V (cap.16 p.47–50 · N, com `virgula:true` quando der decimal exato) · `flu6c` Flutuação e pressão da água (cap.17–18 p.51–55 · previsão) · `vas6c` Vasos comunicantes e caixa-d'água (cap.19 p.56–58 · C) |
| 3 · Água e saúde | `pur6c` Tratamento da água em ordem (cap.12 p.40–42 · S) · `doe6c` Doenças de veiculação hídrica (cap.14 p.43–45 · C) · `cic6c` Ciclo da água (cap.20 p.61–64 · T com `D.cicloAgua`) · `ele6c` Composição da água: H₂O e eletrólise (cap.9 p.34–35, p.46 · C + N "quantos átomos de H") |
| 4 · Ar | `exi6c` O ar existe e ocupa espaço (cap.21 p.65–68 · previsão) · `prs6c` Pressão atmosférica (cap.22 p.69–72 · C) · `ven6c` Ventos e brisas (cap.23 p.73–76 · S) · `cmp6c` Composição do ar: nitrogênio 78%, oxigênio 21% (cap.24 p.77–80 · N) |
| 5 · Célula | `cel6c` Célula: membrana, citoplasma, núcleo (EF06CI05 · T com `D.celula`) · `niv6c` Célula → tecido → órgão → sistema → organismo (EF06CI06 · S) · `plc6c` Unicelular ou pluricelular (EF06CI05 · K) · `mic6c` O microscópio (EF06CI05 · C) |
| 6 · Sistema nervoso e visão | `ner6c` Sistema nervoso: encéfalo, medula, nervos (EF06CI07 · T) · `olh6c` O olho e as lentes: miopia, hipermetropia (EF06CI08 · T com `D.olho`) · `loc6c` Ossos, músculos e nervos trabalham juntos (EF06CI09 · S) · `dro6c` Drogas e o sistema nervoso (EF06CI10 · C, sem tom moralista) |
| 7 · Terra | `cam6c` Camadas da Terra (EF06CI11; cap.3 p.13 · T com `D.camadasTerra`) · `roc6c` Rochas ígneas, sedimentares e metamórficas (EF06CI12; cap.3 · K) · `fos6c` Fósseis e como se formam (EF06CI12 · S) · `esf6c` A Terra é redonda: evidências (EF06CI13 · C) |
| 8 · Solo | `ori6c` Origem e composição do solo (cap.4 p.14–17 · S) · `ero6c` Erosão e preservação: curvas de nível, terraços (cap.5–6 p.18–26 · C) · `sau6c` Solo e saúde: verminoses (cap.7 p.27–30 · C) · `sub6c` Subsolo e jazidas minerais (cap.8 p.31–33 · C) |
| 9 · Céu e Ecologia | `ast6c` Universo e Sistema Solar (cap.1–2 p.4–12 · S ordem dos planetas) · `gno6c` Movimentos da Terra e sombras (EF06CI14 · T com `D.sombra`) · `rel6c` Relações ecológicas: predação, parasitismo, mutualismo (cap.29 p.89–96 · K) · `deq6c` Desequilíbrios ecológicos (cap.30 p.97–104 · C) |

---

## 9. 7º ano · Máquinas, calor, ambiente, saúde e Terra (CF7, 112 p., 26 capítulos, escaneado)

O CF7 é todo de seres vivos:
- características gerais (cap.1 p.4–9);
- vertebrados: mamíferos, aves, répteis, anfíbios, peixes (cap.2–6 p.10–30);
- invertebrados: equinodermos, moluscos, artrópodes, anelídeos, nematelmintos (lombriga, ancilóstomo), platelmintos, cnidários e poríferos (cap.7–13 p.31–55);
- reino vegetal: organização, flor, fruto, semente, raiz, caule, folha, criptógamos (cap.14–20 p.56–82);
- fungos, protistas (doença de Chagas), moneras e vírus (cap.21–24 p.83–100);
- ecossistemas (cap.25 p.101–106);
- evolução e eras geológicas (cap.26 p.107–112).

A BNCC do 7º pede outros temas (máquinas, calor, ambiente, atmosfera, placas). Por isso, os módulos 1 a 7 seguem a BNCC e usam o CF9 (física) e o CF6 (ar), e os módulos 8 e 9 aproveitam o CF7.

Habilidades: EF07CI01 a EF07CI16.

| Módulo | Unidades (id · conteúdo · livro · BNCC · padrão) |
| --- | --- |
| 1 · Máquinas simples | `ala7c` Alavancas: interfixa, inter-resistente, interpotente (EF07CI01; CF9 cap.23 p.76 · K com `D.alavanca`) · `vmc7c` Braço maior, força menor: F × braço (EF07CI01 · N) · `rol7c` Roldana, plano inclinado, roda e eixo (EF07CI01 · C) · `fer7c` Máquinas simples no dia a dia: tesoura, pinça, carrinho de mão (EF07CI01 · K) |
| 2 · Calor | `tmc7c` Temperatura × calor (EF07CI02 · C) · `eqt7c` Equilíbrio térmico: o café esfria, o gelo derrete (EF07CI02, EF07CI04 · previsão) · `cnd7c` Condutor ou isolante térmico (EF07CI03 · K) · `prp7c` Condução, convecção, radiação (EF07CI03 · K) |
| 3 · Combustíveis e tecnologia | `cmb7c` Fósseis ou renováveis (EF07CI05 · K) · `mqt7c` Máquinas térmicas: do vapor ao motor (EF07CI05 · S) · `ind7c` Revolução Industrial e mudanças no trabalho (EF07CI06 · C) · `tec7c` Tecnologia e qualidade de vida (EF07CI11 · C) |
| 4 · Ecossistemas | `ecs7c` Ecossistemas brasileiros: fauna e flora (EF07CI07; CF7 cap.25 p.101–106 · K "de que bioma é") · `imp7c` Impactos: desmatamento, queimada, poluição (EF07CI08 · C) · `ted7c` Cadeias e teias alimentares (CF7 cap.25 · S) · `ext7c` Espécies ameaçadas e unidades de conservação (EF07CI08 · C) |
| 5 · Saúde pública | `san7c` Saneamento e indicadores de saúde (EF07CI09 · N com `D.tabela`) · `vac7c` Vacinas: como funcionam e calendário (EF07CI10 · C) · `pro7c` Doenças por protozoários e vermes: Chagas, lombriga, esquistossomose (CF7 cap.11–12, 22 p.44–48, p.87 · C) · `vir7c` Vírus e bactérias: doenças e prevenção (CF7 cap.23–24 p.91–100 · K) |
| 6 · Atmosfera | `pol7c` Composição do ar e poluição (EF07CI12; CF6 cap.24 · C) · `efe7c` Efeito estufa (EF07CI13 · S) · `ozo7c` Camada de ozônio (EF07CI14 · C) · `aca7c` Ações para reduzir a poluição do ar (EF07CI12–14 · K) |
| 7 · Terra em movimento | `pla7c` Placas tectônicas e deriva continental (EF07CI16 · C) · `vul7c` Vulcões, terremotos e tsunamis (EF07CI15 · S) · `bra7c` Por que o Brasil tem poucos terremotos (EF07CI15 · C) · `era7c` Eras geológicas em ordem (CF7 cap.26 p.109–112 · S) |
| 8 · Seres vivos | `crv7c` Características dos seres vivos (CF7 cap.1 p.4–9 · C) · `vrt7c` Classes de vertebrados (CF7 cap.2–6 p.10–30 · K, como `ani3c`, com banco maior) · `ivt7c` Invertebrados: artrópodes, moluscos, anelídeos, cnidários (CF7 cap.7–13 p.31–55 · K) · `rei7c` Reinos: animal, vegetal, fungos, protistas, moneras (CF7 cap.21–23 · K) |
| 9 · Plantas e evolução | `flo7c` Flor, fruto e semente (CF7 cap.15–16 p.59–66 · T com `D.planta`) · `rcf7c` Raiz, caule e folha: funções (CF7 cap.17–19 p.67–76 · K) · `gru7c` Briófitas, pteridófitas, gimnospermas, angiospermas (CF7 cap.20 p.77–82 · K) · `evo7c` Origem da vida e evolução (CF7 cap.26 p.107–112 · C) |

---

## 10. 8º ano · Energia, reprodução e clima (CF8, 102 p., 21 capítulos, escaneado)

O CF8 é todo de corpo humano:
- níveis de organização, célula e tecidos (cap.1–3 p.2–13);
- nutrientes, sistema digestório e enzimas (cap.4–6 p.14–30);
- respiração e respiração celular (cap.7 p.31–36);
- sangue e linfa (cap.8 p.37–42);
- circulação pulmonar e sistêmica (cap.9 p.43–48);
- sistema urinário (cap.10 p.49–50);
- sistema nervoso e endócrino (cap.11–12 p.51–60);
- pele e sentidos: visão, audição, olfato e paladar, fonação (cap.13–17 p.61–78);
- esqueleto e músculos (cap.18–19 p.79–85);
- reprodução humana (cap.20 p.86–91);
- herança biológica (cap.21 p.92–99).

A BNCC do 8º pede energia, reprodução e clima. Os módulos 3 a 5 aproveitam o CF8 como **revisão do corpo humano**, que a BNCC espalha pelo 5º e pelo 6º ano.

Habilidades: EF08CI01 a EF08CI16.

| Módulo | Unidades (id · conteúdo · livro · BNCC · padrão) |
| --- | --- |
| 1 · Fontes de energia | `fon8c` Renovável ou não renovável (EF08CI01 · K) · `trf8c` Que energia vira que energia: liquidificador, lâmpada, ventilador (EF08CI03 · C) · `usi8c` Usinas: hidrelétrica, eólica, solar, termelétrica, nuclear (EF08CI06 · K) · `ipu8c` Vantagens e impactos de cada usina (EF08CI06 · C) |
| 2 · Eletricidade | `cir8c` Circuito: pilha, fio, lâmpada, interruptor (EF08CI02; CF9 cap.31–32 p.107–112 · T com `D.circuito`) · `spr8c` Série ou paralelo: o que acontece se uma lâmpada queimar (EF08CI02 · previsão) · `ene8c` **Quanto gasta? (pronta no modelo)** (EF08CI04 · N) · `eco8c` Economizar energia em casa (EF08CI05 · K) |
| 3 · Célula e nutrição | `cel8c` Célula e organelas (CF8 cap.2 p.4–8 · T) · `tec8c` Tecidos: epitelial, muscular, nervoso, ósseo (CF8 cap.3 p.9–13 · K) · `nut8c` Nutrientes: carboidrato, proteína, gordura, vitamina, sal mineral (CF8 cap.4 p.14–20 · K) · `dig8c` Digestão e enzimas em ordem (CF8 cap.5–6 p.21–30 · S) |
| 4 · Sistemas | `res8c` Respiração e respiração celular (CF8 cap.7 p.31–36 · S) · `sng8c` Sangue: hemácias, leucócitos, plaquetas (CF8 cap.8 p.37–42 · K) · `crc8c` Pequena e grande circulação (CF8 cap.9 p.43–48 · S) · `uri8c` Sistema urinário (CF8 cap.10 p.49–50 · T) |
| 5 · Coordenação e movimento | `snc8c` Sistema nervoso (CF8 cap.11 p.51–56 · T) · `end8c` Glândulas e hormônios (CF8 cap.12 p.57–60 · C relacione) · `sen8c` Pele e sentidos (CF8 cap.13–16 p.61–78 · K) · `loc8c` Esqueleto e músculos (CF8 cap.18–19 p.79–85 · C) |
| 6 · Reprodução | `rep8c` Reprodução sexuada e assexuada nos seres vivos (EF08CI07 · K) · `pub8c` Puberdade e hormônios (EF08CI08; CF8 cap.20 p.86–87 · C) · `sgn8c` Sistemas genitais: nomes e funções, em esquema simples (CF8 p.88 · C) · `fec8c` Fecundação, gestação e parto em ordem (CF8 p.87–89 · S) |
| 7 · Saúde e sexualidade | `met8c` Métodos contraceptivos: como agem (EF08CI09 · C, linguagem científica) · `ist8c` ISTs: transmissão e prevenção (EF08CI10 · C) · `sex8c` Dimensões da sexualidade e respeito (EF08CI11 · C) · `her8c` Herança biológica: genes e características (CF8 cap.21 p.92–99 · C; ponte para o 9º) |
| 8 · Sol, Terra e Lua | `fas8c` Fases da Lua (EF08CI12 · S com `D.lua`) · `ecl8c` Eclipse do Sol e da Lua: quem fica no meio (EF08CI12 · T) · `etc8c` Estações e inclinação da Terra (EF08CI13 · C) · `dia8c` Duração do dia e da noite ao longo do ano (EF08CI13 · C) |
| 9 · Clima | `tcl8c` Tempo × clima (EF08CI14 · K) · `mas8c` Massas de ar, frentes e circulação (EF08CI14 · C) · `prv8c` Previsão do tempo: termômetro, barômetro, pluviômetro, anemômetro (EF08CI15; CF6 cap.25 · C relacione) · `mcl8c` Mudanças climáticas e ação humana (EF08CI16 · C) |

**Avise o Matheus antes de publicar os módulos 6 e 7**, porque a escola pode querer revisar a linguagem.

---

## 11. 9º ano · Matéria, ondas, hereditariedade e Universo (CF9, 112 p., 32 capítulos, escaneado)

O CF9 tem duas partes:
- **Química** (cap.1–14 p.4–52): matéria, estados físicos e propriedades, estrutura atômica, elementos, ligações, substâncias, misturas e combinações, ácidos, bases, sais, óxidos, reações e suas leis.
- **Física** (cap.15–32 p.53–112): movimento uniforme e variado, forças, dinâmica, massa, peso e gravitação, centro de gravidade e atrito, trabalho, potência e energia, máquinas simples, temperatura, calor, ondas, som, reflexão e refração da luz, cores e visão, magnetismo, eletricidade e corrente elétrica.

Tem muitos cálculos (velocidade, aceleração, força, trabalho, potência). A BNCC do 9º pede matéria, ondas e radiação, hereditariedade, evolução, biodiversidade e Universo. Os módulos 4 e 5 aproveitam a Física do CF9 como **cálculo**.

Habilidades: EF09CI01 a EF09CI17.

| Módulo | Unidades (id · conteúdo · livro · BNCC · padrão) |
| --- | --- |
| 1 · Matéria | `est9c` Estados físicos e mudanças, com as partículas (EF09CI01; CF9 cap.2 · S com `D.estados`) · `pro9c` Propriedades da matéria (CF9 cap.3 · C) · `mis9c` Substância pura ou mistura (CF9 cap.7–8 · K) · `den9c` Densidade (CF9 cap.3 · N) |
| 2 · Átomos | `mod9c` Modelos atômicos em ordem: Dalton, Thomson, Rutherford, Bohr (EF09CI03 · S) · `ptn9c` Prótons, nêutrons e elétrons (CF9 cap.4 · N "quantos elétrons tem um átomo neutro com 8 prótons?") · `ele9c` Elementos e tabela periódica: símbolos (CF9 cap.5 · C) · `lig9c` Ligações químicas (CF9 cap.6 · K) |
| 3 · Reações | `rea9c` Reagentes e produtos (EF09CI02; CF9 cap.13 p.47 · C) · `lav9c` Lei de Lavoisier: a massa se conserva (CF9 cap.14 · N) · `fun9c` Ácido, base, sal ou óxido (CF9 cap.9–12 · K) · `phi9c` Indicadores e pH (CF9 cap.9–10 · K) |
| 4 · Movimento e força | `vel9c` Velocidade média v = d ÷ t (CF9 cap.16 · N) · `ace9c` Aceleração (CF9 cap.17 p.58 · N) · `for9c` Força resultante e F = m × a (CF9 cap.18–19 p.62–65 · N) · `pes9c` Massa × peso, P = m × g (CF9 cap.20 p.68 · N) |
| 5 · Energia | `trb9c` Trabalho e potência (CF9 cap.22 p.72 · N) · `maq9c` Máquinas simples (CF9 cap.23 p.76 · K) · `tem9c` Temperatura: °C para K (CF9 cap.24 · N) · `clr9c` Calor e propagação (CF9 cap.25 · K) |
| 6 · Ondas, luz e radiação | `ond9c` Ondas e som (CF9 cap.26–27 p.87 · C) · `cor9c` Cores e luz branca (EF09CI04; CF9 cap.29 · C) · `rfl9c` Reflexão e refração: espelhos e lentes (CF9 cap.28–29 p.93–100 · T) · `rad9c` Radiações: rádio, micro-ondas, raio X; usos na medicina e na comunicação (EF09CI05, EF09CI06, EF09CI07 · S espectro) |
| 7 · Hereditariedade e evolução | `gen9c` Genes, cromossomos e gametas (EF09CI08 · C) · `men9c` Mendel: dominante e recessivo (EF09CI09 · N "de 4 filhotes, quantos…" com proporção 3:1) · `ldw9c` Lamarck ou Darwin (EF09CI10 · K) · `sel9c` Seleção natural (EF09CI11 · S) |
| 8 · Biodiversidade e eletromagnetismo | `uc9c` Unidades de conservação (EF09CI12 · C) · `sus9c` Consumo consciente e sustentabilidade (EF09CI13 · K) · `mag9c` Ímãs e magnetismo (CF9 cap.30 p.101–106 · C) · `crt9c` Corrente elétrica e circuitos (CF9 cap.31–32 p.107–112 · T) |
| 9 · Universo | `sis9c` Sistema Solar e Via Láctea: ordem dos planetas (EF09CI14 · S) · `cul9c` O céu em diferentes culturas (EF09CI15 · C) · `vid9c` Vida fora da Terra: o que é preciso (EF09CI16 · C) · `evs9c` Ciclo de vida das estrelas e do Sol (EF09CI17 · S) |

---

## 12. Ordem de trabalho sugerida

1. Ponha `conceitos()` e `classifica()` num arquivo comum (`conteudo/comum.js`), junto com as de História e Geografia.
2. Mova `D.ser`, `D.corpo` e `D.cicloAgua` para `conteudo/desenhos.js` e crie os desenhos da seção 2.4. **Desenho novo precisa do "pode" do Matheus.**
3. Um ano por vez: 1º e 2º (desenhos), depois 3º–5º, depois 6º–9º.
4. Para cada ano: fuzz, áudio e jogador no PC e no celular (`DISC=cie ANO=N`); revise os prints; merge na `main`. A série acende sozinha.
5. Avise o Matheus com o link: https://profmatheusbaez.github.io/trilha-matematica-anos-iniciais/

Checklist extra de Ciências (além do checklist do guia do código):
- [ ] IDs únicos no ano: `grep -o "id:'[a-z0-9]*c'" conteudo/cieN.js | sort | uniq -d` não mostra nada.
- [ ] Ciência conferida (classificação dos animais, número de planetas, nomes de órgãos, fórmulas e unidades).
- [ ] Toda questão tem **uma só** resposta certa (cuidado: "tomate" é fruto na Botânica e legume na feira; escolha um critério e diga qual).
- [ ] Contas com resultado exato e unidade escrita no `eq`.
- [ ] Temas de corpo e saúde com linguagem científica; módulos de reprodução mostrados ao Matheus antes.
- [ ] Nenhum texto, esquema ou cruzadinha copiado do livro.


---

## 13. Prompt: identidade visual e ilustrações (Ciências)

**Antes:** leia [`docs/IDENTIDADE-VISUAL.md`](IDENTIDADE-VISUAL.md). A base comum (etapas A a C: estilo, sistema visual e personagens) tem que estar **aprovada pelo Matheus** antes deste prompt. Os desenhos atuais são genéricos e só dizem **o que** desenhar, não **como**.

### 13.1 Prompt para colar no ChatGPT

> Você é diretor de arte e ilustrador sênior de jogos educativos para celular. Vai criar a parte de **Ciências** da identidade visual do app "trilha" do professor Matheus (alunos do 1º ao 9º ano, escola pública brasileira, celular e laboratório). O nível de qualidade esperado é o do **Duolingo**: personagens com muita personalidade, formas geométricas arredondadas, cores vivas chapadas com um tom de sombra e um brilho, sem contorno preto, movimento e celebração. **Não copie nada do Duolingo** (nem coruja, nem personagens, nem cores da marca), nem do livro didático.
>
> Use o que já foi aprovado: a prancha de estilo, a paleta, o Tuca e a turma de crianças (anexe as imagens aprovadas a cada pedido). A cor da disciplina é **#2e7d32 (verde)**, ajustada para a paleta nova com 3 tons.
>
> Entregue, nesta ordem, e pare para aprovação do Matheus a cada etapa:
> 1. **Prancha da disciplina:** o Tuca com **jaleco e óculos de laboratório (ou uma lupa)** em 4 poses (acenando, apontando, comemorando, pensando); o motivo gráfico (frasco com bolhas, folha, lupa, átomo simples, estrelas e planeta); a ilustração "hero" da disciplina para o cartão da página inicial; e uma tela de questão de exemplo no celular (390×844).
> 2. **Cabeçalhos de módulo:** uma ilustração horizontal (proporção 3:1) para cada módulo de cada ano. os nomes dos módulos estão nas tabelas das seções 3 a 11 deste plano. Cada uma mostra o tema do módulo com o Tuca ou uma criança da turma, sem texto.
> 3. **Figuras das questões**, listadas abaixo, em vetor (SVG), cada uma reconhecível em 1 segundo no celular.
> 4. **Celebração de fim de módulo** da disciplina (Tuca e turma comemorando com o motivo gráfico).
>
> Regras: sem texto dentro das imagens; diversidade sem estereótipo; partes que o aluno toca ficam como áreas separadas para virar botões HTML (no máximo 8 por figura); tudo tem que caber e ficar nítido num celular de 390 px de largura; entregue o SVG final limpo e otimizado (até ~15 KB por figura, ~40 KB por personagem ou cena).

### 13.2 Figuras que este plano pede
- **Prontos no modelo, a redesenhar:** `D.ser(nome)` (árvore, flor, peixe, pássaro, pedra, nuvem, e ampliar com gato, cachorro, sapo, borboleta, minhoca, cogumelo), `D.corpo(quais, rotulo)` (8 órgãos: **esquema estilizado e simpático**, nunca realista), `D.cicloAgua(rotulo)` (cena com mar, Sol, nuvem, chuva, montanha e solo).
- **A criar** (seção 2.4): `D.planta`, `D.celula` (animal e vegetal), `D.olho`, `D.orelha`, `D.camadasTerra`, `D.circuito` (pilha, fio, lâmpada, interruptor), `D.lua(fase)`, `D.sombra(hora)`, `D.estados` (sólido, líquido, gasoso como bolinhas), `D.cadeia`, `D.alavanca`, `D.ondas`, `D.alimento`, `D.higiene`.
- **Banco de animais** para classificar (mamíferos, aves, répteis, anfíbios, peixes e invertebrados, com a **fauna brasileira**: onça, arara, tucano, jacaré, sapo-cururu, boto, capivara, tamanduá…) e as "pegadinhas" desenhadas sem ambiguidade (baleia, morcego, pinguim).
- **Cenas de experimento** (antes e depois: gelo derretendo, planta no escuro, objeto que afunda ou flutua) para as questões de previsão.

### 13.3 Cuidados próprios de Ciências
**Ciência correta:** órgãos na posição certa, as 3 partes do inseto, 8 patas na aranha, fases da Lua na ordem e com o lado iluminado certo no Hemisfério Sul, o Plutão como planeta-anão. **Corpo humano sempre em esquema estilizado**, sem nudez e sem desenho realista. Nos temas de reprodução e saúde (5º e 8º), só ícones e esquemas simples, que o Matheus revisa antes.

### 13.4 Prompts de imagem (em inglês, para o gerador de imagens)
Comece cada um com o **bloco de estilo-mestre** de `IDENTIDADE-VISUAL.md` (seção 6) e anexe a prancha aprovada.
- **Hero da disciplina:** `Tuca the mascot wearing a tiny lab coat and safety goggles, looking through a magnifying glass at a sprouting plant, bubbling flask, a friendly planet and stars in the background; two diverse Brazilian kids doing an experiment. Wide format, plain light background, no text.`
- **Amostras para a prancha:**
1. `a sheet of 12 Brazilian animals for classification: jaguar, scarlet macaw, toco toucan, caiman, cane toad, river dolphin, capybara, anteater, butterfly, earthworm, spider (8 legs), fish; each isolated, side view`
2. `a friendly simplified human torso diagram with stylized organs (brain, lungs, heart, liver, stomach, kidneys, intestines, bladder), cute and clear, not realistic, no text`
3. `the water cycle as a cheerful landscape: sun, sea, rising vapor, clouds, rain over a mountain, water soaking into the ground, no text`
4. `eight moon phases as cute icons in a row, accurate lit sides for the Southern Hemisphere`

Cada imagem aprovada é redesenhada em SVG limpo (veja `IDENTIDADE-VISUAL.md`, seção 6), entra em `assets/ilustracoes/cie/` e é ligada à mesma função `D.*` de hoje, sem mudar os parâmetros. Depois, rode `DISC=cie ANO=n node testes/jogador.mjs` e mostre os prints do celular ao Matheus.

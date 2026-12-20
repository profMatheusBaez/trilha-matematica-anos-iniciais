# Plano de atividades · Geografia, 1º ao 9º ano

Este plano é para a IA que vai construir as trilhas de Geografia (ChatGPT, Codex ou outra). Ele segue **o mesmo padrão** das trilhas de Matemática e de Português. Antes de começar, leia nesta ordem:
1. [`AGENTS.md`](../AGENTS.md): o projeto, o método e o fluxo de trabalho.
2. [`docs/plano/00-MOTOR-E-CODIGO.md`](plano/00-MOTOR-E-CODIGO.md): o motor `U()`, os tipos de questão, os desenhos e os testes. **Vale igual para Geografia.**
3. [`docs/PLANO-PORTUGUES.md`](PLANO-PORTUGUES.md), seções 1 e 2: as regras das disciplinas novas (são as mesmas aqui).
4. Este arquivo e o modelo testado [`docs/modelos/geo-modelo.js`](modelos/geo-modelo.js).

Fontes analisadas, página por página:
- **Caderno do Futuro (IBEP, 2013), livros do professor.**
  - **1º ao 5º ano: História e Geografia vêm no MESMO livro** ("HG1" a "HG5"). Cada livro tem duas partes, cada uma com seus blocos. As páginas de Geografia estão indicadas abaixo; o resto é História (veja [`PLANO-HISTORIA.md`](PLANO-HISTORIA.md)).
    - HG1: 80 p. (Geografia p.45–80). HG2: 112 p. (Geografia p.39–73). HG3: 112 p. (Geografia p.53–85). HG4: 104 p. (Geografia p.39–101). HG5: 144 p. (Geografia p.60–144).
    - Os temas de datas comemorativas e de trânsito aparecem nas duas partes. Aqui ficam trânsito, transportes e comunicação; as datas ficam em História.
  - **6º ao 9º ano: livro só de Geografia** ("G6" a "G9", por capítulos): G6 137 p. (19 cap.), G7 158 p. (23 cap. + miniatlas), G8 158 p. (23 cap.), G9 146 p. (36 cap. + miniatlas).
  - São 1.059 páginas de Geografia e cerca de 900 exercícios.
- Planejamentos BNCC de Geografia do prof. Leonardo Portal (1º ao 9º ano). Os códigos abaixo seguem a BNCC oficial e batem com os planejamentos (o do 7º ano pula o EF07GE05). Confira cada código antes de publicar.

Os livros e os planejamentos **não** estão no repositório, porque têm direitos autorais. Peça ao Matheus se precisar deles. Use do livro o **tipo** de exercício e o **conteúdo** (o assunto, os conceitos, os dados). Nunca copie textos, mapas, tabelas, fotos nem ilustrações. **Os mapas do app são desenhos próprios** (seção 2.4).

### O que o livro pede, em números (contagem dos enunciados, todas as páginas)
| Tipo de exercício no livro | 1º–5º | 6º–9º |
| --- | --- | --- |
| "Responda / O que é / Cite / Explique" | ~45% | ~35% |
| "Complete as frases / o diagrama" | ~15% | ~10% |
| "Assinale, marque com X, pinte, circule" | ~12% | ~8% |
| "V ou F" / "Copie só as afirmações corretas" | ~5% | ~15% |
| "Relacione as colunas / numere / ligue" | ~8% | ~8% |
| "Observe o mapa / pinte no mapa / localize" | ~6% | ~15% (com rosa dos ventos, escala, legenda) |
| "Cruzadinha / caça-palavras" | ~4% | ~3% |
| "Desenhe, recorte, cole, pesquise, entreviste" | ~15% | ~5% |
| Tabelas, gráficos, cálculos (escala, fuso, densidade) | ~1% | ~6% |

Conclusão: quase tudo vira **`opc` de conceito** (padrão C), **toque no mapa** (padrão M) e **conta** quando há número (padrão N). "Desenhe/pesquise" não dá para corrigir sozinho: vira uma pergunta `opc` sobre a mesma ideia ou fica para o professor fora do app.

---

## 1. Regras que valem para todas as unidades

1. **9 módulos × 4 unidades × 5 fases = 180 fases por ano** (Conheça → Faça igual → Varie → Sem ajuda → Desafio). Cada módulo tem 20 fases. O motor monta as 5 fases a partir de `U({ intro, gen(l) })`.
2. **90% jogam sem som.** O `p` tem toda a informação do `s`. Nome de lugar, direção, número e sigla aparecem escritos. No 1º ano, as respostas são desenhos.
3. **Cabe no celular** (390×844). Mapas: no máximo ~9 linhas de quadradinhos; legendas curtas. Rode o jogador e confira `cortes: 0`.
4. **Uma ação por tela.** Leitura de até 3 linhas (1º–5º) ou 5 linhas (6º–9º).
5. **Do lugar conhecido ao conceito.** Comece pela casa, a escola, o bairro, a cidade do aluno; o nome técnico vem no fim, com o sentido simples entre parênteses: "relevo (as formas do chão: morros, planícies)".
6. **Fatos conferidos.** Capitais, siglas, números de estados e dados de população mudam: confira no IBGE antes de publicar (o livro é de 2013). Nunca invente número: em dúvida, use uma pergunta de conceito.
7. **Mapa não é decoração.** Quando a pergunta é "onde", o aluno toca no lugar (`data-v` no mapa).
8. **Nada de estereótipo** de região ou povo (indígenas, quilombolas, nordestinos, migrantes). Use "povos indígenas", "comunidades quilombolas", "pessoas escravizadas".

## 2. Código: como encaixar a Geografia no app que já existe

### 2.0 Referência do código (onde está cada coisa)

**Modelo pronto e testado:** [`docs/modelos/geo-modelo.js`](modelos/geo-modelo.js).
- Testado em 20/12/2026 carregado no app: fuzz com 42 mil questões sem problemas; jogador no PC e no celular (1º, 4º, 5º e 6º ano) com `errors: none` e `cortes: 0`.
- Copie esse arquivo para começar cada `conteudo/geoN.js`. Ele tem os padrões que cobrem o plano:

| Padrão | Função/unidade no modelo | Usado em |
| --- | --- | --- |
| **L** · Posição pelo corpo (criança de costas, objetos em volta, toque no objeto) | `costas()` + unidade `lado` (`lad1g`) | 1º e 2º ano: direita/esquerda, frente/atrás, em cima/embaixo, dentro/fora |
| **R** · Direções na rosa dos ventos e na quadra (casa no meio, 8 lugares) | `rosa(quais)`, `quadra(mapa, tocavel)` + unidade `rosaU` (`ros4g`) | 3º–6º ano: pontos cardeais e colaterais, "o que fica a leste", "em que direção" |
| **M** · Toque no mapa / de que região é / capital | `mapaBR({cor, marca, tocavel})` + unidade `regU` (`reg5g`) | 4º–7º ano: estados, regiões, capitais; o mesmo esqueleto para o mapa-múndi (`D.mundo`, a criar) no 6º, 8º e 9º |
| **N** · Cálculo com resposta numérica (`conta`) | unidade `escU` (`esc6g`) | Escala, fuso horário, densidade, contagem de estados, leitura de tabela/gráfico |
| **C** · Banco de conceitos (O que é / V ou F / relacione) | `conceitos({ano,id,title,bncc,BANCO})` em [`his-modelo.js`](modelos/his-modelo.js) | A maioria das unidades do 3º ao 9º ano. **Copie a função igual**; ela é de História e Geografia |

Código do motor que você vai usar (mesmas linhas citadas em [`plano/00-MOTOR-E-CODIGO.md`](plano/00-MOTOR-E-CODIGO.md)):

| O quê | Onde |
| --- | --- |
| `U(sp)`: cria a unidade de 5 fases | `index.html` ~1627 |
| `MOD(ano, nome, unidades, disc)`: registra o módulo; aqui `disc = 'geo'` | `index.html` ~1636 |
| `GEN.G`: confere `ans` (no `opc`, a certa tem que estar em `opts` **ou** num `data-v` do `pic`) | `index.html` ~1637–1645 |
| `RENDER.G`: desenha `opc`; o clique vale para **qualquer** `#scene [data-v]` | `index.html` ~1650–1667 |
| Classes dos botões `opc`: `txt`, `fila`, `cenas`, `mini`, `grandes` | CSS `.gopts.*` ~297–331 |
| Página inicial: `DISC` (já tem `geo`, cor e ilustração), `DISC_ART`, `portal()` | `index.html` ~680–728 |
| O que o arquivo recebe (`api`): `U, MOD, MODULES, rnd, pick, shuffle, D, ...` | `index.html` ~1716 |
| Desenhos que já existem e servem à Geografia: `D.objeto`, `D.OBJNOME`, `D.crianca`, `D.regua`, `D.relogio`, `D.digital`, `D.calendario`, `D.termometro`, `D.barras`, `D.tabela`, `D.picto`, `D.malha` | `conteudo/desenhos.js` |
| Toque em objetos dentro da cena (botões `data-v` no `pic`, sem `opts`) | `perto1` em `conteudo/extra1.js:90-94` |
| Jogador só de Geografia | `DISC=geo ANO=4 node testes/jogador.mjs` |

**Atenção (aprendido no teste):** tudo que o aluno toca tem que ser **`<button data-v>` em HTML**. O jogador faz `el.click()`, que não existe em elemento SVG. Por isso o mapa do modelo é uma grade de botões e a rosa dos ventos é um SVG com botões HTML por cima.

### 2.1 Disciplina no `MOD`
```js
MOD(4, 'Módulo 5 · Orientação', [ros4g, quad4g, sol4g, bus4g], 'geo');
```
A série acende sozinha na página inicial quando existe um `MOD` com `'geo'` naquele ano. Não mexa em `portal()`.

### 2.2 Arquivos e IDs
- `conteudo/geo1.js` … `conteudo/geo9.js`, um por ano, com o esqueleto do modelo.
- IDs terminam em **`g` + ano**: `lad1g`, `ros4g`, `reg5g`, `esc6g`. Assim não batem com Matemática (`tab3`), Português (`vog1p`) nem História (`cro5h`).
- Inclua cada arquivo em `<script src>` no `index.html` (depois dos de Português, se houver), em `FILES` no `sw.js` (suba o `CACHE`) e no `README.md`.
- Testes: `N=200 node testes/fuzz.mjs`, `node testes/audio.mjs` e `DISC=geo ANO=N node testes/jogador.mjs` (PC e celular).

### 2.3 Do livro para o app

| No livro | No app |
| --- | --- |
| "O que é relevo? / O que é bacia hidrográfica? / Cite..." | **C**: `opc` `txt`. N1 "O que é: [explicação]?" com 3 nomes; N3 "[Nome] é…" com 3 explicações |
| "Escreva V ou F" / "Copie só as afirmações corretas" | **C** N2: `opc` Verdadeiro/Falso. Uma afirmação por tela |
| "Complete as frases" | `opc` `txt`: a frase com `<u>&nbsp;?&nbsp;</u>` e 3 palavras |
| "Relacione as colunas / Numere a 2ª coluna" | **C**: um par por questão ("Caatinga combina com…") |
| "Observe o mapa e responda" | **M**: o mapa no `pic` e a pergunta; quando a resposta é um lugar, o aluno toca nele |
| "Pinte no mapa os estados da Região X" | **M** N3: "Toque em um estado da Região Sul" → como o `ans` é único, destaque só um estado por vez ("Toque no Paraná") ou pergunte "De que região é o estado em vermelho?" |
| "Desenhe a rosa dos ventos / complete os pontos" | **R**: toque no ponto pedido |
| "Localize-se: o que fica à direita/à frente" | **L** (1º–2º) ou **R** (3º em diante) |
| "Classifique: natural ou modificada / urbano ou rural / renovável ou não" | `opc` com 2 botões e a cena/palavra no `pic` |
| "Calcule a distância real / a hora em outro fuso / a densidade" | **N**: `conta` com a conta no `eq` |
| "Observe a tabela / o gráfico" | `D.tabela` ou `D.barras` no `pic`; pergunta `conta` (valor) ou `opc` (maior/menor) |
| "Cruzadinha / caça-palavras / descubra a palavra" | **C**: "Qual palavra é: [pista]?" |
| "Desenhe, recorte e cole, pesquise, entreviste, faça cartaz" | Não corrige sozinho. Troque por "Qual destas cenas mostra…" (`opc` `cenas`) ou deixe para o professor fora do app |

### 2.4 Desenhos novos (passe do modelo para `conteudo/desenhos.js`)
Estilo igual ao de `desenhos.js`: contorno `#163040` de 3–4 px, cores chapadas, `class="dsn"`, largura com `var(--z)`.
- **Prontos no modelo** (só mover): `D.costas(marca)`, `D.rosa(quais, rotulo)`, `D.quadra(mapa, tocavel)`, `D.mapaBR({cor, marca, tocavel})` com a tabela `UF` (sigla → coluna, linha, região, nome, capital) e `REG` (cores das regiões).
- **A criar:**
  - `D.mundo({cor, marca, tocavel})`: continentes e oceanos em blocos (mesma ideia do `mapaBR`: grade de botões, não é mapa em escala). Itens: América do Norte, Central, do Sul, Europa, África, Ásia, Oceania, Antártida; oceanos Pacífico, Atlântico, Índico, Glacial Ártico e Glacial Antártico.
  - `D.americaSul({marca, tocavel})`: os 12 países e a Guiana Francesa em blocos (5º, 8º).
  - `D.globo({linha})`: círculo com Equador, trópicos, círculos polares e meridiano de Greenwich; `linha` destaca uma (6º).
  - `D.paisagem(tipo)`: cenas próprias `natural`, `rural`, `urbana`, `litoral`, `serra`, `rio` (1º–6º).
  - `D.moradia(tipo)`: casa, prédio, oca, palafita, casa de madeira, iglu (1º–2º).
  - `D.transporte(nome)`: carro, ônibus, bicicleta, trem, metrô, barco, navio, avião, helicóptero (1º–3º).
  - `D.semaforo(cor)` e `D.placa(tipo)`: pare, proibido virar, pedestre, escola, ciclovia (1º–4º).
  - `D.relevo(tipo)`: montanha, planalto, planície, depressão, em perfil (3º–7º).
  - `D.fuso(horaA, horaB)`: dois relógios digitais lado a lado (6º); pode usar `D.digital`.
  - `D.piramide(dados)`: pirâmide etária simples em barras (7º–8º).

### 2.5 Padrões de fase (N1 → N4) por tipo
- **C · conceitos** (função `conceitos`): N1 "O que é: [explicação]?" com 3 nomes e ajuda com o começo da palavra → N2 V ou F → N3 "[Nome] é…" com 3 explicações → N4 igual ao N1, sem ajuda. Banco com **8 a 12 pares** por unidade; explicações de até ~60 letras, escritas por você.
- **L · posição**: N1 2 objetos com ajuda (mão levantada) → N2 2 objetos sem ajuda → N3 4 posições → N4 4 posições, todas as perguntas misturadas.
- **R · rosa e quadra**: N1 cardeais com ajuda → N2 colaterais → N3 "O que fica a [direção] da casa?" (toque no lugar) → N4 "Em que direção fica [lugar]?" (3 direções).
- **M · mapa**: N1 mapa colorido + legenda, "de que região é o estado em vermelho?" → N2 mapa cinza, mesma pergunta → N3 "Toque no estado [nome] ([sigla])" → N4 capital (3 opções da mesma região) ou "Quantos estados tem a região X?" (`conta`).
- **N · número**: N1 conta simples com régua/relógio e ajuda → N2 números maiores → N3 conta com conversão (1:100 000 → km; fuso com +/−) → N4 conta inversa (achar cm no mapa; achar a hora de origem).

### 2.6 Voz
- Diga o nome inteiro e soletre a sigla: s "Toque em Pernambuco. A sigla é P E."
- Não leia números de escala em voz como "um dois pontos cem mil": diga "um para cem mil".

---

## 3. 1º ano · O meu lugar (HG1, Geografia p.45–80, 7 blocos)

O livro: contorno das mãos e lado direito/esquerdo com o corpo (p.45–52), o planeta e as moradias (p.53–57), o caminho para a escola e as salas da escola (p.58–62), paisagens e o que mudou no lugar (p.63–69), transportes (pinte os aéreos, circule os aquáticos, p.70–73), semáforo e placas ("pinte com a cor correta", "ligue cada placa", p.74–76) e meios de comunicação (p.77–80). Enunciados: desenhe, pinte, circule, complete, ligue, responda.

Habilidades: EF01GE01 a EF01GE11. **O 1º ano não lê:** respostas em desenho (`cls:'cenas'`), `p` curto.

| Módulo | Unidades (id · conteúdo · livro · BNCC · padrão) |
| --- | --- |
| 1 · Meu corpo no espaço | `lad1g` Direita e esquerda (p.45–52 · EF01GE09 · **L**, pronta no modelo) · `fra1g` Frente e atrás: criança de lado, objeto na frente ou atrás (p.52 · EF01GE09 · L) · `cim1g` Em cima/embaixo, dentro/fora: objeto e caixa/mesa (EF01GE09 · L) · `per1g` Perto e longe da criança (EF01GE09 · L, copie `perto1` de `extra1.js:90`) |
| 2 · Minha moradia | `mor1g` Tipos de moradia: toque na casa/prédio/oca/palafita (p.53–57 · EF01GE06 · cenas com `D.moradia`) · `cmd1g` Cômodos: onde se dorme, cozinha, toma banho (EF01GE01 · cenas) · `obj1g` Qual objeto é da cozinha/quarto/banheiro (EF01GE06 · `D.objeto` + figuras) · `ter1g` A Terra é a nossa casa: água, terra, ar (p.53 · EF01GE01 · cenas) |
| 3 · Minha escola | `esc1g` Espaços da escola: biblioteca, secretaria, quadra, sala (p.59–60 · EF01GE01 · cenas) · `sal1g` Na sala: quem senta ao lado, à frente (p.61–62 · EF01GE09 · L com carteiras) · `con1g` Regras de convivência: certo ou errado na cena (EF01GE04 · `opc` 2 botões) · `cam1g` O caminho para a escola: siga as setas e toque onde chega (p.58, p.65–66 · EF01GE08 · **R** simplificado sem nomes de direção) |
| 4 · Paisagens | `pai1g` O que a natureza fez e o que as pessoas fizeram (p.63–67 · EF01GE01 · 2 botões) · `mud1g` O lugar antes e depois: qual cena é a de hoje (p.68–69 · EF01GE01 · cenas) · `pub1g` Espaços públicos: praça, parque, rua (EF01GE03 · cenas) · `bri1g` Brincadeiras de hoje e de antigamente (EF01GE02 · cenas) |
| 5 · Dia, noite e o tempo | `dno1g` Dia ou noite: o que fazemos (EF01GE05 · cenas, céu com Sol ou Lua) · `cli1g` Sol, chuva, vento, frio (EF01GE10 · cenas) · `rou1g` Que roupa usar neste tempo (EF01GE11 · cenas) · `ali1g` Comida de dia quente e de dia frio (EF01GE11 · cenas) |
| 6 · Trabalhos perto de mim | `pro1g` Profissões: toque no padeiro, no médico… (HG1 p.34 · EF01GE07 · cenas) · `fer1g` Ferramenta de cada profissional (EF01GE07 · cenas) · `ond1g` Onde cada um trabalha (EF01GE07 · cenas) · `lix1g` Lixo certo na lixeira certa: papel, plástico, vidro, metal (HG1 p.37 · EF01GE07 · toque na lixeira, cores oficiais) |
| 7 · Transportes | `tpt1g` Anda na terra, na água ou no ar (p.70–73 · EF01GE01/EF02GE03 · cenas com `D.transporte`) · `via1g` Por onde passa: rua, trilho, rio, céu · `mai1g` Qual leva mais pessoas (ônibus × carro) · `sgr1g` Andar seguro: cinto, cadeirinha, capacete |
| 8 · Trânsito | `sem1g` Cores do semáforo: pare, atenção, siga (p.74–76 · `D.semaforo`) · `plc1g` Placas: o que cada uma pede (p.76 · `D.placa`) · `fai1g` Onde atravessar: faixa e mão do adulto · `pas1g` Pedestre: certo ou errado na cena |
| 9 · Comunicação e mapas | `cmu1g` Meios de comunicação: telefone, TV, carta, computador (p.77–80) · `qua1g` Qual usar para falar com a vovó longe ou ver o jornal · `vis1g` Visto de cima: qual desenho é a mesa vista do alto (EF01GE08) · `rot1g` Mapinha do quarto: toque onde está a cama (EF01GE08/09 · grade de botões) |

---

## 4. 2º ano · Bairro, paisagem e trabalho (HG2, Geografia p.39–73, blocos 5 a 11)

O livro: paisagem do campo e da cidade e "ligue os produtos aos lugares" (p.39–41), nascente e poente e "se você estiver olhando de…" (p.42–44), paisagem natural e modificada ("escreva sh no que é feito pelo ser humano", p.52–55), meios de transporte e sinais ("pinte os semáforos", cruzadinhas, p.56–63), meios de comunicação (cruzadinha, p.64–68), o bairro e o trabalho ("ligue cada profissional aos instrumentos", "numere", entrevista, p.69–73). Também moradia como ponto de referência (p.26) e vizinhos (p.27), na parte de História.

Habilidades: EF02GE01 a EF02GE11.

| Módulo | Unidades (id · conteúdo · livro · BNCC · padrão) |
| --- | --- |
| 1 · Onde estou | `ref2g` Ponto de referência: "a padaria fica ao lado da praça" (p.26 · EF02GE10 · L na rua) · `dir2g` Direita/esquerda de outra pessoa (de frente para mim) (EF02GE10 · L, criança de frente: atenção à troca) · `sal2g` Planta da sala vista de cima (EF02GE09/10 · toque na mesa da professora) · `obl2g` Foto de cima × foto de lado: qual é a mesma escola (EF02GE09 · cenas) |
| 2 · O Sol e o tempo | `nas2g` Nascente e poente: onde o Sol nasce/se põe (p.42–44 · EF02GE06 · R só leste/oeste) · `dia2g` Atividades do dia e da noite: horário da escola, do comércio, do sono (EF02GE06 · C com `D.relogio`) · `rel2g` Manhã, tarde, noite no relógio (EF02GE06 · N com `D.digital`) · `est2g` Estações: roupa e paisagem (p.50–51 · EF02GE06 · cenas) |
| 3 · Paisagem natural e modificada | `nat2g` Natural ou feita pelas pessoas (p.52–53 · EF02GE05 · 2 botões com `D.paisagem`) · `mud2g` O mesmo lugar em tempos diferentes: o que mudou (p.53 · EF02GE05 · cenas) · `sol2g` Solo e água: para que servem (EF02GE11 · C) · `cui2g` Cuidar da água e do solo: certo ou errado (EF02GE11 · 2 botões) |
| 4 · Campo e cidade | `cam2g` É do campo ou da cidade (p.39–41 · EF02GE04 · 2 botões) · `prd2g` De onde vem o produto: leite, ovo, pão, roupa (p.40 · EF02GE07 · relacione) · `ext2g` Extrair, plantar, fabricar: que trabalho é (EF02GE07 · C) · `imp2g` Impacto no ambiente: qual cena mostra poluição/desmatamento (EF02GE07 · cenas) |
| 5 · O bairro | `bai2g` O que tem no bairro: escola, posto, mercado, praça (p.69 · EF02GE01 · cenas) · `ser2g` Que lugar resolve: estou doente → posto de saúde (EF02GE01 · C) · `viz2g` Vizinhos e regras do prédio/rua (p.27 · EF02GE02 · certo/errado) · `mig2g` Famílias que vieram de outros lugares: costumes e comidas (EF02GE01/02 · C) |
| 6 · Trabalho no bairro | `pro2g` Profissional e instrumento (p.70–71 · EF02GE07 · relacione) · `ond2g` Onde trabalha cada um (p.71) · `sev2g` Serviço ou produto: cabeleireiro × padeiro (EF02GE07 · 2 botões) · `cos2g` Costumes de diferentes lugares: festa, comida, roupa (EF02GE04 · C) |
| 7 · Transportes | `tpt2g` Terrestre, aquático, aéreo (p.56–58 · EF02GE03 · cenas) · `pub2g` Coletivo ou particular (EF02GE03 · 2 botões) · `prt2g` De onde parte: rodoviária, porto, aeroporto, estação (p.57 · EF02GE03 · relacione) · `ris2g` Riscos e uso responsável: poluição, acidentes (EF02GE03 · certo/errado) |
| 8 · Trânsito | `sem2g` Semáforo de carro e de pedestre (p.61 · cenas) · `sin2g` Sinais: placa, faixa, apito do guarda (p.61–62 · C) · `ati2g` Atitudes certas no trânsito (p.62 · certo/errado) · `cic2g` Bicicleta e capacete: o que é seguro |
| 9 · Comunicação | `cmu2g` Meios de comunicação (p.64–66 · EF02GE03 · cenas) · `ind2g` Individual ou de massa: carta × televisão (p.66 · 2 botões) · `ant2g` Antes e hoje: carta → mensagem; telefone de fio → celular (p.67–68 · cenas) · `map2g` Representar o caminho: qual desenho mostra o caminho de casa à escola (EF02GE08 · cenas) |

Lista de IDs do 2º ano (36, todos diferentes; confira que nenhum se repete ao criar o arquivo): `ref2g dir2g sal2g obl2g nas2g dia2g rel2g est2g nat2g mud2g sol2g cui2g cam2g prd2g ext2g imp2g bai2g ser2g viz2g mig2g pro2g ond2g sev2g cos2g tpt2g pub2g prt2g ris2g sem2g sin2g ati2g cic2g cmu2g ind2g ant2g map2g` (36 IDs únicos). Lista de IDs do 1º ano: `lad1g fra1g cim1g per1g mor1g cmd1g obj1g ter1g esc1g sal1g con1g cam1g pai1g mud1g pub1g bri1g dno1g cli1g rou1g ali1g pro1g fer1g ond1g lix1g tpt1g via1g mai1g sgr1g sem1g plc1g fai1g pas1g cmu1g qua1g vis1g rot1g`.

---

## 5. 3º ano · Município, orientação e ambiente (HG3, Geografia p.53–85, blocos 7 a 11)

O livro: meios de transporte ("dê exemplos", "ligue o transporte ao lugar", "circule", leis de trânsito, p.53–59), comunicação ("classifique: oral, escrita, gestual", números de telefones úteis, p.61–65), **orientação** ("quais meios de orientação estas crianças estão usando", "desenhe uma cruz com os pontos cardeais", p.66–70), ambiente: rios, relevo ("escolha no quadro a forma de relevo"), vegetação, clima e translação ("copie somente as afirmações corretas", p.71–82), o ser humano modifica o meio (p.83–85). Na parte de História, o município, zona urbana e rural, bairro e serviços públicos (p.21–39) também servem à Geografia.

Habilidades: EF03GE01 a EF03GE11.

| Módulo | Unidades (id · conteúdo · livro · BNCC · padrão) |
| --- | --- |
| 1 · Cidade e campo | `urb3g` Zona urbana ou rural (p.21–29 · EF03GE01 · 2 botões com `D.paisagem`) · `tcc3g` Trabalho na cidade e no campo (p.24–26 · EF03GE05 · C) · `liga3g` O campo abastece a cidade, a cidade fornece máquinas (EF03GE05 · relacione) · `pov3g` Povos e comunidades tradicionais: indígenas, quilombolas, ribeirinhos, caiçaras (EF03GE03 · C) |
| 2 · Grupos e culturas | `cul3g` Contribuições de diferentes povos: comidas, palavras, festas (EF03GE02 · C) · `fes3g` Festas pelo Brasil (EF03GE01 · C) · `mor3g` Moradias de diferentes lugares e por quê (EF03GE03 · cenas) · `gra3g` Leitura de gráfico de barras: alunos por meio de transporte (p.27 · EF03GE01 · **N** com `D.barras`) |
| 3 · Representar o espaço | `vis3g` Visão vertical e oblíqua (EF03GE06 · cenas) · `leg3g` Legenda: o que significa cada símbolo (EF03GE07 · toque no símbolo do hospital na planta) · `pla3g` Planta do bairro: siga a legenda (EF03GE07 · M com grade) · `tri3g` Maquete (3D) × mapa (2D) (EF03GE06 · 2 botões) |
| 4 · Orientação | `sol3g` O Sol como referência: nasce a leste (p.66–69 · EF03GE06 · R) · `ros3g` Pontos cardeais (p.70 · **R** N1–N2 do modelo) · `ins3g` Meios de orientação: Sol, estrelas, bússola, GPS (p.69 · C) · `qua3g` Na quadra: o que fica ao norte da casa (**R** N3–N4) |
| 5 · Água e rios | `rio3g` Partes do rio: nascente, curso, foz, margens (p.72–73 · C com desenho do rio, toque na foz) · `uso3g` Usos da água em casa e no campo (EF03GE09 · C) · `cui3g` Cuidados com a água na agricultura e na energia (EF03GE10 · certo/errado) · `con3g` Quantos litros: banho curto × longo (EF03GE09 · **N**) |
| 6 · Relevo, vegetação e clima | `rel3g` Formas de relevo: montanha, planalto, planície, vale (p.74–76 · C com `D.relevo`) · `veg3g` Vegetação: floresta, cerrado, caatinga, campos (p.77–79 · C) · `cli3g` Tempo × clima (p.80 · C) · `tra3g` Translação e estações; rotação e dia/noite (p.81–82 · C) |
| 7 · Lixo e consumo | `lix3g` Produção de lixo em casa e na escola (EF03GE08 · C) · `rec3g` Reciclar, reduzir, reutilizar: qual é qual (EF03GE08 · C) · `col3g` Coleta seletiva: cores das lixeiras (EF03GE08 · toque na lixeira) · `mod3g` O ser humano modifica o meio: impactos (p.83–85 · EF03GE11 · 2 botões) |
| 8 · Transportes e trânsito | `tpt3g` Transportes: terrestre, aquático, aéreo, de carga e de pessoas (p.53–55 · C) · `lig3g` Ligue o transporte à via (p.54 · relacione) · `lei3g` Leis e cuidados no trânsito (p.56–58 · certo/errado) · `ant3g` Transportes de antigamente × hoje (p.55 · cenas) |
| 9 · Comunicação | `tip3g` Comunicação oral, escrita, gestual, visual (p.61 · C) · `mei3g` Meios de comunicação e para que servem (p.62–63 · C) · `tel3g` Telefones úteis: 190, 192, 193 (p.65 · **N**, "Qual número chamar se houver fogo?") · `inf3g` Notícia confiável: qual fonte usar (EF03GE01 · C) |

---

## 6. 4º ano · Brasil, município e paisagem (HG4, Geografia p.39–101, blocos 1 a 7)

O livro: o que a Geografia estuda (p.39), continentes e oceanos, o Brasil na América do Sul (p.40–43), o povo brasileiro, grupos étnicos e gráfico (p.44–47), comunidade, município, limites, cidade e campo (cruzadinha, V ou F, "numere a segunda coluna", p.49–61), administração do município e poderes, serviços públicos (p.62–65), orientação com **rosa dos ventos** e satélites, transportes, sinais e comunicação (p.66–76), recursos naturais, Ibama, paisagem natural e modificada, relevo, **hidrografia**, clima, estações e vegetação (p.77–89), pecuária, agricultura, extrativismo, mineração, indústria e comércio (p.90–101).

Habilidades: EF04GE01 a EF04GE11.

| Módulo | Unidades (id · conteúdo · livro · BNCC · padrão) |
| --- | --- |
| 1 · O planeta e o Brasil | `geo4g` O que a Geografia estuda (p.39 · C) · `con4g` Continentes e oceanos (p.41 · M com `D.mundo`) · `bra4g` O Brasil na América do Sul: países vizinhos (p.42 · M com `D.americaSul`) · `div4g` Distrito, município, estado, região, país: do menor ao maior (EF04GE05 · C + ordem) |
| 2 · O povo brasileiro | `etn4g` Povos que formaram o Brasil: indígenas, africanos, europeus, asiáticos (p.45–46 · EF04GE01 · C) · `her4g` Heranças: palavras, comidas, danças e de que povo vêm (p.46–47 · EF04GE01 · relacione) · `mig4g` Migrações para o Brasil e dentro dele (EF04GE02 · C) · `ter4g` Terras indígenas e quilombolas (EF04GE06 · C) |
| 3 · Município | `mun4g` O que é município, sede e limites (p.49–56 · EF04GE05 · C) · `cid4g` Cidade (zona urbana): o que existe (p.57–59 · EF04GE04 · "Sublinhe o que existe nas cidades" → toque) · `cmp4g` Campo (zona rural) e a ligação com a cidade (p.60–61 · EF04GE04 · C) · `ctc4g` Trabalho no campo × na cidade (EF04GE07 · 2 botões) |
| 4 · Poder público | `pod4g` Prefeito, vereadores, juiz: Executivo, Legislativo, Judiciário (p.62–64 · EF04GE03 · relacione) · `ser4g` Serviços públicos: quem cuida de quê (p.65 · C) · `par4g` Como participar: conselho, ouvidoria, abaixo-assinado (EF04GE03 · C) · `imp4g` Impostos pagam os serviços (EF04GE03 · C) |
| 5 · Orientação | `ros4g` **Rosa dos ventos (pronta no modelo)** (p.67–68 · EF04GE09 · R) · `qua4g` O que fica a nordeste da escola (EF04GE09 · R N3–N4 com nomes do bairro) · `ins4g` Bússola, GPS e satélites (p.68 · C) · `map4g` Tipos de mapa: político, físico, de estradas (EF04GE10 · cenas) |
| 6 · Transporte e comunicação | `tpt4g` Transporte na zona urbana e rural (p.70–72 · C) · `sin4g` Placas e sinais: regulamentação, advertência, indicação (p.73–74 · C) · `org4g` Quem organiza o trânsito (p.74 · C) · `cmu4g` Correios, telefone, internet: serviços de comunicação (p.75–76 · C) |
| 7 · Natureza e paisagem | `rec4g` Recursos naturais renováveis e não renováveis (p.77–79 · 2 botões) · `pai4g` Paisagem natural × modificada (p.80 · 2 botões) · `rel4g` Relevo: montanha, planalto, planície, depressão (p.81–82 · C com `D.relevo`) · `cns4g` Conservação e degradação: Ibama e áreas protegidas (p.79 · EF04GE11 · C) |
| 8 · Água, clima e vegetação | `hid4g` Hidrografia: rio, lago, bacia, nascente, foz, afluente (p.83–84 · C) · `cli4g` Clima e estações do ano (p.85–86 · C) · `veg4g` Vegetação do Brasil: Amazônia, Mata Atlântica, Cerrado, Caatinga, Pantanal, Pampa (p.87–88 · C) · `vez4g` Rio que nasce e deságua: toque na foz (p.84 · toque no desenho) |
| 9 · Atividades econômicas | `agr4g` Agricultura e pecuária: o que é cada uma; tipos de gado (p.90–94 · C) · `ext4g` Extrativismo vegetal, animal, mineral (p.95–96 · C) · `ind4g` Indústria: matéria-prima → produto (p.97–98 · EF04GE08 · relacione "que produto vem de…") · `com4g` Comércio: produção, circulação e consumo (p.99–101 · EF04GE08 · C) |

---

## 7. 5º ano · A Terra, o Brasil e as regiões (HG5, Geografia p.60–144, blocos 1 a 11)

O livro: Sistema Solar, movimentos da Terra, planisfério e linhas imaginárias (p.60–64), o Brasil e a América do Sul, estados e siglas ("escreva de que estados são as siglas", "adivinhe", p.64–70), clima e relevo brasileiros ("procure no diagrama", p.71–76), litoral, rios e bacias ("complete as informações sobre a Bacia…", p.77–84), vegetação, agricultura e pecuária (V ou F, numere, p.85–92), comércio, indústria e comunicações ("pinte no mapa os estados", p.93–100), e **as cinco regiões**, uma a uma: Norte (p.101–110), Nordeste (p.111–119), Centro-Oeste (p.120–127), Sudeste (p.128–136) e Sul (p.137–144), sempre com mapa para pintar, relevo, clima, rios, vegetação, economia, população e cruzadinha.

Habilidades: EF05GE01 a EF05GE12 (e EF04GE05 para as unidades político-administrativas).

| Módulo | Unidades (id · conteúdo · livro · BNCC · padrão) |
| --- | --- |
| 1 · A Terra | `sis5g` Sistema Solar: planetas em ordem (p.60–61 · C + ordem) · `mov5g` Rotação (dia e noite) e translação (ano e estações) (p.62 · C) · `lin5g` Equador, trópicos, hemisférios (p.63–64 · toque na linha do `D.globo`) · `pla5g` Planisfério × globo (p.63 · C) |
| 2 · Brasil, estados e regiões | `reg5g` **Regiões, estados e capitais (pronta no modelo)** (p.66–70 · EF04GE05, EF05GE09 · M) · `sig5g` Siglas: "BA é…" (p.68 · C com o banco `UF`) · `viz5g` Países que fazem limite com o Brasil (p.65 · M com `D.americaSul`) · `cap5g` Brasília, capital federal, e o DF (EF05GE09 · C) |
| 3 · Relevo e clima | `rel5g` Planaltos, planícies, depressões; pontos mais altos (p.74–76 · C) · `cli5g` Climas: equatorial, tropical, semiárido, subtropical (p.72–73 · C + M "de que clima é a região em vermelho") · `tdc5g` Temperatura e chuva: leitura de gráfico (EF05GE09 · N com `D.barras`) · `mud5g` Fotografias de épocas diferentes: o que mudou na cidade (EF05GE08 · cenas) |
| 4 · Litoral e rios | `lit5g` Litoral: praia, baía, ilha, restinga (p.77–78 · C) · `bac5g` Bacias: Amazônica, Tocantins-Araguaia, São Francisco, Paraná, Paraguai (p.79–84 · C + M) · `ene5g` Hidrelétricas e tipos de energia (p.82 · EF05GE07 · C) · `pol5g` Poluição dos rios e do mar: esgoto, lixo, óleo (EF05GE10 · C) |
| 5 · Campo | `veg5g` Biomas e vegetação (p.85–88 · V ou F, C) · `agr5g` Agricultura: comercial, de subsistência, boias-frias, latifúndio (p.89–90 · C) · `pec5g` Pecuária: rebanhos e tipos de criação (p.91–92 · C) · `tec5g` Máquinas e tecnologia no campo (EF05GE05 · C) |
| 6 · Cidade e economia | `cid5g` Funções das cidades: turística, industrial, portuária (EF05GE03 · C) · `red5g` Rede urbana: metrópole, capital regional, cidade pequena (EF05GE04, EF05GE09 · C) · `ind5g` Indústria extrativa, de transformação, de bens de consumo (p.95–98 · C) · `cmx5g` Comércio interno, externo, importação e exportação (p.93–94 · C) |
| 7 · Norte e Centro-Oeste | `nor5g` Região Norte: estados, Amazônia, rios, extrativismo (p.101–110 · M + C) · `nox5g` Região Norte em números: quantos estados, maior estado (N) · `cen5g` Centro-Oeste: estados, Pantanal, Cerrado, pecuária, Brasília (p.120–127 · M + C) · `trn5g` Transportes e comunicações do Brasil (p.98–100 · C) |
| 8 · Nordeste | `ne5g` Nordeste: estados e capitais (p.111–113 · M) · `sub5g` Sub-regiões: Zona da Mata, Agreste, Sertão, Meio-Norte (p.113 · C + M) · `ser5g` Caatinga, rios temporários e permanentes, São Francisco (p.114 · C) · `eco5g` Economia e cultura do Nordeste (p.115–119 · C) |
| 9 · Sudeste e Sul | `se5g` Sudeste: estados, serras, rios, indústria, metrópoles (p.128–136 · M + C) · `sul5g` Sul: estados, clima subtropical, Mata de Araucárias, Pampa (p.137–144 · M + C) · `pop5g` População: de onde vieram os moradores de cada região (p.127, p.136, p.144 · EF05GE01, EF05GE02 · C) · `amb5g` Problemas ambientais perto da escola e quem resolve (EF05GE11, EF05GE12 · C) |

---

## 8. 6º ano · O espaço geográfico e a natureza (G6, 137 p., 19 capítulos)

O livro: paisagem natural e transformada com os elementos nomeados (península, arquipélago, cachoeira, confluência…, cap.1 p.4–9), espaço geográfico (cap.2 p.10–13), meios de orientação e rosa dos ventos (cap.3 p.14–17), coordenadas, paralelos e meridianos, latitude e longitude (cap.4 p.18–26), fusos horários com mapa (cap.5 p.27–31), cartografia (cap.6 p.32–38), mapas e **escala numérica e gráfica** (cap.7 p.39–44), relevo: deriva continental, placas tectônicas, agentes internos e externos (cap.8 p.45–56, o capítulo com mais exercícios), hidrografia: oceanos e mares, rios e bacias, perfil (cap.9 p.57–65), clima: zonas térmicas, tempo e clima, ventos (cap.10 p.66–74), vegetação (cap.11 p.75–81), população e migração (cap.12–13 p.82–96), agricultura e criação (cap.14 p.97–105), extração (cap.16 p.106–112), indústria (cap.17 p.113–118), transportes (cap.18 p.119–124) e comércio (cap.19 p.125–137). Exercícios: V ou F, complete, "observe o mapa", tabelas e gráficos.

Habilidades: EF06GE01 a EF06GE13.

| Módulo | Unidades (id · conteúdo · livro · BNCC · padrão) |
| --- | --- |
| 1 · Paisagem e espaço | `pai6g` Elementos naturais da paisagem: ilha, península, arquipélago, cabo, baía, foz (cap.1 p.4–8 · EF06GE01 · C com desenho) · `tra6g` Elementos da paisagem transformada (cap.1 p.9 · EF06GE01 · 2 botões) · `esp6g` Espaço geográfico, lugar, território (cap.2 p.10–13 · EF06GE02 · C) · `cid6g` O surgimento das cidades e a natureza (EF06GE07 · C) |
| 2 · Orientação e coordenadas | `ori6g` Rosa dos ventos e meios de orientação (cap.3 p.14–17 · R) · `par6g` Paralelos e latitude (cap.4 p.18–22 · toque no `D.globo`) · `mer6g` Meridianos e longitude, Greenwich (cap.4 p.23–26 · toque) · `crd6g` Coordenada: em que hemisfério está o ponto (N/S, L/O) (cap.4 · `opc` com grade) |
| 3 · Fusos e cartografia | `fus6g` Fusos horários: cada 15° = 1 hora (cap.5 p.27–31 · **N**: "Brasília 10 h; Londres +3 h: que horas lá?") · `fbr6g` Fusos no Brasil (cap.5 p.30–31 · N) · `car6g` Elementos do mapa: título, legenda, escala, orientação, fonte (cap.6 p.32–38 · C) · `pro6g` Projeções e tipos de mapa (cap.6 · C) |
| 4 · Escala | `esc6g` **Escala gráfica (pronta no modelo)** (cap.7 p.39–44 · EF06GE08 · N) · `esn6g` Escala numérica 1:100 000 (cap.7 · N, usar N3 do modelo) · `gra6g` Escala grande × pequena: qual mostra mais detalhe (cap.7 · 2 botões) · `per6g` Perfil topográfico e curvas de nível (EF06GE09 · toque no ponto mais alto) |
| 5 · Relevo | `der6g` Deriva continental e placas tectônicas (cap.8 p.45–49 · EF06GE03 · C) · `int6g` Agentes internos: vulcões, terremotos, tectonismo (cap.8 p.50–52 · C) · `ext6g` Agentes externos: água, vento, gelo, seres humanos (cap.8 p.53–56 · C) · `frm6g` Formas de relevo (cap.8 · C com `D.relevo`) |
| 6 · Água | `oce6g` Oceanos e mares: aberto, fechado, continental (cap.9 p.57–60 · C + M com `D.mundo`) · `rio6g` Rios: partes, regime, perfil, bacia (cap.9 p.61–65 · C) · `cic6g` Ciclo da água: evaporação, condensação, precipitação, infiltração, escoamento (EF06GE04 · toque na etapa) · `bac6g` Uso das bacias no Brasil e no mundo (EF06GE12 · C) |
| 7 · Clima e vegetação | `zon6g` Zonas térmicas (cap.10 p.66–68 · toque no `D.globo`) · `tem6g` Tempo × clima; temperatura, umidade, pressão, ventos (cap.10 p.69–74 · C) · `veg6g` Formações vegetais do mundo (cap.11 p.75–81 · EF06GE05 · C + M) · `cli6g` Ação humana no clima: ilha de calor, efeito estufa (EF06GE13 · C) |
| 8 · População e campo | `pop6g` População absoluta e relativa; densidade (cap.12 p.82–91 · **N**: habitantes ÷ km²) · `mig6g` Migrações: êxodo rural, transumância, pendular (cap.13 p.92–96 · C) · `agr6g` Agricultura e criação: tipos e sistemas (cap.14 p.97–105 · EF06GE10 · C) · `sol6g` Uso do solo e problemas: erosão, queimada (EF06GE11 · C) |
| 9 · Economia | `exm6g` Extração vegetal, animal e mineral (cap.16 p.106–112 · C) · `ind6g` Indústria: tipos e fatores de localização (cap.17 p.113–118 · C) · `trp6g` Transportes: rodoviário, ferroviário, hidroviário, aéreo (cap.18 p.119–124 · C + tabela) · `cms6g` Comércio e setores da economia (cap.19 p.125–137 · C) |

---

## 9. 7º ano · O território brasileiro (G7, 158 p., 23 capítulos + miniatlas)

O livro: a posição geográfica do Brasil (fusos, pontos extremos, cap.1 p.4–8), relevo (cap.2 p.9–13, 36 exercícios com mapa), hidrografia e bacias (cap.3 p.14–24), climas (cap.4 p.25–32), domínios naturais (cap.5 p.33–37), população: evolução, distribuição, diferenças, trabalho, imigração, concentração (cap.6–11 p.38–62, muitas tabelas e gráficos), agricultura, pecuária, mineração, indústria e concentrações industriais (cap.12–16 p.63–90), transportes (cap.17 p.91–99) e as regiões: grandes complexos e divisão do IBGE (cap.18 p.100–103), Norte (cap.19 p.104–111), Nordeste (cap.20 p.112–120), Sudeste (cap.21 p.121–129), Sul (cap.22 p.130–139) e Centro-Oeste (cap.23 p.140–149).

Habilidades: EF07GE01 a EF07GE12 (o planejamento não tem o EF07GE05: inclua-o na unidade `fed7g`).

| Módulo | Unidades (id · conteúdo · livro · BNCC · padrão) |
| --- | --- |
| 1 · Posição e formação do território | `pos7g` Pontos extremos, hemisférios, fronteiras (cap.1 p.4–8 · M) · `fus7g` Fusos do Brasil (cap.1 · N) · `for7g` Formação territorial: tratados e fluxos (EF07GE02 · C) · `fed7g` Estado, unidades da federação e a Constituição (EF07GE05 · C) |
| 2 · Natureza | `rel7g` Relevo brasileiro: planaltos, planícies, depressões (cap.2 p.9–13 · C + M) · `hid7g` Bacias hidrográficas do Brasil (cap.3 p.14–24 · M + C) · `cli7g` Climas do Brasil (cap.4 p.25–32 · M + C) · `dom7g` Domínios morfoclimáticos (cap.5 p.33–37 · EF07GE11 · M + C) |
| 3 · População | `cre7g` Crescimento vegetativo: natalidade − mortalidade (cap.6 p.38–40 · **N**) · `dis7g` Distribuição: densidade e onde mora mais gente (cap.7 p.41–45 · EF07GE04 · M + N) · `pir7g` Pirâmide etária e diferenças de idade e sexo (cap.8 p.46–49 · `D.piramide`) · `tra7g` População ativa e setores da economia (cap.9 p.50–53 · C) |
| 4 · Diversidade | `imi7g` Imigração no Brasil (cap.10 p.54–58 · C) · `urb7g` Urbanização e concentração (cap.11 p.59–62 · N com tabela) · `ind7g` Territórios indígenas e quilombolas (EF07GE03 · C) · `ide7g` Ideias sobre o Brasil nos meios de comunicação: estereótipo ou fato (EF07GE01 · 2 botões) |
| 5 · Economia | `agr7g` Agricultura brasileira e principais produtos (cap.12 p.63–71 · M + C) · `pec7g` Pecuária e pesca (cap.13 p.72–79 · C) · `min7g` Mineração e onde fica cada minério (cap.14 p.80–83 · M) · `inu7g` Industrialização e concentração industrial (cap.15–16 p.84–90 · EF07GE08 · C) |
| 6 · Circulação | `trp7g` Rodovias, ferrovias, hidrovias, portos e aeroportos (cap.17 p.91–99 · EF07GE07 · C + tabela) · `cmu7g` Redes de comunicação e desigualdade de acesso (EF07GE07 · C) · `con7g` Produção, circulação e consumo: impactos (EF07GE06 · C) · `map7g` Mapas temáticos: leia a legenda (EF07GE09 · M) |
| 7 · Gráficos e regiões | `grf7g` Barras, setores e histograma (EF07GE10 · N com `D.barras`) · `ibg7g` Divisão regional do IBGE (cap.18 p.100–103 · M) · `cpx7g` Complexos regionais: Amazônia, Nordeste, Centro-Sul (cap.18 · M) · `uc7g` Unidades de conservação (EF07GE12 · C) |
| 8 · Norte e Nordeste | `nor7g` Norte: natureza, economia, Zona Franca, desmatamento (cap.19 p.104–111 · C + M) · `ne7g` Nordeste: sub-regiões, seca, transposição, turismo (cap.20 p.112–120 · C + M) · `nrn7g` Norte e Nordeste em números (N com tabela) · `amz7g` Amazônia Legal (cap.19 · M) |
| 9 · Centro-Sul | `se7g` Sudeste: metrópoles, indústria, problemas urbanos (cap.21 p.121–129 · C + M) · `sul7g` Sul: imigração, agroindústria, clima (cap.22 p.130–139 · C + M) · `co7g` Centro-Oeste: agronegócio, Pantanal, Brasília (cap.23 p.140–149 · C + M) · `rev7g` Revisão: de que região é? (M N1–N2 com todo o banco `UF`) |

---

## 10. 8º ano · O mundo e a América (G8, 158 p., 23 capítulos)

O livro: o mundo capitalista e suas transformações (cap.1–2 p.4–12, com esquemas de troca e divisão do trabalho), a revolução da máquina e o trabalho assalariado (cap.3 p.13–15), divisão geográfica da América (cap.4 p.16–22), o povo americano (cap.5 p.23–26), relevo e rios da América do Norte, Central e do Sul (cap.6–8 p.27–43), contrastes naturais (cap.9 p.44–52), quadro demográfico, crescimento e distribuição (cap.10–11 p.53–61), desenvolvimento desigual e PIB (cap.12 p.62–66), extração mineral, agricultura anglo-saxônica e latina, criação (cap.13–16 p.67–84), indústria e dependência tecnológica (cap.17–18 p.85–91), e os países: norte-americanos e centro-continentais (cap.19–20 p.92–125), centro-americanos insulares (cap.21 p.126–132), andinos (cap.22 p.133–143) e platinos (cap.23 p.144–158).

Habilidades: EF08GE01 a EF08GE24.

| Módulo | Unidades (id · conteúdo · livro · BNCC · padrão) |
| --- | --- |
| 1 · População mundial | `dis8g` Rotas da dispersão humana pelo planeta (EF08GE01 · M com `D.mundo`) · `dem8g` Crescimento demográfico e taxas (cap.10 p.53–57 · EF08GE03 · N) · `fam8g` Histórias de migração das famílias do município (EF08GE02 · C) · `mig8g` Fluxos migratórios na América Latina (EF08GE04 · C) |
| 2 · Estado e organismos | `con8g` Estado, nação, território, governo, país (EF08GE05 · C) · `onu8g` Organizações mundiais: ONU, OMC, OEA (EF08GE06 · C) · `int8g` Blocos de integração: Mercosul, Nafta/USMCA (EF08GE12 · C) · `eua8g` Ascensão dos EUA e influência na América (EF08GE07 · C) |
| 3 · Capitalismo e desenvolvimento | `cap8g` Do escambo ao capitalismo: troca, excedente, divisão do trabalho (cap.1–2 p.4–12 · ordem) · `rev8g` Revolução Industrial e trabalho assalariado (cap.3 p.13–15 · C) · `des8g` Desenvolvimento desigual: PIB e indicadores (cap.12 p.62–66 · EF08GE08 · N com tabela) · `tec8g` Dependência tecnológica (cap.17 p.85–87 · EF08GE13 · C) |
| 4 · A América | `div8g` Divisão: física (Norte, Central, Sul) e cultural (Anglo-Saxônica, Latina) (cap.4 p.16–22 · M) · `pov8g` O povo americano (cap.5 p.23–26 · C) · `crs8g` Crescimento e distribuição da população (cap.11 p.58–61 · M + N) · `pai8g` Paisagens da América Latina e seus povos (EF08GE23 · C) |
| 5 · Natureza da América | `rno8g` Relevo e rios da América do Norte (cap.6 p.27–32 · M) · `ace8g` América Central: ilhas e istmo (cap.7 p.33–38 · M) · `ras8g` Relevo e rios da América do Sul: Andes, Amazonas, Prata (cap.8 p.39–43 · M) · `ctr8g` Contrastes naturais e recursos hídricos (cap.9 p.44–52 · EF08GE15 · C) |
| 6 · Economia da América | `min8g` Extração mineral e recursos naturais (cap.13 p.67–72 · EF08GE22 · M + C) · `agr8g` Agricultura anglo-saxônica × latina (cap.14–15 p.73–80 · EF08GE09 · C) · `cri8g` Criação e pecuária (cap.16 p.81–84 · C) · `ind8g` Concentrações industriais e desconcentração (cap.18 p.88–91 · EF08GE14 · M) |
| 7 · Cidades e conflitos | `cid8g` Problemas das grandes cidades latino-americanas (EF08GE16 · C) · `seg8g` Segregação socioespacial (EF08GE17 · C) · `fro8g` Tensões de fronteira na América Latina (EF08GE11 · C) · `mov8g` Movimentos sociais no campo e na cidade (EF08GE10 · C) |
| 8 · Países da América | `nam8g` EUA, Canadá e México (cap.19–20 p.92–125 · M + C) · `ins8g` Países centro-americanos insulares (cap.21 p.126–132 · M) · `and8g` Países andinos (cap.22 p.133–143 · M + C) · `pla8g` Países platinos (cap.23 p.144–158 · M + C) |
| 9 · África, Antártida e mapas | `afr8g` América e África: semelhanças (EF08GE20 · C) · `ant8g` Antártica: papel ambiental e tratado (EF08GE21 · C) · `crt8g` Cartogramas e anamorfoses: o que o tamanho mostra (EF08GE19 · `opc` com dois mapas) · `ela8g` Qual mapa usar para cada dado (EF08GE18 · C) |

---

## 11. 9º ano · Ordem mundial, Europa, Ásia, África e Oceania (G9, 146 p., 36 capítulos + miniatlas)

O livro: a ordem mundial em diferentes épocas (cap.1–2 p.4–9), entreguerras, Segunda Guerra, bipolarização e Guerra Fria, fim da União Soviética, mundo global e ONU (cap.3–9 p.10–32), a Europa: relevo, rios, clima, florestas, espaço humanizado, população, cidades, economia, transportes e União Europeia (cap.10–16 p.33–69), CEI e Rússia (cap.17–18 p.70–80), a Ásia: colonização, terras, contrastes, explosão demográfica, Oriente Médio e conflitos, Sudeste Asiático, Tigres, Índia, Japão e China (cap.19–29 p.81–116), a África: colonização e independências (mapa com anos), divisão política, paisagem natural, povos, conflitos, regionalização e economia (cap.30–36 p.117–146). Muitos exercícios de mapa, V ou F e "relacione".

Habilidades: EF09GE01 a EF09GE18.

| Módulo | Unidades (id · conteúdo · livro · BNCC · padrão) |
| --- | --- |
| 1 · Ordem mundial | `ord9g` Hegemonia europeia e colonialismo (cap.1–2 p.4–9 · EF09GE01 · C) · `bip9g` Bipolarização e Guerra Fria (cap.5–6 p.17–24 · C + M) · `urs9g` Fim da URSS e novos países (cap.7 p.25–27 · M) · `glo9g` Mundo global, corporações e ONU (cap.8–9 p.28–32 · EF09GE02, EF09GE05 · C) |
| 2 · Ocidente e Oriente | `oco9g` A divisão Ocidente × Oriente e o colonialismo (EF09GE06 · C) · `eur9g` Eurásia: componentes naturais (EF09GE07 · M) · `fro9g` Fronteiras que mudam: tensões e conflitos (EF09GE08 · C) · `min9g` Minorias étnicas e culturais (EF09GE03 · C) |
| 3 · Europa natural | `rel9g` Relevo, rios e lagos da Europa (cap.10 p.33–38 · M + C) · `cli9g` Clima e vegetação europeus (cap.11 p.39–45 · EF09GE16 · M + C) · `ocu9g` Ocupação e uso da terra (cap.12 p.46–49 · EF09GE17 · C) · `pai9g` Paisagens e modos de viver (EF09GE04 · C) |
| 4 · Europa humana | `pop9g` População e envelhecimento (cap.13 p.50–54 · N com tabela) · `urb9g` Cidades europeias (cap.14 p.55–58 · C) · `eco9g` Economia e União Europeia (cap.15–16 p.59–69 · EF09GE09 · M + C) · `rus9g` CEI e Rússia (cap.17–18 p.70–80 · M + C) |
| 5 · Industrialização | `inp9g` Industrialização e circulação de produtos (EF09GE10 · C) · `tec9g` Mudanças técnicas e científicas (EF09GE11 · C) · `agr9g` Urbanização e agropecuária (EF09GE12, EF09GE13 · C) · `cad9g` Cadeias industriais e inovação (EF09GE18 · C) |
| 6 · Ásia | `asi9g` Terras e contrastes da Ásia (cap.19–21 p.81–90 · M + C) · `dem9g` Explosão demográfica (cap.22 p.91–93 · N) · `orm9g` Oriente Médio: petróleo, água e conflitos (cap.23–24 p.94–101 · M + C) · `sud9g` Sudeste Asiático, Tigres, Apec e Asean (cap.25–26 p.102–108 · C) |
| 7 · Gigantes da Ásia | `inn9g` Índia (cap.27 p.109–111 · C) · `jap9g` Japão (cap.28 p.112–114 · C) · `chi9g` China (cap.29 p.115–116 · C) · `cmp9g` Compare: população, PIB e IDH (EF09GE15 · N com tabela) |
| 8 · África | `col9g` Colonização e independências: ano de cada país no mapa (cap.30–31 p.117–120 · M + N) · `nat9g` Paisagem natural da África (cap.32 p.121–124 · M) · `pov9g` Povos e cidades mais populosas (cap.33 p.125–128 · C) · `cfl9g` Conflitos internos (cap.34 p.129–130 · C) |
| 9 · Regiões e mapas | `rgi9g` Regionalização e economia da África (cap.35–36 p.131–146 · M + C) · `oce9g` Oceania (EF09GE16, EF09GE17 · M + C) · `gtm9g` Gráficos e mapas temáticos (EF09GE14 · N com `D.barras`) · `rgm9g` Compare regiões do mundo (EF09GE15 · C) |

---

## 12. Ordem de trabalho sugerida

1. Mova os desenhos do modelo para `conteudo/desenhos.js` (`D.costas`, `D.rosa`, `D.quadra`, `D.mapaBR`) e crie `D.mundo`, `D.americaSul`, `D.globo`, `D.paisagem`, `D.transporte`, `D.semaforo`, `D.placa`, `D.relevo` (seção 2.4). Mostre ao Matheus antes: **desenho novo precisa do "pode"**.
2. Crie `conteudo/hg-comum.js` com a função `conceitos()` (a mesma de `his-modelo.js`) exposta em `api.conceitos`, para História e Geografia usarem a mesma.
3. Um ano por vez: 1º e 2º (desenhos), depois 3º–5º, depois 6º–9º.
4. Para cada ano: fuzz, áudio e jogador no PC e no celular (`DISC=geo ANO=N`); revise os prints; merge na `main`. A série acende sozinha.
5. Avise o Matheus com o link: https://profmatheusbaez.github.io/trilha-matematica-anos-iniciais/

Checklist extra de Geografia (além do checklist do guia do código):
- [ ] IDs únicos no ano (o fuzz não pega ID repetido: confira com `grep -o "id:'[a-z0-9]*g'" conteudo/geoN.js | sort | uniq -d`).
- [ ] Toda capital, sigla e número conferidos com o IBGE de hoje.
- [ ] Toda questão tem **uma só** resposta certa (cuidado: "estado do Nordeste" tem 9 respostas; pergunte por um estado destacado).
- [ ] O mapa cabe no celular e tudo que se toca é `<button data-v>`.
- [ ] Nenhum mapa, texto ou tabela copiado do livro; dados com fonte (IBGE, ONU) e ano.


---

## 13. Prompt: identidade visual e ilustrações (Geografia)

**Antes:** leia [`docs/IDENTIDADE-VISUAL.md`](IDENTIDADE-VISUAL.md). A base comum (etapas A a C: estilo, sistema visual e personagens) tem que estar **aprovada pelo Matheus** antes deste prompt. Os desenhos atuais são genéricos e só dizem **o que** desenhar, não **como**.

### 13.1 Prompt para colar no ChatGPT

> Você é diretor de arte e ilustrador sênior de jogos educativos para celular. Vai criar a parte de **Geografia** da identidade visual do app "trilha" do professor Matheus (alunos do 1º ao 9º ano, escola pública brasileira, celular e laboratório). O nível de qualidade esperado é o do **Duolingo**: personagens com muita personalidade, formas geométricas arredondadas, cores vivas chapadas com um tom de sombra e um brilho, sem contorno preto, movimento e celebração. **Não copie nada do Duolingo** (nem coruja, nem personagens, nem cores da marca), nem do livro didático.
>
> Use o que já foi aprovado: a prancha de estilo, a paleta, o Tuca e a turma de crianças (anexe as imagens aprovadas a cada pedido). A cor da disciplina é **#1565c0 (azul)**, ajustada para a paleta nova com 3 tons.
>
> Entregue, nesta ordem, e pare para aprovação do Matheus a cada etapa:
> 1. **Prancha da disciplina:** o Tuca com **mochila de viagem e bússola** em 4 poses (acenando, apontando, comemorando, pensando); o motivo gráfico (rosa dos ventos, mapa dobrado, globo, alfinete de mapa, trilha pontilhada); a ilustração "hero" da disciplina para o cartão da página inicial; e uma tela de questão de exemplo no celular (390×844).
> 2. **Cabeçalhos de módulo:** uma ilustração horizontal (proporção 3:1) para cada módulo de cada ano. os nomes dos módulos estão nas tabelas das seções 3 a 11 deste plano. Cada uma mostra o tema do módulo com o Tuca ou uma criança da turma, sem texto.
> 3. **Figuras das questões**, listadas abaixo, em vetor (SVG), cada uma reconhecível em 1 segundo no celular.
> 4. **Celebração de fim de módulo** da disciplina (Tuca e turma comemorando com o motivo gráfico).
>
> Regras: sem texto dentro das imagens; diversidade sem estereótipo; partes que o aluno toca ficam como áreas separadas para virar botões HTML (no máximo 8 por figura); tudo tem que caber e ficar nítido num celular de 390 px de largura; entregue o SVG final limpo e otimizado (até ~15 KB por figura, ~40 KB por personagem ou cena).

### 13.2 Figuras que este plano pede
- **Prontos no modelo, a redesenhar:** `D.costas(marca)` (a criança de costas para direita e esquerda), `D.rosa(quais, rotulo)`, `D.quadra(mapa, tocavel)` (quarteirão visto de cima, com casa, escola, praça, padaria), `D.mapaBR(...)` (Brasil em blocos por estado: pode ganhar volume e cor, mas **continua em blocos tocáveis**).
- **A criar** (seção 2.4): `D.mundo` (continentes e oceanos em blocos), `D.americaSul`, `D.globo({linha})` (Equador, trópicos, círculos polares, Greenwich), `D.paisagem(tipo)` (natural, rural, urbana, litoral, serra, rio, **com paisagens brasileiras**: sertão, Amazônia, Pantanal, pampa, cidade grande, cidade pequena), `D.moradia(tipo)` (casa, prédio, oca, palafita, casa de madeira, iglu), `D.transporte(nome)`, `D.semaforo(cor)`, `D.placa(tipo)`, `D.relevo(tipo)` (montanha, planalto, planície, depressão em perfil), `D.fuso`, `D.piramide`.
- **Cabeçalhos de módulo:** paisagens do Brasil e do mundo vistas como "cartões-postais" ilustrados, sem pontos turísticos copiados de foto.

### 13.3 Cuidados próprios de Geografia
**Geografia correta:** o mapa do Brasil em blocos respeita a posição relativa dos estados; o globo tem as linhas no lugar certo; os biomas têm a vegetação certa (não ponha palmeira no pampa). Nada de nome escrito dentro do mapa (os rótulos são botões HTML). Moradias e povos de outros países com respeito, sem exotismo.

### 13.4 Prompts de imagem (em inglês, para o gerador de imagens)
Comece cada um com o **bloco de estilo-mestre** de `IDENTIDADE-VISUAL.md` (seção 6) e anexe a prancha aprovada.
- **Hero da disciplina:** `Tuca the mascot with a travel backpack and a compass, standing on a big friendly globe, a compass rose and a folded map nearby, a dotted path crossing Brazilian landscapes (Amazon forest, beach, city skyline, farm); two diverse Brazilian kids exploring. Wide format, plain light background, no text.`
- **Amostras para a prancha:**
1. `six Brazilian landscape postcards: Amazon rainforest river, northeastern sertão, Pantanal wetland, southern pampa, big city, small countryside town; same style, no text`
2. `a top-down view of a city block: houses, school, square with trees, bakery, streets with crosswalk, cute toy-map look`
3. `a children's compass rose, eight points, no letters (letters added later in HTML)`
4. `a set of transports: bus, bicycle, train, boat, airplane, car, same size and style`

Cada imagem aprovada é redesenhada em SVG limpo (veja `IDENTIDADE-VISUAL.md`, seção 6), entra em `assets/ilustracoes/geo/` e é ligada à mesma função `D.*` de hoje, sem mudar os parâmetros. Depois, rode `DISC=geo ANO=n node testes/jogador.mjs` e mostre os prints do celular ao Matheus.

# Plano de atividades · História, 1º ao 9º ano

Este plano é para a IA que vai construir as trilhas de História (ChatGPT, Codex ou outra). Ele segue **o mesmo padrão** das trilhas de Matemática, Português e Geografia. Antes de começar, leia nesta ordem:
1. [`AGENTS.md`](../AGENTS.md): o projeto, o método e o fluxo de trabalho.
2. [`docs/plano/00-MOTOR-E-CODIGO.md`](plano/00-MOTOR-E-CODIGO.md): o motor `U()`, os tipos de questão, os desenhos e os testes. **Vale igual para História.**
3. [`docs/PLANO-PORTUGUES.md`](PLANO-PORTUGUES.md), seções 1 e 2: as regras das disciplinas novas.
4. Este arquivo e o modelo testado [`docs/modelos/his-modelo.js`](modelos/his-modelo.js).

Fontes analisadas, página por página:
- **Caderno do Futuro (IBEP, 2013), livros do professor.**
  - **1º ao 5º ano: História e Geografia vêm no MESMO livro** ("HG1" a "HG5"). As páginas de História estão abaixo; o resto é Geografia (veja [`PLANO-GEOGRAFIA.md`](PLANO-GEOGRAFIA.md)).
    - HG1: História p.4–44. HG2: História p.4–38, p.45–51 e as datas comemorativas p.74–112. HG3: História p.4–52 e as datas p.86–111. HG4: História p.4–37. HG5: História p.4–58.
  - **6º ao 9º ano: livro só de História** ("H6" a "H9"): H6 138 p. (14 cap.), H7 114 p. (13 cap.), H8 104 p., H9 134 p.
    - O **H8 é escaneado** (sem texto no PDF): ele foi lido com OCR. Começa no Primeiro Reinado e vai até a crise de 1929 e o fascismo.
    - O **H9** começa na República Velha e vai até o século XXI.
    - Atenção: o livro antigo não segue a BNCC. O Iluminismo e as revoluções estão no H7, mas a BNCC os põe no 8º ano; a Primeira Guerra, a Revolução Russa e 1929 estão no H8, mas a BNCC os põe no 9º. **Este plano segue a BNCC** e diz de que livro e página vem cada conteúdo.
  - São cerca de 690 páginas de História e uns 800 exercícios.
- Planejamentos BNCC de História do prof. Leonardo Portal (1º ao 9º ano). Os códigos abaixo seguem a BNCC oficial e batem com os planejamentos. Confira cada código antes de publicar.

Os livros e os planejamentos **não** estão no repositório (direitos autorais). Use do livro o **tipo** de exercício e o **conteúdo** (fatos, datas, conceitos). Nunca copie textos, documentos de época, imagens nem cruzadinhas inteiras.

### O que o livro pede, em números (contagem dos enunciados, todas as páginas)
| Tipo de exercício no livro | 1º–5º | 6º–9º |
| --- | --- | --- |
| "Responda / O que foi / Quem foi / Por que / Cite" | ~50% | ~40% |
| "Complete as frases / o diagrama" | ~15% | ~8% |
| "Assinale, marque com X, sublinhe" (alternativas em "( )") | ~8% | ~25% |
| "V ou F" | ~3% | ~8% |
| "Relacione as colunas / numere / associe" | ~7% | ~8% |
| Linha do tempo, datas, séculos, "ordem cronológica" | ~5% | ~8% |
| Mapa (capitanias, rotas, Inconfidência, impérios) | ~2% | ~3% |
| "Desenhe, pesquise, cole, entreviste, escreva carta/poema" | ~25% (no 1º–3º) | ~2% |
| Cruzadinha e caça-palavras | ~5% | ~2% |

Conclusão: o centro da trilha de História é o **banco de conceitos** (padrão C: quem/o quê/onde/quando, V ou F, relacione), a **linha do tempo** (padrão T: ordem, anos passados, século) e, no 1º e 2º ano, **cenas e sequências** (padrão S).

---

## 1. Regras que valem para todas as unidades

1. **9 módulos × 4 unidades × 5 fases = 180 fases por ano.** Cada módulo tem 20 fases (Conheça → Faça igual → Varie → Sem ajuda → Desafio).
2. **90% jogam sem som.** O `p` tem toda a informação do `s`: nomes, anos e lugares escritos. No 1º ano, as respostas são desenhos.
3. **Cabe no celular** (390×844), sem rolar. Linha do tempo com no máximo 4 marcos na tela.
4. **Uma ação por tela.** Leitura de até 3 linhas (1º–5º) ou 5 linhas (6º–9º).
5. **Do conhecido ao distante:** minha vida → família → escola → cidade → Brasil → mundo. Fatos sempre com o "quando" (ano ou século) e o "onde".
6. **Fatos conferidos.** Datas e nomes checados em duas fontes (o livro é de 2013). Em dúvida, pergunte o conceito, não o número.
7. **Temas sensíveis com cuidado.** Escravidão, genocídio indígena, guerras, Holocausto, ditaduras e racismo:
   - linguagem respeitosa ("pessoas escravizadas", "povos indígenas"), sem imagem de violência;
   - destaque a resistência e a ação das pessoas (quilombos, revoltas, movimentos), não só o sofrimento;
   - nenhuma pergunta em tom de brincadeira sobre isso e **nada de kart com tema de guerra**: a corrida do Desafio é só a mecânica, o texto continua sério.
8. **Sem rostos de pessoas reais.** Não desenhe Tiradentes, D. Pedro, Vargas etc. Use o nome escrito e um símbolo (coroa, bandeira, documento, objeto da época).
9. **Pontos de vista:** onde a BNCC pede "comparar pontos de vista", o app mostra duas visões e pergunta qual é de quem. Não dê opinião política sobre governos recentes: pergunte só fatos (datas, nomes, leis).

## 2. Código: como encaixar a História no app que já existe

### 2.0 Referência do código (onde está cada coisa)

**Modelo pronto e testado:** [`docs/modelos/his-modelo.js`](modelos/his-modelo.js).
- Testado em 20/12/2026 carregado no app: fuzz com 42 mil questões sem problemas; jogador no PC e no celular (1º e 5º ano) com `errors: none` e `cortes: 0`.
- Copie esse arquivo para começar cada `conteudo/hisN.js`:

| Padrão | Função/unidade no modelo | Usado em |
| --- | --- | --- |
| **S** · Sequência com desenhos (antes/depois, mais velho, o que vem primeiro) | `pessoa(fase)` + unidade `vida` (`vid1h`) | 1º e 2º ano: fases da vida, rotina do dia, antes e hoje, objetos antigos e novos |
| **T** · Linha do tempo: o que veio primeiro (N1/N4), quantos anos se passaram (N2, `conta`), em que século (N3, romanos) | `linhaTempo(evs, marca)`, `SECULO(ano)`, `ROMANO(n)` + unidade `crono` (`cro5h`) | 2º ao 9º ano: basta trocar o banco `EVS = [[ano, 'fato curto'], ...]` |
| **C** · Banco de conceitos: N1 "O que é: [explicação]?" → N2 V ou F → N3 "[Nome] é…" → N4 N1 sem ajuda | `conceitos({ano, id, title, bncc, BANCO})` + unidade `col` (`col5h`) | A maioria das unidades do 3º ao 9º. **A mesma função serve à Geografia** |
| **M** · Toque no mapa (capitanias, Inconfidência, rotas, revoltas por província) | `mapaBR()` de [`geo-modelo.js`](modelos/geo-modelo.js) | 4º, 5º, 7º e 8º ano |
| **N** · Número com relógio e calendário | `D.relogio`, `D.digital`, `D.calendario` (já existem; veja `rel2` em `conteudo/ano2.js:274`) | 1º e 2º ano: horas, dias da semana, meses, idade |

Código do motor que você vai usar (mesmas linhas citadas em [`plano/00-MOTOR-E-CODIGO.md`](plano/00-MOTOR-E-CODIGO.md)):

| O quê | Onde |
| --- | --- |
| `U(sp)`: cria a unidade de 5 fases | `index.html` ~1627 |
| `MOD(ano, nome, unidades, disc)`: aqui `disc = 'his'` | `index.html` ~1636 |
| `GEN.G`: confere `ans` (no `opc`, a certa tem que estar em `opts` ou num `data-v` do `pic`; no `conta`, `ans` só com dígitos) | `index.html` ~1637–1645 |
| `RENDER.G`: desenha `opc` e `conta`; o `eq` aceita texto como `1822 − 1500 = {?}` | `index.html` ~1650–1667 |
| Classes dos botões `opc`: `txt` (frases), `cenas` (desenhos), `mini`, `fila` | CSS `.gopts.*` ~297–331 |
| Página inicial: `DISC` já tem `his` (cor e ilustração) | `index.html` ~680–728 |
| `api` recebida pelo arquivo: `U, MOD, rnd, pick, shuffle, D, ...` | `index.html` ~1716 |
| Calendário e relógio prontos | `D.calendario(mes, ano, [dias])`, `D.relogio(h, m)`, `D.digital(h, m)`, `D.MESES` em `conteudo/desenhos.js` |
| Exemplo de calendário no motor | `tmp` em `conteudo/ano1.js:150-165` |
| Jogador só de História | `DISC=his ANO=5 node testes/jogador.mjs` |

**Atenção (aprendido no teste):**
- Tudo que o aluno toca tem que ser **`<button data-v>` HTML** (o jogador usa `el.click()`, que não existe em SVG).
- Na linha do tempo, os textos têm **2 linhas no máximo e fonte 24+** no `viewBox` de 640, senão somem no celular. A função do modelo já quebra o texto em duas linhas.
- `ans` de `opc` pode ter espaços e acentos (`'Lei Áurea'`), mas não aspas.

### 2.1 Disciplina no `MOD`
```js
MOD(5, 'Módulo 3 · Brasil Colônia', [col5h, exp5h, cap5h, inv5h], 'his');
```
A série acende sozinha na página inicial.

### 2.2 Arquivos e IDs
- `conteudo/his1.js` … `conteudo/his9.js`, um por ano.
- IDs terminam em **`h` + ano**: `vid1h`, `cro5h`, `col5h`, `feu6h`.
- `<script src>` no `index.html`, `FILES` no `sw.js` (suba o `CACHE`) e `README.md`.
- Testes: `N=200 node testes/fuzz.mjs`, `node testes/audio.mjs` e `DISC=his ANO=N node testes/jogador.mjs`.
- Crie `conteudo/hg-comum.js` com `conceitos()` e `linhaTempo()` em `api`, para História e Geografia usarem as mesmas funções (seção 12).

### 2.3 Do livro para o app

| No livro | No app |
| --- | --- |
| "O que foi / Quem foi / O que eram as bandeiras?" | **C** N1/N3: "O que é: [explicação]?" com 3 nomes, ou "[Nome] é…" com 3 explicações |
| "Assinale as afirmações corretas / Marque o que NÃO foi medida…" | **C** N2: uma afirmação por tela, Verdadeiro ou Falso. "Qual NÃO foi" vira `opc` com 3 frases (2 certas, 1 errada) e p "Qual destas NÃO aconteceu?" |
| "Relacione as colunas / Associe / Numere a 2ª coluna" | **C**: um par por questão ("A Cabanagem aconteceu em…") |
| "Complete com as palavras do quadro" | `opc` `txt`: a frase com `<u>&nbsp;?&nbsp;</u>` e 3 palavras |
| "Em que ano / Em que século / Quando" | **T** N3 (século, `opc` com romanos) ou `conta` com o ano |
| "Escreva as frases na ordem em que aconteceram / Registre os fatos às datas" | **T** N1/N4: "Qual aconteceu primeiro?" |
| "Quantos anos durou…" | **T** N2: `conta` com `eq` `fim − início = {?}` |
| "Escreva no mapa / Localize no mapa / Pinte o estado" | **M**: toque no estado (`mapaBR`) |
| "Cruzadinha / caça-palavras / diagrama" | **C** N1 com a pista da cruzadinha como explicação |
| "Leia o texto e responda" | `pic` com texto **próprio** curto (`<div class="leitura">`) e pergunta `opc` |
| "Desenhe / cole / pesquise / entreviste / escreva uma carta" | Não corrige sozinho. Troque por "Qual destas cenas mostra…" ou deixe para o professor fora do app |
| "Na sua opinião…" | Não tem resposta certa. Vira pergunta de fato ligada ao tema, ou fica fora do app |

### 2.4 Desenhos novos
Estilo de `conteudo/desenhos.js` (contorno `#163040`, cores chapadas, `class="dsn"`, largura com `var(--z)`).
- **Prontos no modelo** (só mover): `D.pessoa(fase)` (bebê, criança, adulto, idoso) e `D.linhaTempo(evs, marca)`.
- **A criar:**
  - `D.familia(quem)`: avó, avô, mãe, pai, irmã, irmão, bebê (1º–2º).
  - `D.antigo(obj)`: pares antigo × novo: telefone de disco × celular, lampião × lâmpada, carroça × carro, ferro a brasa × ferro elétrico, máquina de escrever × computador, lousa × tablet (1º–3º).
  - `D.rotina(momento)`: acordar, escovar os dentes, escola, almoço, brincar, dormir, com o céu de manhã/tarde/noite (1º).
  - `D.festa(nome)`: símbolos de datas (ovo de Páscoa, balão junino sem fogo, bandeira do Brasil, árvore de Natal, livro) (1º–3º).
  - `D.bandeira('BR')`: bandeira do Brasil correta (proporções 14×20, 27 estrelas) (2º–5º).
  - `D.simbolo(tema)`: coroa, caravela, engenho, cafezal, fábrica, urna de voto, documento/Constituição, corrente quebrada (4º–9º). Use no Conheça e como botão `cenas` (nunca rosto de pessoa real).
  - `D.caravela()` com bússola e astrolábio para o módulo das navegações (5º, 7º).

### 2.5 Padrões de fase (N1 → N4)
- **S · sequência**: N1 "Quem é mais velho / o que é mais antigo?" 2 desenhos com ajuda → N2 "Qual vem primeiro?" 3 desenhos → N3 "O que vem depois?" → N4 "O que vem antes?" e "depois" misturados.
- **T · linha do tempo**: N1 "Qual aconteceu primeiro?" 2 fatos com os anos e a linha na tela → N2 "Quantos anos se passaram?" (`conta`) → N3 "Em que século?" (romanos com o número ao lado) → N4 3 fatos, sem anos.
- **C · conceitos**: veja a função. Banco com 8 a 12 pares escritos por você; explicações de até ~60 letras; uma só resposta certa.
- Os **Conheça** de C e T precisam de **2 a 3 passos que contem a história** (o que, quando, por quê), com um desenho de símbolo em cada passo. Não use o Conheça automático da função (`intro` padrão) nas unidades publicadas: passe `intro:[...]` escrito à mão.

---

## 3. 1º ano · Eu, minha família e meu tempo (HG1, História p.4–44, 6 blocos)

O livro: "Marque as características", "Desenhe como você é", um acontecimento importante (p.4–7); nome, sobrenome e "com quem você vive" (p.8–12); o tempo passa: o que faço ao longo do dia, aniversário, "como foi seu último aniversário" (p.13–19); a história da família e quem me ensinou (p.20–22); a escola, moradia e profissões (p.23–28); datas comemorativas: Páscoa, Dia do Livro, profissões, reciclagem, festas juninas, mensagens e bilhetes (p.29–44). Quase tudo é desenhar, pintar e circular.

Habilidades: EF01HI01 a EF01HI08. **O 1º ano não lê:** respostas em desenho (`cls:'cenas'`).

| Módulo | Unidades (id · conteúdo · livro · BNCC · padrão) |
| --- | --- |
| 1 · Eu | `vid1h` **Eu cresço: antes e depois (pronta no modelo)** (p.6 · EF01HI01 · S) · `eu1h` Eu sou assim: menino/menina, cabelo, altura, o que gosto (p.4–5 · EF01HI01 · cenas) · `nom1h` Meu nome e o da família: quem tem o mesmo sobrenome (p.8–9 · EF01HI02 · cenas com cartões de nome) · `lem1h` Lembranças: objetos de quando eu era bebê (chupeta, mamadeira) × de hoje (EF01HI01 · S) |
| 2 · Família | `fam1h` Quem é quem: avó, mãe, irmão (p.10–11 · EF01HI02 · cenas com `D.familia`) · `tip1h` Famílias são diferentes: quem mora com quem (p.11 · EF01HI07 · cenas) · `fan1h` Família de antigamente e de hoje (EF01HI07 · S com `D.antigo`) · `tar1h` Tarefas de cada um em casa (EF01HI03 · cenas) |
| 3 · O tempo passa | `dia1h` Manhã, tarde, noite: o que faço (p.13–15 · EF01HI04 · cenas com `D.rotina`) · `ado1h` Antes, durante, depois: 3 cenas em ordem (p.15 · EF01HI04 · S) · `sem1h` Ontem, hoje, amanhã no calendário (EF01HI04 · N com `D.calendario`, copie `tmp` de `ano1.js:150`) · `ani1h` Aniversário: fico um ano mais velho; quantas velas (p.18–19 · EF01HI01 · N) |
| 4 · Meus lugares | `amb1h` Casa, escola, rua: onde acontece cada coisa (EF01HI04 · cenas) · `reg1h` Regras em casa e na escola: certo ou errado (EF01HI03 · 2 botões) · `pap1h` Meu papel: filho, aluno, amigo (EF01HI03 · cenas) · `aju1h` Quem me ensinou a fazer isso: amarrar o sapato, andar de bicicleta (p.21–22 · EF01HI06 · cenas) |
| 5 · A escola | `esc1h` Quem trabalha na escola: professora, merendeira, porteiro (p.23–27 · EF01HI06 · cenas) · `sal1h` Objetos da sala de aula (p.28 · cenas) · `hes1h` A escola de antigamente × de hoje (lousa, tinteiro, uniforme) (EF01HI06 · S) · `mat1h` Material escolar: para que serve cada um (cenas) |
| 6 · Brincadeiras | `bri1h` Brincadeiras de hoje e de antigamente: pião, amarelinha, videogame (EF01HI05 · S) · `brq1h` Brinquedo antigo ou novo (EF01HI05 · 2 botões) · `pov1h` Brincadeiras de outros povos: peteca indígena (EF01HI05 · cenas) · `jun1h` Brincar junto: esperar a vez, regras (EF01HI05 · certo/errado) |
| 7 · Trabalho | `pro1h` Profissões das pessoas da família (p.33–34 · EF01HI06 · cenas) · `ins1h` Instrumento de cada profissão (cenas) · `cas1h` Trabalho em casa e trabalho fora (EF01HI03 · 2 botões) · `cui1h` Cuidar do lugar: lixo no lixo, economizar água (p.37 · EF01HI04 · certo/errado) |
| 8 · Festas I | `pas1h` Carnaval e Páscoa: símbolos (p.30–31 · EF01HI08 · cenas com `D.festa`) · `liv1h` Dia do Livro: ler é bom (p.32 · cenas) · `mae1h` Dia das Mães e dos Pais: família comemora (EF01HI08 · cenas) · `fju1h` Festa junina: comidas e danças (p.38 · cenas) |
| 9 · Festas II | `esf1h` Festa da escola × festa da família (EF01HI08 · 2 botões) · `fol1h` Folclore: Saci, Curupira, Iara (cenas) · `ind1h` Dia dos Povos Indígenas: modos de viver (cenas, sem estereótipo) · `nat1h` Natal e Ano-Novo; datas no calendário (EF01HI08 · N) |

---

## 4. 2º ano · Tempo, memória e comunidade (HG2, História p.4–38, p.45–51 e p.74–112)

O livro: poema de identidade e "represente você" (p.4–5), cada pessoa tem uma história e **"construa sua linha do tempo"** (p.8–13), família e o sustento da família ("relacione os nomes às descrições", p.14–18), a casa, tipos de moradia, cômodos e construção (cruzadinha, "ligue cada trabalhador", p.19–27), a escola, trabalho na escola, direitos e deveres ("numere", "certo ou errado", p.28–38), **o tempo, relógio, calendário e estações** ("marque nos relógios", "adivinhe quem eu sou", p.45–51) e muitas datas: Carnaval, Páscoa, Monteiro Lobato, povos indígenas, Tiradentes, o nome Brasil, Trabalho, Mães, folclore (parlendas, lendas, brincadeiras), Árvore, trânsito, direitos da criança, Independência, bandeira e Natal (p.74–112).

Habilidades: EF02HI01 a EF02HI11.

| Módulo | Unidades (id · conteúdo · livro · BNCC · padrão) |
| --- | --- |
| 1 · Minha história | `lin2h` Minha linha do tempo: nasci, andei, entrei na escola (p.11 · EF02HI06 · T com idades no lugar dos anos) · `ado2h` Antes, durante, depois, ao mesmo tempo (EF02HI06 · S) · `mem2h` O que mudou e o que ficou igual em mim (EF02HI03 · 2 botões) · `doc2h` Documentos e objetos que contam minha história: certidão, foto, boletim (EF02HI04, EF02HI05 · C) |
| 2 · Marcar o tempo | `rel2h` Horas no relógio (p.45 · EF02HI07 · N, copie `rel2` de `ano2.js:274`) · `cal2h` Dias da semana e meses (EF02HI07 · N com `D.calendario`) · `est2h` Estações do ano (p.50–51 · C com cenas) · `med2h` Dia, semana, mês, ano, década: do menor ao maior (EF02HI07 · ordem) |
| 3 · Família | `fam2h` Parentes: avós, tios, primos (p.15–16 · EF02HI01 · relacione) · `sus2h` O sustento da família e o trabalho (p.17–18 · EF02HI10 · C) · `fon2h` Histórias da família: fotos, cartas, relatos (EF02HI08 · C) · `gua2h` Guardar ou jogar fora: por que alguns objetos são preservados (EF02HI09 · 2 botões) |
| 4 · Moradia | `mor2h` Tipos de moradia (p.19–20 · EF02HI02 · cenas) · `cmd2h` Cômodos da casa (p.23–24 · cenas) · `ctr2h` Quem constrói a casa: pedreiro, eletricista, pintor (p.25 · relacione) · `end2h` Endereço: rua, número, bairro, cidade (p.25–26 · C) |
| 5 · Escola e comunidade | `esc2h` A história da escola (p.29 · C) · `tes2h` Quem trabalha na escola e o que faz (p.30–31 · relacione) · `dir2h` Direitos e deveres do aluno (p.34 · certo/errado) · `gru2h` Grupos sociais: família, escola, time, vizinhos (EF02HI01 · C) |
| 6 · Trabalho na comunidade | `pap2h` Papéis sociais na comunidade (EF02HI02 · C) · `tra2h` Formas de trabalho e sua importância (EF02HI10 · C) · `amb2h` Trabalhos que afetam o ambiente (EF02HI11 · C) · `ant2h` Trabalho de antigamente × de hoje (S com `D.antigo`) |
| 7 · Datas I | `car2h` Carnaval e Páscoa (p.75 · C) · `lob2h` Dia do Livro e Monteiro Lobato (p.77 · C) · `ind2h` Povos indígenas: quem são e direitos (p.79–80 · C) · `tir2h` Tiradentes: 21 de abril (p.81–82 · C) |
| 8 · Datas II | `nbr2h` A chegada dos portugueses e o nome Brasil (p.83–84 · C) · `trb2h` 1º de Maio, Dia do Trabalho (p.85 · C) · `mae2h` Mães e pais (p.86–87 · cenas) · `fol2h` Folclore: parlendas, lendas, brincadeiras (p.88–92 · C) |
| 9 · Datas III | `arv2h` Dia da Árvore (p.95–96 · C) · `cri2h` Direitos da criança (p.104–107 · certo/errado) · `idp2h` Independência e bandeira (p.108–110 · C com `D.bandeira`) · `nat2h` Natal e Ano-Novo; datas no calendário (p.112 · N) |

---

## 5. 3º ano · A cidade e sua história (HG3, História p.4–52 e p.86–111, blocos 1 a 6 e 12)

O livro: a comunidade, direitos e deveres e a Declaração dos Direitos da Criança (p.4–8); a comunidade familiar, dados pessoais e agenda (p.9–11); a escola: pesquisa, sala de aula, princípios dos direitos, trajeto (p.12–20); o município, zona urbana e rural, a cidade, o bairro e os serviços públicos, com **gráfico** (p.21–39); o trabalho e as profissões, servidores públicos, classificar produtos (p.40–50); as diversões (p.51–52); datas: Carnaval, Páscoa, Dia do Livro, **Inconfidência e Tiradentes com mapa** (p.92–93), descobrimento (p.94), abolição e quilombos (p.97), meio ambiente, folclore, Independência, árvore, criança, República, bandeira (p.86–111).

Habilidades: EF03HI01 a EF03HI12.

| Módulo | Unidades (id · conteúdo · livro · BNCC · padrão) |
| --- | --- |
| 1 · Comunidade e direitos | `com3h` O que é comunidade (p.4–5 · EF03HI01 · C) · `dvr3h` Direitos e deveres (p.5–6 · certo/errado) · `dcr3h` Direitos da criança (p.7, p.18 · C) · `fam3h` Comunidade familiar: dados pessoais (p.9–11 · C) |
| 2 · Quem formou a cidade | `gru3h` Grupos que formaram a cidade: indígenas, africanos, migrantes, imigrantes (EF03HI01 · C) · `aco3h` Acontecimentos da cidade ao longo do tempo (EF03HI02 · T com banco local de exemplo) · `fon3h` Fontes: foto, jornal, documento, relato (EF03HI02 · C) · `pdv3h` Pontos de vista sobre um mesmo fato (EF03HI03 · `opc` "quem disse isso") |
| 3 · Memória e patrimônio | `pat3h` Patrimônio histórico e cultural (EF03HI04 · C) · `mim3h` Material ou imaterial (EF03HI04 · 2 botões) · `mar3h` Marcos históricos da cidade (EF03HI05 · C) · `nom3h` Nomes de ruas, praças e monumentos: por que homenageiam (EF03HI06 · C) |
| 4 · Município | `mun3h` Município: prefeito, vereadores, câmara (p.21–23 · C) · `pub3h` Espaços públicos: rua, praça, escola, hospital, prefeitura (EF03HI09 · C) · `dom3h` Doméstico, público ou de conservação (EF03HI10 · 3 botões) · `ser3h` Serviços públicos (p.35–39 · relacione) |
| 5 · Cidade e campo | `urb3h` Vida na cidade e no campo, hoje e antes (p.24–30 · EF03HI08 · C) · `dif3h` Comunidades diferentes na cidade (EF03HI07 · C) · `bai3h` O bairro e sua história (p.34 · C) · `gra3h` Gráfico: quantos moradores (p.26–27 · N com `D.barras`) |
| 6 · Trabalho e lazer | `pro3h` Profissões (p.40–41 · C) · `spu3h` Servidores públicos (p.42 · C) · `tcc3h` Trabalho na cidade e no campo (EF03HI11 · 2 botões) · `lzr3h` Lazer de antes e de hoje (p.51–52 · EF03HI12 · S) |
| 7 · Escola | `esc3h` História da minha escola (p.12–14 · C) · `sal3h` Como deve ser a sala de aula (p.15–17 · certo/errado) · `alu3h` O que um aluno deve fazer (p.19 · C) · `ant3h` Escola antiga × de hoje (S) |
| 8 · Datas I | `inc3h` Inconfidência Mineira e Tiradentes (p.92–93 · C + M "toque em Minas Gerais") · `che3h` Chegada dos portugueses, 1500 (p.94 · C) · `abo3h` Abolição e quilombos (p.97 · C) · `amb3h` Dia do Meio Ambiente (p.98 · certo/errado) |
| 9 · Datas II | `fol3h` Folclore (p.101–102 · C) · `idp3h` Independência, 7 de setembro (p.104–105 · C) · `rep3h` República, 15 de novembro (p.109–110 · C) · `sim3h` Símbolos nacionais e datas: qual data é de qual fato (p.111 · T) |

---

## 6. 4º ano · Do nomadismo ao Brasil República (HG4, História p.4–37, 9 blocos)

O livro: a história de cada um, certidão e carteira de identidade (p.4–6); a chegada dos portugueses, nomes dados à terra, os primeiros habitantes (cruzadinha: chefe guerreiro, alimento, divindade, p.9–12); **capitanias hereditárias com mapa** ("procure no diagrama", "pinte no mapa o estado onde você mora", p.13–15); governo-geral e jesuítas ("assinale as afirmações corretas", p.16–17); Inconfidência (p.18–19); a vinda da corte e a Independência (Dia do Fico, p.20–22); escravidão e abolição, quilombos, abolicionistas (p.23–25); a República (p.26–28, "registre os fatos às datas"); datas e cidadania: Carnaval, consumidor e Procon, água, povos indígenas hoje, trabalho, meio ambiente, trânsito (p.29–37).

Habilidades: EF04HI01 a EF04HI11.

| Módulo | Unidades (id · conteúdo · livro · BNCC · padrão) |
| --- | --- |
| 1 · A história de cada um | `doc4h` Documentos: certidão e identidade (p.4–5 · EF04HI01 · C) · `fon4h` Fontes da minha história (p.6 · C) · `aca4h` A história é a ação humana no tempo (EF04HI01 · C) · `mar4h` Grandes marcos: nomadismo, agricultura, pastoreio, indústria (EF04HI02 · T sem anos, ordem) |
| 2 · Natureza e trabalho humano | `nat4h` Seres humanos e natureza: caça, coleta, plantio (EF04HI04 · C) · `cam4h` Ocupação do campo e intervenções na natureza (EF04HI05 · C) · `cid4h` Transformações da cidade ao longo do tempo (EF04HI03 · S) · `ind4h` Povos indígenas: modo de vida (p.11–12 · C) |
| 3 · Chegada dos portugueses | `che4h` 1500: a frota de Cabral, os nomes da terra (p.9–10 · C) · `pau4h` Pau-brasil e escambo (p.10 · C) · `cap4h` Capitanias hereditárias (p.13–15 · C + M) · `gov4h` Governo-geral, Salvador e jesuítas (p.16–17 · C) |
| 4 · Rumo à independência | `cro4h` Linha do tempo da Colônia ao Império (T, banco do modelo) · `inc4h` Inconfidência Mineira (p.18–19 · C) · `cor4h` A corte portuguesa no Brasil (p.20–21 · C) · `idp4h` Dia do Fico e Independência (p.21–22 · T + C) |
| 5 · Escravidão e liberdade | `esc4h` Africanos escravizados: trabalho e resistência (p.23–25 · C) · `qui4h` Quilombos (p.25 · C) · `lei4h` Leis até a Lei Áurea (p.25 · T) · `rep4h` Proclamação da República (p.26–28 · C) |
| 6 · Caminhos e circulação | `des4h` Deslocamentos de pessoas e mercadorias ao longo do tempo (EF04HI06 · S) · `rot4h` Caminhos por terra, rio e mar e o comércio (EF04HI07 · C) · `cmu4h` Meios de comunicação ao longo do tempo (EF04HI08 · T sem anos) · `fer4h` Ferrovias e estradas mudam as cidades (EF04HI06 · C) |
| 7 · Migrações | `mig4h` Por que as pessoas migram (EF04HI09 · C) · `flx4h` Povos que formaram o Brasil (EF04HI10 · C) · `imi4h` Imigrantes: de onde vieram e onde se fixaram (EF04HI10 · C + M) · `int4h` Migração interna e mudanças na cidade (EF04HI11 · C) |
| 8 · Cidadania | `con4h` Direitos do consumidor e Procon (p.31 · C) · `agu4h` Água: direito e cuidado (p.31–32 · certo/errado) · `pin4h` Povos indígenas hoje: direitos e terras (p.33 · C) · `trb4h` Trabalho e direitos dos trabalhadores (p.34 · C) |
| 9 · Datas e símbolos | `amb4h` Meio ambiente (p.35 · C) · `trn4h` Trânsito e cidadania (p.36–37 · certo/errado) · `dat4h` Data ↔ fato: 21/4, 22/4, 13/5, 7/9, 15/11 (T + relacione) · `sim4h` Símbolos nacionais (C com `D.bandeira`) |

---

## 7. 5º ano · Do mar ao Brasil de hoje (HG5, História p.4–58, blocos 1 a 5)

O livro: **expansão marítima** (cruzadinha, "para que servem a bússola e o astrolábio", Colombo, Vasco da Gama, "relacione", p.4–8); Brasil Colônia: chegada, primeiros habitantes, Funai, primeiras expedições, capitanias com mapa, governo-geral ("associe"), invasões francesas, cana-de-açúcar, invasões holandesas (p.9–25); expansão do território: entradas e bandeiras, Revolta de Beckman, Guerra dos Emboabas, dos Mascates, Revolta de Filipe dos Santos, Inconfidência com mapa, Conjuração Baiana, Família Real (p.26–36); **Império**: Independência, Primeiro Reinado, regências e revoltas ("relacione revolta e província"), Segundo Reinado e leis abolicionistas ("escreva as frases na ordem", p.37–48); **República**: Proclamação, República Velha ("marque um x na resposta certa"), Era Vargas, redemocratização, Constituição de 1988, governos (p.49–58).

Habilidades: EF05HI01 a EF05HI10.

| Módulo | Unidades (id · conteúdo · livro · BNCC · padrão) |
| --- | --- |
| 1 · Grandes navegações | `nav5h` Por que navegar: especiarias e caminhos (p.4–5 · C) · `ins5h` Caravela, bússola, astrolábio (p.6 · C com `D.caravela`) · `rot5h` Colombo, Vasco da Gama, Cabral: quem chegou onde (p.7–8 · relacione) · `cro5h` **Linha do tempo do Brasil (pronta no modelo)** (EF05HI08 · T) |
| 2 · Povos e culturas | `ind5h` Indígenas: modos de vida e palavras de origem tupi (p.12–14 · EF05HI01 · C) · `fun5h` Direitos indígenas hoje (p.14 · C) · `afr5h` Povos africanos e suas culturas (EF05HI01 · C) · `rel5h` Religiões e identidade dos povos antigos (EF05HI03 · C) |
| 3 · Brasil Colônia I | `col5h` **Brasil Colônia (pronta no modelo)** (p.9–25 · C) · `exp5h` Primeiras expedições e Martim Afonso (p.16 · C) · `cap5h` Capitanias e governo-geral (p.17–20 · C + M "escreva no mapa os nomes das capitanias" → toque no estado de hoje) · `inv5h` Invasões francesas e holandesas (p.21–25 · C + T) |
| 4 · Brasil Colônia II | `acu5h` Açúcar e engenho; trabalho escravo (p.22–23 · C) · `ban5h` Entradas e bandeiras: o território cresce (p.27–28 · C) · `our5h` Ouro em Minas Gerais (p.30–32 · C) · `rcl5h` Revoltas coloniais e onde aconteceram (p.29–32 · relacione + M) |
| 5 · Independência | `inc5h` Inconfidência Mineira (p.33–34 · C + M) · `cjb5h` Conjuração Baiana (p.35 · C) · `fre5h` A Família Real no Brasil (p.36 · C) · `idp5h` A Independência (p.38–39 · C + T) |
| 6 · Império | `pri5h` Primeiro Reinado (p.40–41 · C) · `reg5h` Regências e revoltas: Cabanagem, Sabinada, Balaiada, Farroupilha (p.42–43 · relacione + M) · `seg5h` Segundo Reinado: café e imigrantes (p.44 · C) · `abo5h` Leis abolicionistas em ordem: 1850, 1871, 1885, 1888 (p.45–47 · T) |
| 7 · República | `rep5h` Proclamação da República (p.49 · C) · `rvl5h` República Velha: café com leite e coronelismo (p.50–51 · C) · `var5h` Era Vargas (p.51–52 · C) · `red5h` Redemocratização e Constituição de 1988 (p.53–55 · C + T) |
| 8 · Cidadania | `est5h` Estado e os três poderes (EF05HI02 · C) · `cid5h` Cidadania, diversidade e direitos humanos (EF05HI04 · certo/errado) · `con5h` Conquista de direitos: voto feminino, leis trabalhistas, ECA (EF05HI05 · T) · `pdv5h` Pontos de vista sobre um tema atual (EF05HI09 · `opc`) |
| 9 · Memória e comunicação | `tmp5h` Calendários de outros povos: indígenas, africanos (EF05HI08 · C) · `lin5h` Linguagens e tecnologias de comunicação (EF05HI06 · T sem anos) · `mem5h` Marcos de memória: monumentos e feriados (EF05HI07 · C) · `pat5h` Patrimônio material e imaterial da humanidade (EF05HI10 · 2 botões) |

---

## 8. 6º ano · Das origens à Idade Média (H6, 138 p., 14 capítulos)

O livro: o que é História, fontes e **linha do tempo com séculos** (cap.1 p.4–8); Pré-História e a origem da propriedade e do Estado (cap.2 p.9–16); Egito: espaço, formação, Antigo, Médio e Novo Império, economia, artes e ciências (cap.3 p.17–27); Mesopotâmia: assírios, caldeus, religião e ciências (cap.4 p.28–34); Palestina: patriarcado, juizado, monarquia, judaísmo (cap.5 p.35–40); Creta e Fenícia (cap.6 p.41–47); Pérsia (cap.7 p.48–52); China e Índia, castas, budismo (cap.8 p.53–59); **Grécia** (cap.9 p.60–85, o maior, com 53 exercícios: tempos homéricos, pólis, Esparta, Atenas, colonização, guerras, cultura); **Roma** (cap.10 p.86–107: monarquia, república, lutas sociais, conquistas, irmãos Graco, império); reinos bárbaros e francos (cap.11 p.108–116); Império Bizantino (cap.12 p.117–122); árabes e islamismo (cap.13 p.123–129); feudalismo (cap.14 p.130–138). Quase todo exercício é "( ) assinale", V ou F e "responda", com mapa e rosa dos ventos.

Habilidades: EF06HI01 a EF06HI19.

| Módulo | Unidades (id · conteúdo · livro · BNCC · padrão) |
| --- | --- |
| 1 · O tempo e a História | `his6h` O que é História; fontes escritas, orais, materiais (cap.1 p.4–6 · EF06HI01, EF06HI02 · C) · `sec6h` Século, década, milênio; a.C. e d.C. (cap.1 p.7–8 · T: "Em que século?" e "quantos anos entre 500 a.C. e 300 d.C." → atenção: some os dois e não há ano zero) · `per6h` Períodos: Pré-História, Antiga, Média, Moderna, Contemporânea (cap.2 p.14 · T ordem) · `cal6h` Formas de contar o tempo: calendários (EF06HI01 · C) |
| 2 · Pré-História | `ori6h` Origem da humanidade: hipóteses científicas (cap.2 p.9–11 · EF06HI03 · C) · `pne6h` Paleolítico × Neolítico (cap.2 p.12–13 · 2 botões) · `ame6h` Chegada à América: teorias (EF06HI04 · C) · `bra6h` Povos antigos do Brasil: sambaquis, Lagoa Santa, Serra da Capivara (EF06HI05, EF06HI08 · C) |
| 3 · Egito e África | `egi6h` Egito: o Nilo e o faraó (cap.3 p.17–21 · C) · `ecu6h` Economia, escrita, artes e ciências egípcias (cap.3 p.22–27 · C) · `cux6h` Cuxe e outros reinos africanos (EF06HI07, EF06HI13 · C) · `reg6h` Registros: hieróglifos, pinturas, objetos (EF06HI07 · C) |
| 4 · Oriente antigo | `mes6h` Mesopotâmia: sumérios, babilônios, assírios, caldeus (cap.4 p.28–34 · C + T) · `heb6h` Hebreus (cap.5 p.35–40 · C) · `fen6h` Creta e Fenícia: comércio e alfabeto (cap.6 p.41–47 · C) · `pch6h` Pérsia, China e Índia (cap.7–8 p.48–59 · C) |
| 5 · Grécia | `gre6h` Formação e tempos homéricos (cap.9 p.60–66 · C) · `pol6h` Pólis: Esparta e Atenas (cap.9 p.67–75 · EF06HI10 · 2 botões "é de Esparta ou de Atenas?") · `dem6h` Democracia ateniense: quem era cidadão (EF06HI12 · C) · `cul6h` Cultura grega: filosofia, teatro, Olimpíadas (cap.9 p.76–85 · EF06HI09 · C) |
| 6 · Roma | `rom6h` Origem de Roma: lenda e história; monarquia (cap.10 p.86–90 · C) · `rep6h` República: patrícios, plebeus, conquistas (cap.10 p.91–98 · EF06HI11 · C) · `imp6h` Império romano e cristianismo (cap.10 p.99–107 · C + T) · `cid6h` Cidadania em Roma: inclusão e exclusão (EF06HI12 · C) |
| 7 · Do antigo ao medieval | `bar6h` Reinos germânicos e o Império Carolíngio (cap.11 p.108–116 · EF06HI14 · C) · `biz6h` Império Bizantino e Justiniano (cap.12 p.117–122 · C) · `ara6h` Árabes, islamismo e cultura árabe (cap.13 p.123–129 · C + T) · `med6h` O Mediterrâneo: circulação de pessoas, produtos e culturas (EF06HI15 · C) |
| 8 · Feudalismo | `feu6h` Origens do feudalismo (cap.14 p.130–132 · C) · `soc6h` Sociedade feudal: nobreza, clero, servos (cap.14 p.133–135 · EF06HI16 · C) · `eco6h` Economia feudal: feudo, corveia, talha (cap.14 p.136–138 · C) · `igr6h` A Igreja e os mosteiros (EF06HI18 · C) |
| 9 · Trabalho e mulheres | `ess6h` Escravidão × servidão (EF06HI17 · 2 botões) · `trb6h` Trabalho no mundo antigo e medieval (EF06HI16 · C) · `mul6h` Mulheres na Grécia, em Roma e na Idade Média (EF06HI19 · C) · `rev6h` Revisão: linha do tempo da Antiguidade à Idade Média (T com a.C./d.C.) |

---

## 9. 7º ano · O mundo moderno e a América (H7, 114 p., 13 capítulos)

O livro: transformações do Ocidente medieval: Cruzadas com mapa de rotas, crise do feudalismo, inovações técnicas, renascimento do comércio (cap.1 p.4–13, com cruzadinha); monarquias nacionais, Guerra dos Cem Anos e das Duas Rosas (cap.2 p.14–19); **expansão marítimo-comercial** com mapas, tratados, navegações espanholas, inglesas e francesas (cap.3 p.20–30); Renascimento (cap.4 p.31–37); reformas religiosas (cap.5 p.38–48); absolutismo, revoluções inglesas e mercantilismo (cap.6 p.49–59); povos pré-colombianos (cap.7 p.60–62); conquista e colonização da América, mapas das colônias (cap.8 p.63–77); Iluminismo, Revolução Industrial, Revolução Norte-Americana, Revolução Francesa e Império Napoleônico (cap.9–13 p.78–114, que a BNCC põe no **8º ano**: veja a seção 10).

Habilidades: EF07HI01 a EF07HI17.

| Módulo | Unidades (id · conteúdo · livro · BNCC · padrão) |
| --- | --- |
| 1 · Fim da Idade Média | `mod7h` O que é "modernidade" (EF07HI01 · C) · `cru7h` Cruzadas (cap.1 p.4–8 · C + T) · `cri7h` Crise do feudalismo: fome, peste, revoltas (cap.1 p.9–11 · C) · `com7h` Renascimento comercial e urbano, burguesia (cap.1 p.12–13 · C) |
| 2 · Monarquias | `mon7h` Formação das monarquias nacionais (cap.2 p.14–16 · EF07HI07 · C) · `cem7h` Guerra dos Cem Anos e das Duas Rosas (cap.2 p.17–19 · C) · `abs7h` Absolutismo e seus teóricos (cap.6 p.49–53 · C) · `rin7h` Revoluções inglesas (cap.6 p.54–57 · T) |
| 3 · Navegações | `nav7h` Por que Portugal saiu primeiro (cap.3 p.20–24 · EF07HI06 · C) · `rot7h` Rotas e navegadores (cap.3 p.25–28 · relacione) · `tdv7h` Tratados de divisão das terras (cap.3 p.26 · C) · `efe7h` Efeitos dos descobrimentos: Novo Mundo × Velho Mundo (cap.3 p.29–30 · EF07HI02 · C) |
| 4 · Renascimento e Reformas | `ren7h` Humanismo e Renascimento (cap.4 p.31–37 · EF07HI04 · C) · `lut7h` Reforma luterana (cap.5 p.38–42 · EF07HI05 · C) · `cal7h` Calvinismo e anglicanismo (cap.5 p.43–45 · relacione) · `ctr7h` Reforma católica (cap.5 p.46–48 · C) |
| 5 · Comércio e capitalismo | `mer7h` Mercantilismo: metalismo, balança favorável (cap.6 p.58–59 · C) · `clm7h` Lógica colonial e domínio dos mares (EF07HI13 · C) · `din7h` Comércio nas sociedades americanas e africanas (EF07HI14 · C) · `cap7h` Origens do capitalismo (EF07HI17 · C) |
| 6 · América indígena e conquista | `pre7h` Maias, astecas e incas (cap.7 p.60–62 · EF07HI03, EF07HI08 · relacione) · `cqt7h` Conquista espanhola e impactos para os povos ameríndios (cap.8 p.63–68 · EF07HI09 · C) · `vic7h` Vice-reinos e administração (cap.8 p.69–72 · EF07HI10 · C) · `trc7h` Treze Colônias e outras colonizações (cap.8 p.73–77 · 2 botões "povoamento ou exploração") |
| 7 · América portuguesa | `ter7h` Formação do território: tratados e bandeiras (EF07HI11 · M) · `pop7h` População em diferentes épocas (EF07HI12 · N com tabela) · `acu7h` Economia açucareira e engenho (EF07HI14 · C) · `jes7h` Jesuítas, aldeamentos e resistência indígena (EF07HI09 · C) |
| 8 · África e escravidão moderna | `afr7h` Reinos africanos: Congo, Mali, Songai (EF07HI03 · C) · `trf7h` Tráfico atlântico de pessoas escravizadas (EF07HI15, EF07HI16 · C) · `rsi7h` Resistências: fugas, quilombos, Palmares (EF07HI16 · C + T) · `esm7h` Escravidão moderna × antiga (EF07HI15 · 2 botões) |
| 9 · Linha do tempo moderna | `crm7h` Do século XI ao XVIII em ordem (T: Cruzadas, peste, imprensa, Colombo, Lutero, Tordesilhas...) · `sec7h` Século em romanos (T N3) · `qnt7h` Quantos anos entre os fatos (T N2) · `rvm7h` Revisão de conceitos do ano (C com banco misto) |

---

## 10. 8º ano · O longo século XIX (H7 cap.9–13 e H8, 104 p. escaneadas)

O H8 traz: reconhecimento da independência, Assembleia Constituinte e **Constituição outorgada** (p.6–9), Confederação do Equador e Guerra da Cisplatina (p.10), sucessão em Portugal e abdicação (p.11–15); grupos políticos e **regências** trinas e una (p.16–19); **rebeliões regenciais**: Cabanagem, Malês, Farroupilha, Balaiada, Sabinada (p.20–27); Revolta Liberal e Praieira (p.28–29); parlamentarismo (p.30); **Guerra do Paraguai** (p.31–39); economia cafeeira e indústria (p.40–44); extinção do tráfico e emancipação gradual (p.45–46); imigrantes (p.47–51); últimos anos da monarquia e a República (p.52–58); independências na América (p.59–60); EUA no século XIX, Doutrina Monroe, expansão e Secessão (p.61–67); unificações italiana e alemã (p.68–73); **imperialismo**: partilha da África, Boxers, efeitos (p.74–78); e, já do 9º ano pela BNCC: Primeira Guerra (p.79–86), Revolução Russa (p.87–93), crise de 1929 (p.94–97), fascismo (p.97–104).

Habilidades: EF08HI01 a EF08HI27.

| Módulo | Unidades (id · conteúdo · livro · BNCC · padrão) |
| --- | --- |
| 1 · Luzes e revoluções | `ilu8h` Iluminismo e liberalismo: Locke, Montesquieu, Rousseau, Smith (H7 cap.9 p.78–84 · EF08HI01 · relacione) · `rid8h` Revolução Industrial e sociedade industrial (H7 cap.10 p.85–92 · EF08HI02, EF08HI03 · C) · `rfr8h` Revolução Francesa (H7 cap.12 p.98–105 · EF08HI04 · C + T) · `nap8h` Napoleão e Congresso de Viena (H7 cap.13 p.106–114 · C) |
| 2 · Independências na América | `eua8h` Independência dos EUA; Estado, nação, território (H7 cap.11 p.93–97 · EF08HI06 · C) · `ame8h` Independências da América espanhola e seus líderes (H8 p.59–60 · EF08HI07, EF08HI08, EF08HI13 · relacione) · `hai8h` Revolução do Haiti (EF08HI10 · C) · `mov8h` Inconfidência e Conjuração Baiana: projetos e participantes (EF08HI05, EF08HI11 · 2 botões) |
| 3 · Independência do Brasil | `cor8h` A corte no Rio, 1808: o que mudou (EF08HI12 · C) · `idp8h` O processo de independência (EF08HI12 · T) · `rec8h` Reconhecimento da independência (H8 p.6 · C) · `ctt8h` Constituinte e Constituição de 1824, Poder Moderador (H8 p.7–9 · C) |
| 4 · Primeiro Reinado e Regências | `prr8h` Confederação do Equador, Cisplatina, abdicação (H8 p.10–15 · EF08HI15 · C + T) · `rgc8h` Regências trinas e una (H8 p.16–19 · C) · `reb8h` Rebeliões regenciais: onde e quem (H8 p.20–27 · EF08HI16 · relacione + M) · `idn8h` Povos indígenas e população negra no Império (EF08HI14, EF08HI21 · C) |
| 5 · Segundo Reinado | `seg8h` Política: liberais, conservadores, parlamentarismo (H8 p.28–30 · C) · `par8h` Guerra do Paraguai (H8 p.31–39 · EF08HI17, EF08HI18 · C + T) · `caf8h` Café, ferrovias e primeiras indústrias (H8 p.40–44 · C) · `imi8h` Imigrantes e trabalho livre (H8 p.47–51 · C) |
| 6 · Abolição e República | `abo8h` Fim do tráfico e leis abolicionistas (H8 p.45–46 · EF08HI19, EF08HI20 · T) · `fim8h` Crise da monarquia: questões religiosa, militar e abolicionista (H8 p.52–53 · relacione) · `pro8h` Proclamação da República (H8 p.54–58 · C) · `cul8h` Cultura letrada e popular no imaginário nacional (EF08HI22 · C) |
| 7 · EUA e Europa | `mon8h` Doutrina Monroe e marcha para o oeste (H8 p.61–62 · EF08HI25 · C) · `sec8h` Guerra de Secessão (H8 p.63–67 · C) · `uni8h` Unificações italiana e alemã (H8 p.68–73 · EF08HI23 · 2 botões "Itália ou Alemanha") · `pan8h` Pan-americanismo (EF08HI09 · C) |
| 8 · Imperialismo | `imp8h` Imperialismo: produtos e mercados (EF08HI24 · C) · `afr8h` Partilha da África (H8 p.74–75 · EF08HI26 · C + mapa da África, `D.mundo`) · `asi8h` China (Boxers) e Índia (H8 p.76–77 · C) · `rac8h` Discursos civilizatórios, darwinismo social e racismo (EF08HI27 · C) |
| 9 · Revisão do século XIX | `cro8h` Linha do tempo 1789–1889 (T com o banco do modelo, trocado) · `qnt8h` Quantos anos durou cada período (T N2) · `scx8h` Século em romanos (T N3) · `rvs8h` Revisão de conceitos (C misto) |

IDs finais do 8º ano (36, sem repetir): `ilu8h rid8h rfr8h nap8h eua8h ame8h hai8h mov8h cor8h idp8h rec8h ctt8h prr8h rgc8h reb8h idn8h seg8h par8h caf8h imi8h abo8h fim8h pro8h cul8h mon8h sec8h uni8h pan8h imp8h afr8h asi8h rac8h cro8h qnt8h scx8h rvs8h`.

---

## 11. 9º ano · O século XX e o mundo de hoje (H9, 134 p.; e H8 p.79–104)

O H9 traz: República da Espada, Encilhamento, Constituição de 1891 (p.2–5), café, borracha, indústria e investimentos estrangeiros (p.5–8), República oligárquica (p.9–15), revoltas: Chibata, Vacina, Canudos, Contestado (p.16–21), tenentismo e Coluna Prestes com mapa (p.22–24), crise do café (p.25–29), **Era Vargas** (p.30–35), redemocratização (p.36–40), Segunda Guerra (p.41–46), Guerra Fria e bloqueio de Berlim (p.47–50), República de 1946 a 1964: Dutra, Getúlio, JK, Jânio, Jango (p.51–57), golpe de 1964 e governos militares (p.58–68), descolonização da Ásia e da África e apartheid (p.72–76), China socialista, Coreia, Vietnã (p.78–83), revoluções mexicana, cubana, Chile, Nicarágua (p.87–91), Israel e Palestina, Irã, Líbano, Golfo (p.93–95), crise do socialismo e fim da URSS (p.96–101), **Nova República**: Sarney, Constituição de 1988, planos econômicos, Collor, Itamar, FHC, Lula, Dilma (p.102–114) e o século XXI: União Europeia, África, Ásia, Oriente Médio, Afeganistão, Iraque, América Latina (p.119–128).

Habilidades: EF09HI01 a EF09HI36.

| Módulo | Unidades (id · conteúdo · livro · BNCC · padrão) |
| --- | --- |
| 1 · Primeira República | `esp9h` República da Espada, Encilhamento e Constituição de 1891 (H9 p.2–5 · EF09HI01 · C) · `oli9h` Oligarquias: café com leite, coronelismo, voto de cabresto (H9 p.9–15 · EF09HI02 · C) · `eco9h` Café, borracha e indústria (H9 p.5–8 · C) · `neg9h` A população negra no pós-abolição e a imprensa negra (EF09HI03, EF09HI04 · C) |
| 2 · Revoltas e tenentismo | `rur9h` Canudos e Contestado (H9 p.19–21 · relacione) · `urb9h` Revolta da Vacina e da Chibata (H9 p.16–18 · C) · `ten9h` Tenentismo e Coluna Prestes (H9 p.22–24 · C + T) · `ant9h` Anarquismo, greves e direitos (EF09HI05 · C) |
| 3 · Guerras e crises | `pgm9h` Primeira Guerra Mundial (H8 p.79–86 · EF09HI10 · C) · `rru9h` Revolução Russa (H8 p.87–93 · EF09HI11 · C + T) · `cri9h` Crise de 1929 e New Deal (H8 p.94–97 · EF09HI12 · C) · `tot9h` Fascismo e nazismo (H8 p.97–104 · EF09HI13 · C, sem imagem de violência) |
| 4 · Era Vargas | `rev9h` Revolução de 1930 (H9 p.25–30 · C) · `cst9h` Revolução Constitucionalista e Constituição de 1934 (H9 p.31–33 · C) · `est9h` Estado Novo e trabalhismo (H9 p.34–35 · EF09HI06, EF09HI07 · C) · `fem9h` Voto feminino e protagonismo das mulheres (EF09HI08, EF09HI09 · T) |
| 5 · Segunda Guerra e Guerra Fria | `sgm9h` Segunda Guerra Mundial e o Holocausto (H9 p.41–46 · EF09HI13 · C) · `onu9h` ONU e Declaração dos Direitos Humanos (EF09HI15, EF09HI16 · C) · `gfr9h` Guerra Fria: blocos e Berlim (H9 p.47–50 · EF09HI28 · 2 botões "bloco EUA ou URSS") · `asi9h` China, Coreia, Vietnã e Cuba (H9 p.78–88 · relacione) |
| 6 · República de 1946 a 1964 | `dut9h` Dutra e Getúlio (H9 p.51–53 · C) · `jkb9h` JK e o desenvolvimentismo, Brasília (H9 p.54–55 · EF09HI17 · C) · `jan9h` Jânio e Jango (H9 p.56–57 · C) · `gol9h` O golpe de 1964 (H9 p.58 · EF09HI19 · C + T) |
| 7 · Ditadura e redemocratização | `dit9h` Governos militares, AI-5, censura (H9 p.62–66 · EF09HI19, EF09HI20 · C + T) · `adl9h` Ditaduras na América Latina (H9 p.89 · EF09HI29, EF09HI30 · C) · `red9h` Abertura, Diretas Já e Constituição de 1988 (H9 p.66–68, p.102–103 · EF09HI22, EF09HI23 · T) · `rsq9h` Resistência indígena, negra e quilombola (EF09HI20, EF09HI21 · C) |
| 8 · Descolonização e Oriente Médio | `des9h` Descolonização da Ásia e da África (H9 p.72–75 · EF09HI14, EF09HI31 · C + T) · `apa9h` Apartheid e Mandela (H9 p.76 · C) · `ori9h` Israel e Palestina, Irã, Golfo (H9 p.93–95 · C) · `urs9h` Fim da URSS e do bloco socialista (H9 p.96–101 · EF09HI32 · T) |
| 9 · Brasil e mundo hoje | `nov9h` Nova República: presidentes e planos (H9 p.102–114 · EF09HI24, EF09HI25 · T, só fatos) · `glo9h` Globalização e blocos econômicos (H9 p.99–101, p.119–128 · EF09HI32, EF09HI33, EF09HI34 · C) · `ter9h` Terrorismo e guerras do século XXI (H9 p.124–125 · EF09HI35 · C) · `div9h` Diversidade, direitos e violência contra populações marginalizadas (EF09HI26, EF09HI27, EF09HI36 · C) |

---

## 12. Ordem de trabalho sugerida

1. Crie `conteudo/hg-comum.js` com `conceitos()` e `linhaTempo()` (de `his-modelo.js`) e `mapaBR()` (de `geo-modelo.js`) em `api`, para História e Geografia. Carregue antes de `hisN.js` e `geoN.js`.
2. Mova `D.pessoa` e `D.linhaTempo` para `conteudo/desenhos.js` e crie os desenhos da seção 2.4. **Desenho novo precisa do "pode" do Matheus.**
3. Um ano por vez: 1º e 2º (desenhos, sem leitura), depois 3º–5º, depois 6º–9º.
4. Para cada ano: fuzz, áudio e jogador no PC e no celular (`DISC=his ANO=N`); revise os prints; merge na `main`. A série acende sozinha.
5. Avise o Matheus com o link: https://profmatheusbaez.github.io/trilha-matematica-anos-iniciais/

Checklist extra de História (além do checklist do guia do código):
- [ ] IDs únicos no ano: `grep -o "id:'[a-z0-9]*h'" conteudo/hisN.js | sort | uniq -d` não mostra nada.
- [ ] Todo ano e nome conferido em duas fontes.
- [ ] Toda questão tem **uma só** resposta certa (cuidado com fatos de anos próximos e com nomes de mais de uma revolta no mesmo lugar).
- [ ] Linguagem respeitosa nos temas sensíveis e nenhum rosto de pessoa real.
- [ ] Nenhum texto, documento de época, imagem ou cruzadinha copiada do livro.


---

## 13. Prompt: identidade visual e ilustrações (História)

**Antes:** leia [`docs/IDENTIDADE-VISUAL.md`](IDENTIDADE-VISUAL.md). A base comum (etapas A a C: estilo, sistema visual e personagens) tem que estar **aprovada pelo Matheus** antes deste prompt. Os desenhos atuais são genéricos e só dizem **o que** desenhar, não **como**.

### 13.1 Prompt para colar no ChatGPT

> Você é diretor de arte e ilustrador sênior de jogos educativos para celular. Vai criar a parte de **História** da identidade visual do app "trilha" do professor Matheus (alunos do 1º ao 9º ano, escola pública brasileira, celular e laboratório). O nível de qualidade esperado é o do **Duolingo**: personagens com muita personalidade, formas geométricas arredondadas, cores vivas chapadas com um tom de sombra e um brilho, sem contorno preto, movimento e celebração. **Não copie nada do Duolingo** (nem coruja, nem personagens, nem cores da marca), nem do livro didático.
>
> Use o que já foi aprovado: a prancha de estilo, a paleta, o Tuca e a turma de crianças (anexe as imagens aprovadas a cada pedido). A cor da disciplina é **#8d5524 (marrom)**, ajustada para a paleta nova com 3 tons.
>
> Entregue, nesta ordem, e pare para aprovação do Matheus a cada etapa:
> 1. **Prancha da disciplina:** o Tuca com **chapéu de explorador e lupa (a lupa do historiador que examina fontes)** em 4 poses (acenando, apontando, comemorando, pensando); o motivo gráfico (ampulheta, pergaminho, linha do tempo desenhada como trilha com marcos, baú de memórias); a ilustração "hero" da disciplina para o cartão da página inicial; e uma tela de questão de exemplo no celular (390×844).
> 2. **Cabeçalhos de módulo:** uma ilustração horizontal (proporção 3:1) para cada módulo de cada ano. os nomes dos módulos estão nas tabelas das seções 3 a 11 deste plano. Cada uma mostra o tema do módulo com o Tuca ou uma criança da turma, sem texto.
> 3. **Figuras das questões**, listadas abaixo, em vetor (SVG), cada uma reconhecível em 1 segundo no celular.
> 4. **Celebração de fim de módulo** da disciplina (Tuca e turma comemorando com o motivo gráfico).
>
> Regras: sem texto dentro das imagens; diversidade sem estereótipo; partes que o aluno toca ficam como áreas separadas para virar botões HTML (no máximo 8 por figura); tudo tem que caber e ficar nítido num celular de 390 px de largura; entregue o SVG final limpo e otimizado (até ~15 KB por figura, ~40 KB por personagem ou cena).

### 13.2 Figuras que este plano pede
- **Prontos no modelo, a redesenhar:** `D.pessoa(fase)` (bebê, criança, adulto, idoso, as mesmas pessoas envelhecendo) e `D.linhaTempo(evs, marca)` (linha como trilha, marcos tocáveis em HTML).
- **A criar** (seção 2.4): `D.familia(quem)` (avó, avô, mãe, pai, irmã, irmão, bebê, de **famílias diversas**), `D.antigo(obj)` (pares antigo × novo: telefone de disco × celular, lampião × lâmpada, carroça × carro, ferro a brasa × ferro elétrico, máquina de escrever × computador, lousa × tablet), `D.rotina(momento)` (acordar, escovar os dentes, escola, almoço, brincar, dormir, com o céu de manhã, de tarde e de noite), `D.festa(nome)`, `D.bandeira('BR')` (proporções oficiais e 27 estrelas), `D.simbolo(tema)` (coroa, caravela, engenho, cafezal, fábrica, urna, Constituição, corrente quebrada), `D.caravela()`.
- **Cabeçalhos de módulo** do 6º–9º: cenas de época (Egito, Grécia, Roma, Idade Média, navegações, Brasil colônia, Independência, República, século XX) **sem rostos de pessoas reais**: use objetos, arquitetura e paisagem.

### 13.3 Cuidados próprios de História
**Respeito acima de tudo.** Povos indígenas, africanos e afro-brasileiros com dignidade, como protagonistas da própria história, nunca como enfeite ou caricatura (nada de "cocar genérico", nada de pessoa escravizada como figura de piada). Escravidão e violência aparecem por **símbolos** (corrente quebrada, documento, mapa), nunca por cena de sofrimento. Nada de retrato inventado de personagem histórico real. Roupas e objetos de cada época pesquisados (não misture séculos).

### 13.4 Prompts de imagem (em inglês, para o gerador de imagens)
Comece cada um com o **bloco de estilo-mestre** de `IDENTIDADE-VISUAL.md` (seção 6) e anexe a prancha aprovada.
- **Hero da disciplina:** `Tuca the mascot wearing an explorer hat and holding a magnifying glass, walking on a winding timeline path with milestones: an hourglass, an old scroll, a caravel ship, an old steam train, a modern smartphone; two diverse Brazilian kids following. Wide format, plain light background, no text.`
- **Amostras para a prancha:**
1. `the same Brazilian family member shown in four life stages: baby, child, adult, elderly, consistent face and colors`
2. `pairs of old vs new objects: rotary phone and smartphone, oil lamp and light bulb, horse cart and car`
3. `a 15th-century caravel ship with compass and astrolabe, friendly and accurate`
4. `a symbolic illustration of freedom: a broken chain turning into flying birds, hopeful, no people suffering`

Cada imagem aprovada é redesenhada em SVG limpo (veja `IDENTIDADE-VISUAL.md`, seção 6), entra em `assets/ilustracoes/his/` e é ligada à mesma função `D.*` de hoje, sem mudar os parâmetros. Depois, rode `DISC=his ANO=n node testes/jogador.mjs` e mostre os prints do celular ao Matheus.

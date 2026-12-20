# Plano de atividades · Língua Portuguesa, 1º ao 9º ano

Este plano é para a IA que vai construir as trilhas de Português (ChatGPT, Codex ou outra). Ele segue **o mesmo padrão** das trilhas de Matemática. Antes de começar, leia nesta ordem:
1. [`AGENTS.md`](../AGENTS.md): o projeto, o método e o fluxo de trabalho.
2. [`docs/plano/00-MOTOR-E-CODIGO.md`](plano/00-MOTOR-E-CODIGO.md): o motor `U()`, os tipos de questão, os desenhos e os testes. **Vale igual para Português.**
3. Este arquivo.

Fontes analisadas, página por página:
- **Caderno do Futuro, Língua Portuguesa, 1º ao 9º ano (IBEP, 2013), livros do professor, "CFP1" a "CFP9".** São 1.232 páginas e cerca de 1.100 exercícios.
  - 1º ao 5º ano: o livro é dividido em **blocos**.
  - 6º ao 9º ano: o livro é dividido em **capítulos**.
- Planejamentos BNCC de Língua Portuguesa do prof. Leonardo Portal (1º ao 9º ano).
  - Atenção: no arquivo "4º ano" estão as habilidades do 5º ano. Os códigos abaixo seguem a BNCC oficial.
  - Confira cada código no planejamento antes de publicar.

Os livros e os planejamentos **não** estão no repositório, porque têm direitos autorais. Peça ao Matheus se precisar deles. Use do livro o **tipo** de exercício e o **conteúdo**. Nunca copie enunciados, textos, poemas, tirinhas, ilustrações nem listas de palavras inteiras. Crie listas próprias de palavras.

---

## 1. Regras que valem para todas as unidades (iguais às da Matemática)

1. **Módulos e fases.**
   - Cada ano tem **9 módulos × 4 unidades × 5 fases = 180 fases**.
   - As fases são **Conheça → Faça igual → Varie → Sem ajuda → Desafio**. O motor monta as 5 sozinho a partir de `U({ intro, gen(l) })`.
   - O Desafio tem a corrida de kart. Há 5 vidas por fase e o Conheça não tira vida.
2. **90% jogam sem som.** O `p` (texto da tela) tem toda a informação do `s` (fala).
   - Exceção que é a regra do 1º ano: quando a questão é **ouvir e reconhecer**, a palavra aparece como **desenho**.
     - Exemplo: o desenho do gato, com p "Com que sílaba começa o nome do desenho?".
     - Nunca dependa só da voz.
3. **Cabe no celular** (390×844 e iPhone), sem rolar. Rode o jogador e confira `cortes: 0`.
4. **Uma ação por tela.** O texto de leitura tem no máximo 3 linhas no 1º–5º ano e 5 linhas no 6º–9º ano.
5. **Situação conhecida primeiro, nome técnico no fim.**
   - Exemplo: "a palavra que dá nome às coisas" → substantivo.
   - Na primeira vez, o termo técnico vem com o sentido simples entre parênteses: "dígrafo (duas letras, um som só)".
6. **Palavras e frases próprias.**
   - Monte bancos de palavras no arquivo, separados por tema.
   - Nada de palavrão, marcas, nomes de pessoas reais ou temas sensíveis.
   - Use os nomes do app: Bia, Léo, Ana, Davi, Lia, Caio, Nina, Théo, Rafa, Malu e o mascote Tuca.

## 2. Código: como encaixar o Português no app que já existe

### 2.0 Referência do código (onde está cada coisa)

**Modelo pronto e testado:** [`docs/modelos/por-modelo.js`](modelos/por-modelo.js).
- Ele foi testado no app: fuzz com 35 mil questões sem problemas e jogador no PC e no celular com `errors: none` e `cortes: 0`.
- Copie esse arquivo para começar cada `conteudo/porN.js`. Ele tem os três padrões que cobrem quase todo o plano:

| Padrão | Função no modelo | Usado em |
| --- | --- | --- |
| Família silábica (N1 desenho → N2 sílaba inicial → N3 sílaba que falta → N4 ler e tocar no desenho) | `familia(c, cor)` | 1º ano, módulos 2–5, e o mesmo esqueleto nos módulos 6–9 do 1º ano (troque a família pelo som) |
| Ortografia "letra A ou letra B" (N1–N2 completar a lacuna → N3–N4 "qual está escrita certo") | unidade `ss` (`SS = [[início, letra, fim], ...]`) | Todas as unidades de ortografia do 2º ao 5º ano: troque só o banco de palavras e as dicas |
| Toque na palavra da frase (cada palavra vira um botão, `ans` = índice) | unidade `cls` (`FRASES = [{f:[...], sub, ver}]`) | Classes de palavras (3º–6º) e sintaxe (7º–9º): troque os campos (`suj`, `obj`, `adj`...) |

Código do motor que você vai usar (mesmas linhas citadas em [`plano/00-MOTOR-E-CODIGO.md`](plano/00-MOTOR-E-CODIGO.md)):

| O quê | Onde |
| --- | --- |
| `U(sp)`: cria a unidade de 5 fases | `index.html` ~1627 |
| `MOD(ano, nome, unidades, disc)`: registra o módulo; `disc = 'por'` | `index.html` ~1636 |
| `GEN.G`: valida `ans` (no `opc`, a certa tem que estar em `opts`) | `index.html` ~1637 |
| `RENDER.G`: desenha `opc` (classes `txt`, `fila`, `cenas`, `mini`, `grandes`) | `index.html` ~1650 e CSS `.gopts.*` ~320 |
| Página inicial: disciplinas (`DISC`), ilustrações (`DISC_ART`), `portal()`, `temTrilha()` | `index.html` ~680–728 |
| Trilha de uma disciplina e ano: `home()`; filtro `anoMods()` por `P.disc` e `P.ano` | `index.html` ~729 e ~650 |
| O que o arquivo recebe (`api`): `U, MOD, MODULES, rnd, pick, shuffle, D, ...` | `index.html` ~1716 |
| Desenhos: `D.objeto`, `D.plana`, `D.tabela`, `D.saco`... | `conteudo/desenhos.js` |
| Unidade de opção com texto e 3 alternativas (modelo da Matemática) | `fra5` N4 em `conteudo/ano5.js:46` |
| Opção com desenhos nos botões (`cls:'cenas'`) | `ang5` N4 em `conteudo/extra5.js:88` |
| Objetos tocáveis dentro do desenho (`data-v`) | `conteudo/extra1.js:94` |
| Jogador só de Português | `DISC=por ANO=1 node testes/jogador.mjs` (variável `DISC` em `testes/jogador.mjs`) |

### 2.1 Disciplina no `MOD` (já feito)

A página inicial nova mostra todas as disciplinas. O `MOD` ganhou um 4º parâmetro, a disciplina:

```js
MOD(ano, 'Módulo 1 · Letras e vogais', [alf1p, vog1p, son1p, can1p], 'por');
```

- `'mat'` = Matemática. É o padrão: os arquivos antigos não mudam.
- `'por'` = Português. Os outros IDs já reservados são `cie`, `his`, `geo`, `art`, `edf` e `ing`.
- A série vira um botão colorido na página inicial **sozinha** assim que existir um `MOD` daquela disciplina e ano. Não mexa na página inicial.
- A lista das disciplinas, as cores e as ilustrações estão em `index.html`, na constante `DISC` e em `DISC_ART`.

### 2.2 Arquivos e IDs

- Crie `conteudo/por1.js` … `conteudo/por9.js`, um por ano, com o mesmo esqueleto de `ano5.js`, mas trocando `MOD(...)` por `MOD(..., 'por')`.
- Os IDs das unidades terminam em `p` + ano, para não bater com a Matemática: `vog1p`, `sil2p`, `dig3p`, `sub6p`.
- Os arquivos vão em `<script src>` no `index.html` (depois de `extra5.js`), em `FILES` no `sw.js` (suba o `CACHE`) e numa linha nova do `README.md`.
- Testes (seção 7 do guia do código):
  - `N=200 node testes/fuzz.mjs`
  - `node testes/audio.mjs`
  - o jogador.
    - Use `DISC=por ANO=1 node testes/jogador.mjs`. A variável `DISC` já existe no jogador.

### 2.3 Tipos de questão no Português

O motor só tem `conta` (teclado numérico) e `opc` (tocar). Isso cobre quase tudo:

| No livro | No app |
| --- | --- |
| "Complete a palavra com s ou ss / c ou ç / m ou n / g ou j / x ou ch / r ou rr / l ou u / e ou i / o ou u" | `opc` `txt`. A palavra aparece com lacuna (`ca__a`, a lacuna como `<u>&nbsp;?&nbsp;</u>`) e 2 a 3 botões de letras |
| "Escreva a letra/sílaba inicial do nome da figura" | `opc` com desenho no `pic` e 3 sílabas como botões |
| "Ligue a palavra ao desenho" | `opc` `cenas`: a palavra no `p` e 3 desenhos como botões |
| "Separe as sílabas" | `opc` `txt` com 3 separações (`ca-sa`, `c-asa`, `cas-a`). "Quantas sílabas?" é `conta` (resposta numérica) |
| "Circule a sílaba tônica" | `opc`: as sílabas da palavra como botões (`cls:'fila'`) |
| "Classifique" (oxítona/paroxítona/proparoxítona; ditongo/hiato/tritongo; próprio/comum; reto/oblíquo...) | `opc` `txt` com as classes |
| "Sublinhe/circule o substantivo (verbo, adjetivo, sujeito...) da frase" | `opc`: cada palavra da frase vira um botão (`cls:'fila'` ou `txt`) e o aluno toca na certa. Use `data-v` com o índice da palavra |
| "Passe para o plural/feminino/aumentativo/diminutivo" | `opc` `txt` com 3 formas (a certa e dois erros comuns) |
| "Dê o sinônimo/antônimo" | `opc` `txt` |
| "Pontue a frase" | `opc`: a frase sem o sinal e os botões `.` `?` `!` `,` |
| "Ordem alfabética" | `opc`: "Qual vem primeiro?" ou "Qual está em ordem?" |
| "Complete com o verbo no tempo pedido" / "Conjugue" | `opc` `txt` com 3 formas do verbo |
| "Assinale V ou F" | `opc` V/F |
| "Associe/numere as colunas" | `opc`, um item por questão |
| "Cruzadinha", "caça-palavras", "desembaralhe as sílabas" | `opc`: "Qual palavra se forma com ma-ca-co embaralhado?" |
| "Leia o texto e responda" | `pic` com um texto **próprio** curto em `<div class="leitura">` e uma pergunta `opc` |
| "Escreva frases", "Crie um texto", "Pesquise e recorte" | **Não dá para corrigir sozinho.** Troque por "Qual frase está certa/completa?" (`opc`) ou deixe para o professor fora do app |
| "Copie" | Não vira questão. No 1º ano, vira o passo "veja e repita" do Conheça |

**Mecânica nova proposta (só construa depois do "pode" do Matheus): `t:'monta'`.**
- O aluno toca sílabas ou letras embaralhadas, na ordem, para montar a palavra do desenho. É o "Junte as sílabas e forme palavras", que é o exercício mais comum do CFP1 e do CFP2.
- Funcionaria assim:
  - os botões das peças ficam embaixo e as casas vazias em cima;
  - cada toque coloca a peça na próxima casa vazia;
  - tocar numa casa cheia devolve a peça;
  - a correção é automática quando todas as casas estão cheias (igual ao `conta`).
- Isso usa só toques, sem arrastar, como manda a skill.
- Enquanto não houver o "pode", use `opc` com 3 escritas.

### 2.4 Desenhos novos

Crie `conteudo/figuras.js` com `D.fig(nome, tam)`: um banco de **desenhos SVG próprios** de objetos e animais. É indispensável no 1º e no 2º ano, porque a criança não lê.
- Mínimo de 80 figuras, uma por palavra dos bancos: bola, boneca, cavalo, casa, dado, dedo, faca, foca, gato, galo, janela, jacaré, lata, leão, mala, macaco, navio, nuvem, pato, pipa, rato, rede, sapo, sino, tatu, telefone, vaca, uva, xícara, zebra, queijo, quiabo, guitarra, girafa, chave, ninho, palhaço, cachorro, carro, pássaro, bruxa, flor, planta, prato, livro, trem, dragão, pão, mãe, avião, coração, sol, anel, etc.
- O estilo é o mesmo de `desenhos.js`: contorno `#163040` de 4 px, cores chapadas e `viewBox` quadrado.
- Também em `desenhos.js`:
  - `D.palavra(silabas, destaque)`: a palavra em cartões de sílaba, com uma destacada ou vazia (`?`).
  - `D.letras(palavra, destaque)`: o mesmo, com letras.
  - `D.leitura(texto)`: a caixa de leitura com fonte grande.
  - `D.balao(fala, quem)`: o balão de fala com o mascote ou uma criança, para diálogos e pontuação.

### 2.5 Voz

- Não mande a voz ler sílaba solta ("ba"). A voz sintetizada pronuncia mal.
- Diga a palavra inteira e destaque a sílaba no desenho: s "Bola. Qual é a primeira sílaba?".
- Para letras, diga "a letra B" e não "bê".

---

## 3. 1º ano · alfabetização (CFP1, 96 p., 21 blocos)

O livro é quase todo de famílias silábicas: ler e copiar, completar a sílaba, ligar palavra e desenho, juntar sílabas, pintar a sílaba da família, caça-palavras e frases com desenhos no lugar de palavras. O app **não** ensina a traçar letras. Ele trabalha o reconhecimento e a consciência fonológica.

Habilidades: EF01LP02, EF01LP04, EF01LP05, EF01LP06, EF01LP07, EF01LP08, EF01LP09, EF01LP10, EF01LP11, EF01LP12, EF01LP13, EF12LP01 e EF15LP03.

Padrão de **toda unidade de família silábica**. Escreva **uma função geradora**, `familia(consoante, palavras)`, e use em todas:
- **Conheça**:
  1. A consoante e um desenho ("B de bola").
  2. A família ba-be-bi-bo-bu em cartões (`D.palavra`).
  3. Duas palavras do banco com a sílaba destacada.
- **N1**: `opc` `cenas`. p "Qual desenho começa com BA?" 3 figuras; ajuda: a sílaba destacada no nome.
- **N2**: `opc` `txt`. Desenho no `pic`; p "Com que sílaba começa o nome do desenho?" 3 sílabas da mesma família.
- **N3**: `opc` `txt`. Palavra com lacuna `__la` (do desenho) e 3 sílabas de famílias diferentes.
- **N4**: `opc` `cenas`. p "Toque no desenho da palavra BONECA" (a palavra escrita, 3 figuras com sílabas parecidas: boneca/peteca/caneca). É ler a palavra.

| Módulo | Unidades (id · conteúdo · livro) |
| --- | --- |
| 1 · Letras e vogais | `alf1p` Alfabeto: letra inicial do desenho, maiúscula e minúscula (B1 p.4–5) · `vog1p` Vogais A E I O U: qual vogal começa (B2 p.6–8) · `vjn1p` Junções de vogais: ai, ei, oi, au, eu (B2 p.7–8) · `ord1p` Ordem do alfabeto: qual letra vem depois (B1 p.4) |
| 2 · Sílabas e as primeiras famílias | `sil1p` Palavra tem pedaços (sílabas): quantas sílabas (`conta`, palmas no Conheça) (B3 p.9) · `fb1p` família B (B3 p.9–12) · `fc1p` família C: ca, co, cu (B3 p.12–14) · `fd1p` família D (B3 p.15) |
| 3 · Famílias F, G, J, L | `ff1p` F (B4 p.16–17) · `fg1p` G: ga, go, gu (B4 p.18–20) · `fj1p` J (B4 p.20–22) · `fl1p` L (B5 p.23–24) |
| 4 · Famílias M, N, P, R | `fm1p` M (B5 p.25–27) · `fn1p` N (B5 p.28–30) · `fp1p` P (B6 p.31–32) · `fr1p` R inicial (B6 p.33–34) |
| 5 · Famílias S, T, V, X, Z | `fs1p` S (B6 p.35–36) · `ft1p` T e V (B7 p.37–41) · `fx1p` X: xa, xe... (B7) · `fz1p` Z (B7) |
| 6 · Letras especiais | `kwy1p` K, W, Y em nomes (B9 p.47–49) · `fh1p` H mudo: ha, he... (B10 p.50–51) · `cc1p` ce, ci, ça, ço, çu (B11 p.52–56) · `qu1p` qua, que, qui (B12 p.57–60) |
| 7 · Dois sons, duas letras | `gg1p` ge, gi × gue, gui (B13 p.61–64) · `rr1p` r × rr e ar, er, ir... (B14 p.65–69) · `ss1p` s × ss (B16 p.70–72) · `dg1p` ch, nh, lh (B17 p.73–80) |
| 8 · Sons nasais e do X | `nas1p` an, en, in... × am, em, im... (B19 p.83–87) · `til1p` ã, ão, ãe, ões (B20 p.88–89) · `al1p` al, el, il, ol, ul (B20 p.90–91) · `sx1p` sons do X: xícara, táxi, exame (B18 p.81–82); só `opc` com desenhos |
| 9 · Encontros e frases | `bl1p` bl, cl, fl, gl, pl (B21 p.92–94) · `br1p` br, cr, dr, fr, gr, pr, tr (B21 p.94–96) · `fra1p` Frase: palavras separadas; "quantas palavras tem a frase?" (`conta`, EF01LP12) · `pon1p` Ponto final, de interrogação e de exclamação (EF01LP14; `opc` com `D.balao`) |

Para os módulos 6 a 9, use o mesmo modelo de N1 a N4 do padrão, trocando "família" por "som": N1 desenho com o som, N2 completar, N3 escolher a escrita certa entre 3, N4 ler a palavra e tocar no desenho.

---

## 4. 2º ano · ortografia inicial e primeiras classes (CFP2, 128 p., 14 blocos)

Exercícios do livro:
- separar sílabas e contar quantas são;
- completar com a sílaba certa;
- cruzadinha e caça-palavras;
- desembaralhar sílabas;
- trava-línguas e poemas;
- grafia errada na coluna;
- plural e diminutivo;
- alfabeto e ordem alfabética (ligar pontos);
- cedilha, til e acentos;
- pontuação ("que ponto você usaria");
- substantivo próprio e comum, gênero, número e grau;
- adjetivos, sinônimos, antônimos e ações (verbos).

Habilidades: EF02LP01, EF02LP02, EF02LP03, EF02LP04, EF02LP05, EF02LP06, EF02LP07, EF02LP08, EF02LP09, EF02LP10, EF02LP11 e EF12LP01.

| Módulo | Unidades | N1 → N4 (resumo) |
| --- | --- | --- |
| 1 · Alfabeto | `abc2p` Maiúscula e minúscula (B11 p.91–92) · `voc2p` Vogal ou consoante (B11 p.95) · `oab2p` Ordem alfabética (B11 p.96–98) · `nom2p` Nome próprio com maiúscula (B11 p.91–92) | N1 achar a letra igual; N2 classificar; N3 "qual vem primeiro?"; N4 "qual lista está em ordem?" |
| 2 · Sílabas | `sil2p` Separar sílabas (B12 p.99–100) · `qnt2p` Quantas sílabas: 1, 2, 3, 4 (`conta`) · `des2p` Desembaralhar sílabas (B2 p.21) · `tro2p` Trocar uma sílaba e formar outra palavra (EF02LP02: ma**la** → ma**ca**) | N1 com desenho; N2 sem desenho; N3 palavras de 3 sílabas; N4 de 4 sílabas |
| 3 · Sons parecidos | `pb2p` p × b, t × d, f × v (EF02LP03) · `cq2p` c × qu (B3 p.15–17) · `ggu2p` g × gu (B9 p.65–73) · `rr2p` r × rr e r entre vogais (B6 p.43–45) | N1 desenho + 2 letras; N2 3 opções; N3 palavra sem desenho; N4 frase com lacuna |
| 4 · S, SS, Ç, Z | `ss2p` s × ss (B5 p.38–40) · `ce2p` c × ç (B6 p.46–48; B12 p.101–102) · `sz2p` z: za, ze... e az, ez... (B5 p.33–37; B9) · `sx2p` Sons do x (B10 p.85–87) | Mesmo padrão |
| 5 · Sons nasais e dígrafos | `mn2p` m antes de p e b (B7 p.49–50) · `til2p` til: ão, ã, õe (B12 p.103) · `lh2p` lh × l e nh (B7 p.51–54) · `ch2p` ch × x (B9 p.65–67) | Mesmo padrão |
| 6 · Encontros | `bl2p` bl, cl, fl... (B8 p.55–58) · `br2p` br, cr, dr... (B8 p.78–79) · `al2p` al, el... × au, eu (B3 p.62) · `ge2p` ge, gi × je, ji (B5 p.41–42) | Mesmo padrão |
| 7 · Acento e pontuação | `ace2p` Acento agudo e circunflexo: qual palavra está certa (B12 p.104–105) · `pto2p` Ponto final, ? e ! (B12 p.106–107) · `fal2p` Travessão e quem fala (balão) · `tip2p` Frase que pergunta, que conta ou que espanta | N1 com o balão do Tuca; N4 escolher a frase certa |
| 8 · Substantivo | `pc2p` Próprio ou comum (B13 p.108–110) · `gen2p` Masculino e feminino (B13 p.110–112) · `num2p` Singular e plural (B13 p.113–115; B10 p.83) · `gra2p` Aumentativo e diminutivo (B13 p.116–118) | N1 classificar com desenho; N2 escolher a forma; N3 sem desenho; N4 em frase |
| 9 · Adjetivo, sentido e ação | `adj2p` Adjetivo: como é? (B14 p.119–121) · `sin2p` Sinônimo (B14 p.121–123) · `ant2p` Antônimo (B14 p.123–125) · `aca2p` Palavra que indica ação e tempo (ontem, hoje, amanhã) (B14 p.125–128) | N1 com desenho; N4 trocar numa frase |

Padrão de N1 a N4 de ortografia (módulos 3 a 6), igual em todas as unidades:
- **N1** `opc`: desenho + palavra com lacuna + 2 letras.
- **N2** `opc`: 3 opções.
- **N3** `opc`: "Qual está escrita certo?" com 3 grafias.
- **N4** `opc`: frase com a palavra faltando.

---

## 5. 3º ano (CFP3, 112 p., 7 blocos)

Exercícios do livro:
- ordem alfabética e quantidade de sílabas (mono, di, tri, polissílaba);
- sílaba tônica e encontros vocálicos e consonantais;
- dígrafos e pontuação (vírgula, tipos de frase);
- acentuação, til e artigos;
- ortografia (l/u, o/u, ga/gue, h, lh, x/ch, as/az);
- substantivo coletivo, gênero, número e grau;
- sinônimo e antônimo, adjetivo, pronome;
- verbo e os tempos do verbo, sujeito e predicado.

Habilidades: EF03LP01, EF03LP02, EF03LP03, EF03LP04, EF03LP05, EF03LP06, EF03LP07, EF03LP08, EF03LP09, EF35LP12, EF35LP13 e EF35LP14.

| Módulo | Unidades (livro) |
| --- | --- |
| 1 · Alfabeto e sílaba | `oab3p` Ordem alfabética até a 2ª letra (B1 p.4–7) · `cls3p` Monossílaba, dissílaba, trissílaba, polissílaba (B1 p.9–11) · `ton3p` Sílaba tônica (B1 p.11–13) · `mpb3p` m antes de p e b (B1 p.14) |
| 2 · Encontros e dígrafos | `env3p` Encontro vocálico (B2 p.22–23) · `enc3p` Encontro consonantal (B2 p.24) · `dig3p` Dígrafos ch, lh, nh, rr, ss, qu, gu (B2 p.26–27) · `eio3p` e × i, o × u, ei, ou (B2 p.28–30) |
| 3 · Frases e pontuação | `pon3p` Sinais de pontuação (B3 p.35–36) · `vir3p` Vírgula em listas e no endereço (B3 p.37–38) · `afn3p` Afirmativa × negativa (B3 p.39–40) · `exi3p` Exclamativa × interrogativa (B3 p.41–42) |
| 4 · Ortografia I | `lu3p` l × u no fim da sílaba (B3 p.43) · `gue3p` ga, go, gu × gue, gui (B3 p.44–45) · `h3p` h inicial e lh (B4 p.75–78) · `xch3p` x × ch (B4 p.79–80) |
| 5 · Acento e artigo | `ace3p` Acento agudo e circunflexo (B4 p.49–50) · `til3p` til e plural de ão (B4 p.51–52; p.58–59) · `art3p` Artigo definido e indefinido (B4 p.53–54) · `sz3p` as, es... × az, ez... (B4 p.81–84) |
| 6 · Substantivo | `pc3p` Próprio e comum (B5 p.62–63) · `col3p` Coletivo (B5 p.64–66) · `gen3p` Gênero (B5 p.67–69) · `grn3p` Número e grau (B5 p.70–74) |
| 7 · Palavras que qualificam | `sin3p` Sinônimo e antônimo (B6 p.87–89) · `adj3p` Adjetivo (B6 p.90–91) · `pro3p` Pronome no lugar do nome (B6 p.91–93) · `sz23p` s com som de z, esa × eza (B6 p.95–96) |
| 8 · Verbo | `ver3p` Verbo é ação ou fenômeno (B7 p.100–101) · `pre3p` Presente (B7 p.102–103) · `pas3p` Pretérito (B7 p.103–104) · `fut3p` Futuro (B7 p.104–105) |
| 9 · Oração e ortografia II | `suj3p` Sujeito e predicado (B7 p.106–107) · `rr3p` ar, er, ir... e r × rr (B1 p.16–19; B7 p.108) · `xs3p` x com som de s, ss, cs (B7 p.111–112) · `ao3p` ão, ãos, ães, ões, que, qui (B7) |

Padrão de N1 a N4 das unidades de **classe gramatical**:
- **N1** `opc` `fila`: uma frase com 3 a 5 palavras, e o aluno toca na palavra da classe. A `ajuda` diz a pergunta-chave ("Que palavra dá nome?").
- **N2**: o mesmo com frase maior.
- **N3** `opc` `txt`: "Qual destas palavras é um adjetivo?".
- **N4** `opc` `txt`: completar a frase com a palavra da classe certa.

---

## 6. 4º ano (CFP4, 128 p., 9 blocos)

Exercícios do livro:
- encontros e dígrafos (ditongo, tritongo);
- acentuação pela tônica (oxítona/paroxítona/proparoxítona) e artigos;
- pontuação (numerar as falas pela pontuação), tipos de frase;
- g/j, c/ç, s com som de z;
- substantivos simples/compostos e coletivo;
- gênero, número e grau (plurais irregulares);
- sinônimo e antônimo, grau do adjetivo, numerais (cardinal, ordinal, multiplicativo);
- pronomes pessoais reto, oblíquo e de tratamento;
- verbo: tempos e as 3 conjugações (cantar, correr, partir);
- sujeito e predicado, advérbio;
- por que/porque, mais/mas, mau/mal, a/há.

Habilidades: EF04LP01, EF04LP02, EF04LP03, EF04LP04, EF04LP05, EF04LP06, EF04LP07, EF35LP07, EF35LP12, EF35LP13 e EF35LP14.

| Módulo | Unidades (livro) |
| --- | --- |
| 1 · Encontros e dígrafos | `dit4p` Ditongo, tritongo e hiato (B1 p.4–6) · `enc4p` Encontro consonantal (B1 p.7) · `dig4p` Dígrafos (B1 p.8–9) · `ei4p` e × i e o × u (B1 p.10–12) |
| 2 · Acentuação | `ton4p` Oxítona, paroxítona, proparoxítona (B2 p.21–22) · `ace4p` Acentue: qual está certa (B2 p.19–21) · `art4p` Artigos (B2 p.23–24) · `mn4p` am, em... × an, en... (B2 p.25–26) |
| 3 · Pontuação | `pon4p` Nome e uso dos sinais (B3 p.33–34) · `fal4p` Pontuação nas falas (B3 p.34–35) · `vir4p` Vírgula (B3 p.36) · `tfr4p` Tipos de frase (B3 p.37–38) |
| 4 · Ortografia | `gj4p` g × j (B3 p.39–40) · `cc4p` c × ç (B3 p.41–42) · `sz4p` s com som de z (B3 p.43–44) · `rr4p` r × rr (B4 p.54–56) |
| 5 · Substantivo | `pc4p` Próprio, comum, simples e composto (B4 p.47–50) · `col4p` Coletivo (B4 p.52–53) · `gen4p` Gênero (B5 p.59–62) · `num4p` Plural, inclusive -ão, -l, -r (B5 p.63–65) |
| 6 · Grau e adjetivo | `gsu4p` Aumentativo e diminutivo (B5 p.66–70) · `sin4p` Sinônimo e antônimo (B6 p.73–75) · `gad4p` Grau do adjetivo (B6 p.76–78) · `nml4p` Numeral (B6 p.79–81) |
| 7 · Pronomes | `pre4p` Pessoal reto (B7 p.91–93) · `pob4p` Pessoal oblíquo (B7 p.93–95) · `ptr4p` De tratamento (B7 p.95–96) · `lu4p` l × u e qu × gu (B6 p.81–87) |
| 8 · Verbo | `ver4p` Verbo e o tempo (B8 p.100–104) · `c1v4p` 1ª conjugação -ar (B8 p.105–107) · `c2v4p` 2ª -er e 3ª -ir (B8 p.108–112) · `am4p` -am × -ão e a × há (B8 p.113–116) |
| 9 · Oração e advérbio | `suj4p` Sujeito (B9 p.119–120) · `prd4p` Predicado (B9 p.120–121) · `adv4p` Advérbio de tempo, lugar, modo... (B9 p.122–125) · `pqe4p` por que, porque, mais/mas, mau/mal (B9 p.126–127) |

Padrão de **verbos** (módulo 8):
- **N1** `opc` `txt`: "Quando acontece?", com 3 botões: passado, presente e futuro.
- **N2**: completar a frase com a forma certa (`cantei`, `canto`, `cantarei`).
- **N3**: o mesmo, com outra pessoa (nós/eles).
- **N4**: "Qual frase está certa?".

---

## 7. 5º ano (CFP5, 144 p., 9 blocos)

Exercícios do livro:
- ditongo crescente/decrescente, nasal/oral, hiato, semivogais, dígrafos;
- acentuação, há/a, traz/atrás, m/n, -eza/-esa;
- pontuação, homônimos;
- substantivos primitivo/derivado e epiceno, plural de compostos, sons do x;
- adjetivo pátrio, locução adjetiva, graus e numerais;
- pronomes possessivos, demonstrativos e indefinidos, sobre/sob, gerúndio;
- modos e tempos verbais, pôr/ter/haver/ser/estar;
- sujeito e predicado, advérbio, preposição, crase, conjunção, interjeição;
- porquês, tem/têm.

Habilidades: EF05LP01, EF05LP02, EF05LP03, EF05LP04, EF05LP05, EF05LP06, EF05LP07, EF05LP08, EF35LP12, EF35LP13 e EF35LP14.

| Módulo | Unidades (livro) |
| --- | --- |
| 1 · Sons da palavra | `dit5p` Ditongo crescente e decrescente, oral e nasal (B1 p.4–6) · `hia5p` Hiato e tritongo (B1 p.6) · `dig5p` Dígrafo × encontro consonantal (B1 p.7–10) · `gue5p` ga, gue, gui, que, qui (B1 p.12–13) |
| 2 · Acentuação | `ton5p` Oxítona, paroxítona, proparoxítona (B2 p.16–18) · `ace5p` Acentue as palavras (B2 p.14–15) · `art5p` Artigos (B2 p.19–20) · `ha5p` há × a, traz × atrás (B2 p.21–22) |
| 3 · Pontuação e sentido | `pon5p` Pontuação e tipos de frase (B3 p.25–27) · `sin5p` Sinônimo e antônimo (B3 p.29–31) · `hom5p` Homônimos: cela/sela, concerto/conserto (B3 p.32) · `gjh5p` g × j e h inicial (B3 p.33–38) |
| 4 · Substantivo | `tip5p` Simples/composto, primitivo/derivado (B4 p.41–43) · `col5p` Coletivo (B4 p.44–46) · `xch5p` x × ch (B4 p.47) · `sx5p` Sons do x (B4 p.48–52) |
| 5 · Flexão do substantivo | `gen5p` Gênero e epiceno (B5 p.55–59) · `num5p` Plural, inclusive dos compostos (B5 p.60–62) · `gra5p` Grau (B5 p.65–67) · `sc5p` -am × -ão e sc (B5 p.68–73) |
| 6 · Adjetivo e numeral | `adj5p` Adjetivo e locução adjetiva (B6 p.77–78) · `pat5p` Adjetivo pátrio (B6 p.79–80) · `gad5p` Graus do adjetivo (B6 p.81–84) · `nml5p` Numeral cardinal, ordinal, multiplicativo, fracionário (B6 p.85–87) |
| 7 · Pronomes | `pes5p` Pessoais: reto, oblíquo, tratamento (B7 p.94–97) · `pos5p` Possessivos (B7 p.99) · `dem5p` Demonstrativos e indefinidos (B7 p.100–101) · `sob5p` sobre × sob, s × ss (B7 p.102–105) |
| 8 · Verbos | `mod5p` Infinitivo, modo e tempo (B8 p.108–110) · `reg5p` Regulares nos 3 modos (B8 p.113–116) · `irr5p` pôr, ter, haver, ser, estar (B8 p.117–120) · `ger5p` Gerúndio e particípio (B8 p.121–122) |
| 9 · Oração e ligações | `suj5p` Sujeito e predicado (B9 p.128–130) · `adv5p` Advérbio (B9 p.131–133) · `prp5p` Preposição, crase e conjunção (B9 p.134–138) · `pqe5p` Interjeição, porquês e tem/têm (B9 p.139–143) |

---

## 8. 6º ano (CFP6, 160 p., 21 capítulos)

Os capítulos misturam:
- leitura de tirinha, propaganda ou placa e perguntas;
- gramática (substantivo, adjetivo, numeral, pronome, verbo, advérbio, preposição, interjeição, conjunção);
- ortografia e acentuação, com muito "escreva no plural/feminino", "complete a cruzadinha" e "reescreva";
- produção de texto: preencher recibo (p.97–98).

Habilidades: EF06LP04, EF06LP05, EF06LP06, EF06LP11, EF06LP12, EF67LP32, EF67LP33, EF67LP34, EF67LP35, EF67LP36, EF69LP05, EF69LP54 e EF69LP56.

| Módulo | Unidades (capítulo e páginas) |
| --- | --- |
| 1 · Comunicação e sons | `com6p` Emissor, receptor, mensagem e código (cap.1 p.4–10; placas e sinais) · `fon6p` Fonema × letra, sons do x (cap.2 p.11–17) · `sil6p` Sílaba: ditongo, hiato e separação (cap.3 p.18–27) · `cls6p` Classes de palavras: qual a classe? (cap.4 p.28–30) |
| 2 · Substantivo | `sub6p` Concreto, abstrato, primitivo, derivado (cap.5 p.31–35) · `gen6p` Gênero: uniforme, biforme e comum de dois (cap.7 p.44–53) · `num6p` Plural: -ão, -il, compostos (cap.8 p.54–62) · `gra6p` Aumentativo e diminutivo com sufixo (cap.10 p.68–75) |
| 3 · Acentuação | `ton6p` Regras: oxítonas e paroxítonas (cap.6 p.36–41) · `dif6p` Pode × pôde, têm × tem (cap.6 p.37–38) · `crs6p` Acento grave e crase inicial (cap.6 p.42; cap.11 p.77) · `art6p` Artigo (cap.11 p.76–77) |
| 4 · Pontuação | `vir6p` Vírgula em enumeração e vocativo (cap.9 p.63–65) · `asp6p` Aspas, travessão e dois-pontos (cap.9 p.65–66) · `fra6p` Tipos de frase e entonação · `rec6p` Gênero recibo e bilhete: onde vai cada informação (cap.14 p.97–98; cap.1 p.7) |
| 5 · Adjetivo | `adj6p` Adjetivo e locução adjetiva (cap.12 p.78–86) · `pat6p` Adjetivo pátrio (cap.12 p.82) · `cmp6p` Comparativo (cap.13 p.87–88) · `sup6p` Superlativo (cap.13 p.89–91) |
| 6 · Numeral e pronome | `nml6p` Numeral: romanos, por extenso, multiplicativo (cap.14 p.92–96) · `pes6p` Pessoais e de tratamento (cap.15 p.99–105) · `pos6p` Possessivos e mais/mas/más (cap.15 p.106–108) · `dem6p` Demonstrativos, indefinidos e relativos (cap.16 p.111–115) |
| 7 · Verbo | `ver6p` Verbo, conjugações e modos (cap.17 p.116–118) · `imp6p` Imperativo em placas e receitas (cap.17 p.117–118) · `tem6p` Tempos do indicativo · `irr6p` Caber, pôr, poder (cap.6 p.37–38) |
| 8 · Palavras invariáveis | `adv6p` Advérbio (cap.18 p.130–134) · `pre6p` Preposição (cap.19 p.135–138) · `int6p` Interjeição (cap.20 p.139–140) · `con6p` Conjunção (cap.21 p.141–144) |
| 9 · Formação de palavras e leitura | `der6p` Prefixo e sufixo (cap.1 p.9; cap.5 p.32) · `cpt6p` Composição: guarda-chuva, girassol (cap.7 p.50) · `lei6p` Leitura de tirinha própria: o que causa o humor (EF69LP05) · `pub6p` Propaganda: produto, público e apelo (cap.12 p.78) |

Leitura (`lei6p`, `pub6p`):
- Escreva tirinhas e anúncios **originais** em 2 a 3 quadros com `D.balao`.
- Pergunte uma coisa por tela: quem fala, o que acontece, por que é engraçado, qual o objetivo.

---

## 9. 7º ano (CFP7, 152 p., 15 capítulos)

O livro começa com uma revisão das classes e depois foca a sintaxe:
- sujeito e predicado (tipos de sujeito);
- predicado verbal e nominal, verbo de ligação;
- transitividade (VI, VTD, VTI);
- adjunto adnominal e adverbial, aposto e vocativo;
- verbos (tempos e modos), imperativo;
- discurso direto e indireto, concordância.

Os exercícios mais comuns são:
- "Complete as frases com" (11 vezes);
- "Sublinhe os adjuntos adnominais";
- "Classifique os verbos";
- "Escreva V para predicado verbal...";
- cruzadinhas.

Habilidades: EF07LP04, EF07LP05, EF07LP06, EF07LP07, EF07LP08, EF07LP09, EF07LP10, EF07LP12, EF07LP13, EF67LP32, EF67LP33 e EF67LP36.

| Módulo | Unidades (capítulo e páginas) |
| --- | --- |
| 1 · Revisão das classes | `cls7p` Qual é a classe da palavra destacada (cap.1 p.4–27) · `sub7p` Substantivo e flexões (cap.1) · `adj7p` Adjetivo e grau (cap.1) · `nml7p` Numeral e pronome (cap.1) |
| 2 · Sujeito | `suj7p` Achar o sujeito: "quem faz?" (cap.2 p.28–31) · `tsu7p` Simples, composto, oculto (cap.2 p.32–34) · `ind7p` Indeterminado e oração sem sujeito (cap.2 p.35–37) · `nsu7p` Núcleo do sujeito |
| 3 · Predicado | `prv7p` Predicado verbal × nominal (cap.3 p.38–46) · `lig7p` Verbo de ligação (cap.3) · `pvo7p` Predicativo do sujeito (cap.5 p.52–61) · `rev7p` Revisão: classificar o predicado (cap.4 p.47–51) |
| 4 · Transitividade | `vi7p` Verbo intransitivo (cap.6 p.62–70) · `vtd7p` Verbo transitivo direto e objeto direto (cap.6) · `vti7p` Transitivo indireto e objeto indireto (cap.6) · `vtdi7p` Os dois objetos (cap.6) |
| 5 · Adjuntos | `adn7p` Adjunto adnominal (cap.7 p.71–81) · `adv7p` Adjunto adverbial: tempo, lugar, modo (cap.9 p.85–90) · `apo7p` Aposto (cap.10 p.91–96) · `voc7p` Vocativo e a vírgula (cap.10) |
| 6 · Verbos | `tem7p` Tempos do indicativo (cap.11 p.97–106) · `sbj7p` Subjuntivo (cap.11) · `imp7p` Imperativo afirmativo e negativo (cap.13 p.111–119) · `rev27p` Revisão de verbos (cap.12 p.107–110) |
| 7 · Discurso | `did7p` Direto × indireto (cap.14 p.120–123) · `pdi7p` Passar do direto para o indireto (tempo do verbo e pronomes) · `ver7p` Verbos de dizer: perguntou, respondeu, gritou · `pon7p` Pontuação do diálogo: travessão e dois-pontos |
| 8 · Concordância | `cnv7p` Verbo concorda com o sujeito (cap.15 p.124–127) · `cnn7p` Concordância nominal · `scp7p` Sujeito composto e posposto · `err7p` Achar o erro de concordância |
| 9 · Texto e sentido | `ane7p` Anúncio: intenção e público (cap.1 "leia o anúncio") · `tit7p` Título que combina com o texto (cap.1 "que outro título") · `coe7p` Pronome que retoma um nome (coesão, EF07LP13) · `sig7p` Sentido de expressões e provérbios (cap.1) |

Padrão de **sintaxe** (módulos 2 a 5):
- **N1** `opc` `fila`: frase curta com um termo destacado; "Qual é o sujeito?" tocando na palavra ou no grupo. Junte o grupo num botão só: `[O gato preto] [dormiu] [no sofá]`.
- **N2**: classificar o termo (`opc` `txt`).
- **N3**: frase maior.
- **N4**: "Em qual frase o termo destacado é objeto direto?", com 3 frases.

---

## 10. 8º ano (CFP8, 168 p., 18 capítulos)

Conteúdo do livro:
- revisão de classes e funções;
- adjunto adnominal, predicativo e objetos, sentido próprio e figurado;
- tipos de sujeito e de predicado (verbal, nominal, verbo-nominal);
- complemento nominal e orações intercaladas, ordem direta e inversa;
- vozes do verbo (ativa, passiva e reflexiva), plural dos compostos;
- modos verbais, verbos irregulares, defectivos e abundantes;
- pontuação, concordância nominal e verbal, estrutura das palavras.

Os exercícios são do tipo "Passe as frases para...", "Observe a regra e...", "Qual é o sujeito...", "Substitua o objeto por pronome", "Use o acento grave" e "Faça como no modelo".

Habilidades: EF08LP04, EF08LP05, EF08LP06, EF08LP07, EF08LP08, EF08LP09, EF08LP10, EF08LP11, EF08LP14, EF08LP15, EF69LP55, EF89LP29 e EF89LP37.

| Módulo | Unidades (capítulo e páginas) |
| --- | --- |
| 1 · Revisão | `cls8p` Classes de palavras (cap.1 p.4–10) · `fun8p` Funções: sujeito, objeto, adjunto (cap.2 p.11–17) · `obj8p` Objeto direto e indireto e troca por pronome (cap.3 p.18–27) · `fig8p` Sentido próprio × figurado (cap.4 p.28–31) |
| 2 · Sujeito e predicado | `suj8p` Tipos de sujeito (cap.5 p.32–39) · `tpr8p` Predicado verbal, nominal e verbo-nominal (cap.6 p.40–50) · `pvo8p` Predicativo do sujeito e do objeto (cap.6) · `voc8p` Vocativo × aposto (cap.2) |
| 3 · Complementos | `cno8p` Complemento nominal (cap.7 p.51–58) · `cna8p` Complemento nominal × adjunto adnominal · `int8p` Orações intercaladas (cap.7) · `oin8p` Ordem direta e inversa (cap.8 p.59–60) |
| 4 · Vozes do verbo | `ati8p` Ativa → passiva (cap.9 p.61–70) · `age8p` Agente da passiva (EF08LP09) · `sin8p` Passiva sintética com "se" (cap.9) · `ref8p` Voz reflexiva (cap.9) |
| 5 · Modos verbais | `ind8p` Indicativo (cap.11 p.79–94) · `sub8p` Subjuntivo (cap.11) · `imp8p` Imperativo (cap.11) · `fno8p` Formas nominais: infinitivo, gerúndio, particípio (cap.11) |
| 6 · Verbos irregulares | `ir18p` Irregulares da 1ª conjugação: passear, odiar (cap.12 p.95–101) · `ir28p` Da 2ª e 3ª: caber, trazer, ir, vir (cap.13 p.102–108) · `def8p` Defectivos (cap.15 p.114–118) · `abu8p` Abundantes: aceitado/aceito (cap.15) |
| 7 · Concordância | `cnn8p` Concordância nominal: meio, bastante, anexo (cap.16 p.119–130) · `cnv8p` Concordância verbal: sujeito composto e coletivo (cap.17 p.131–143) · `hav8p` Haver e fazer impessoais · `pcm8p` Plural dos substantivos compostos (cap.10 p.71–78) |
| 8 · Pontuação e crase | `vir8p` Vírgula: adjunto deslocado, aposto, vocativo (cap.14 p.109–113) · `crs8p` Crase: acento grave (cap.1–3) · `pqu8p` Porquês (cap.14) · `pon8p` Pontuação e sentido |
| 9 · Palavras e textos | `est8p` Estrutura: radical, prefixo, sufixo, desinência (cap.18 p.144–152) · `neo8p` Neologismo e estrangeirismo (EF08LP05) · `coe8p` Coesão: retomar sem repetir (EF08LP14–15) · `cam8p` Campanha e cartaz: o objetivo e o público (cap.1 "cartaz da campanha") |

---

## 11. 9º ano (CFP9, 144 p., 15 capítulos)

Conteúdo do livro:
- revisão de classes e funções;
- discurso direto e indireto, orações intercaladas;
- frase, oração e período, núcleos;
- orações coordenadas;
- orações subordinadas adverbiais, adjetivas e substantivas;
- reduzidas de gerúndio, particípio e infinitivo;
- denotação e conotação (figuras);
- qualidades da boa linguagem (clareza, concisão), colocação pronominal;
- tempos verbais e vozes do verbo.

Os exercícios são do tipo "Assinale os itens em...", "Complete com uma oração...", "Desenvolva as orações reduzidas", "Sublinhe as orações subordinadas" e "Explique o sentido".

Habilidades: EF09LP04, EF09LP05, EF09LP07, EF09LP08, EF09LP09, EF09LP11, EF89LP16, EF89LP31 e EF89LP37.

| Módulo | Unidades (capítulo e páginas) |
| --- | --- |
| 1 · Revisão | `cls9p` Classifique morfologicamente (cap.1 p.4–16) · `fun9p` Funções sintáticas (cap.2 p.17–35) · `pro9p` Pronomes: tratamento, oblíquo, relativo (cap.1) · `ver9p` Verbos: creem, leem, deem, voo (cap.1 p.6) |
| 2 · Período | `fop9p` Frase, oração e período (cap.4 p.40–47) · `nuc9p` Núcleo do sujeito e do predicado (cap.4) · `ps9p` Período simples × composto: contar orações pelos verbos · `did9p` Discurso direto e indireto (cap.3 p.36–39) |
| 3 · Coordenação | `adt9p` Aditiva e adversativa (cap.5 p.48–51) · `alt9p` Alternativa e conclusiva · `exp9p` Explicativa · `con9p` Qual conjunção liga as orações com este sentido |
| 4 · Subordinadas adverbiais | `cau9p` Causal e consecutiva (cap.6 p.52–62) · `tem9p` Temporal e condicional · `cnc9p` Concessiva e comparativa · `fin9p` Final, proporcional e conformativa |
| 5 · Subordinadas adjetivas | `rel9p` Pronome relativo: que, quem, onde, cujo (cap.7 p.63–71) · `res9p` Restritiva × explicativa (com e sem vírgula) · `cuj9p` Uso de cujo e onde · `jun9p` Juntar duas frases com relativo |
| 6 · Subordinadas substantivas | `sbs9p` Subjetiva e objetiva direta (cap.8 p.72–78) · `sbi9p` Objetiva indireta, completiva, predicativa, apositiva (cap.9 p.79–86) · `qse9p` "Que" conjunção × "que" pronome relativo · `red9p` Reduzidas de infinitivo, gerúndio e particípio (cap.10 p.87–94) |
| 7 · Sentido | `den9p` Denotação × conotação (cap.11 p.95–107) · `fig9p` Metáfora, comparação, hipérbole, personificação (cap.11) · `amb9p` Ambiguidade (cap.12) · `cla9p` Clareza e concisão: a melhor versão (cap.12 p.108–112) |
| 8 · Norma-padrão | `col9p` Colocação pronominal: próclise, ênclise, mesóclise (cap.13 p.113–116) · `rgv9p` Regência verbal: assistir, ir a, preferir (EF09LP07) · `crs9p` Crase · `cnv9p` Concordância |
| 9 · Verbos e voz | `tvb9p` Tempos verbais (cap.14 p.117) · `voz9p` Vozes do verbo (cap.15 p.118–124) · `tmc9p` Tempos compostos: tinha feito, terá chegado · `arg9p` Texto argumentativo: tese, argumento, conclusão (EF89LP16) |

Padrão de **orações** (módulos 3 a 6):
- **N1** `opc` `txt`: o período com a conjunção destacada; "Que ideia ela traz?" com 3 classificações.
- **N2**: "Qual conjunção completa?" com 3 conjunções.
- **N3**: classificar a oração destacada.
- **N4**: "Em qual período a oração é [tipo]?", com 3 períodos.

---

## 12. Ordem de trabalho sugerida

1. Mostre ao Matheus a mecânica `monta` (seção 2.3) e espere o "pode".
2. Faça `conteudo/figuras.js` com o banco de desenhos (seção 2.4).
3. Construa um ano por vez: comece pelo 1º e o 2º (alfabetização), depois do 3º ao 5º, depois do 6º ao 9º.
4. Para cada ano: fuzz, audio e jogador no PC e no celular; revise os prints; faça merge na `main`.
   - O botão da série na página inicial acende sozinho.
5. Avise o Matheus com o link: https://profmatheusbaez.github.io/trilha-matematica-anos-iniciais/

Checklist extra de Português (além do checklist do guia do código):
- [ ] Toda palavra tem grafia conferida (acordo ortográfico de 2009: sem trema, "ideia" sem acento, "voo", "creem").
- [ ] Toda questão tem **uma só** resposta certa. Cuidado com sinônimos parecidos e com palavras que aceitam as duas grafias.
- [ ] Desenho e palavra combinam (não use "copo" para um desenho que parece "xícara").
- [ ] Nenhum texto, tirinha ou poema copiado dos livros.


---

## 13. Prompt: identidade visual e ilustrações (Língua Portuguesa)

**Antes:** leia [`docs/IDENTIDADE-VISUAL.md`](IDENTIDADE-VISUAL.md). A base comum (etapas A a C: estilo, sistema visual e personagens) tem que estar **aprovada pelo Matheus** antes deste prompt. Os desenhos atuais são genéricos e só dizem **o que** desenhar, não **como**.

### 13.1 Prompt para colar no ChatGPT

> Você é diretor de arte e ilustrador sênior de jogos educativos para celular. Vai criar a parte de **Língua Portuguesa** da identidade visual do app "trilha" do professor Matheus (alunos do 1º ao 9º ano, escola pública brasileira, celular e laboratório). O nível de qualidade esperado é o do **Duolingo**: personagens com muita personalidade, formas geométricas arredondadas, cores vivas chapadas com um tom de sombra e um brilho, sem contorno preto, movimento e celebração. **Não copie nada do Duolingo** (nem coruja, nem personagens, nem cores da marca), nem do livro didático.
>
> Use o que já foi aprovado: a prancha de estilo, a paleta, o Tuca e a turma de crianças (anexe as imagens aprovadas a cada pedido). A cor da disciplina é **#e65100 (laranja)**, ajustada para a paleta nova com 3 tons.
>
> Entregue, nesta ordem, e pare para aprovação do Matheus a cada etapa:
> 1. **Prancha da disciplina:** o Tuca com **lápis grande atrás da orelha (ou um livro aberto nas asas)** em 4 poses (acenando, apontando, comemorando, pensando); o motivo gráfico (letras em cartões de brinquedo, balões de fala, livro aberto, caderno pautado); a ilustração "hero" da disciplina para o cartão da página inicial; e uma tela de questão de exemplo no celular (390×844).
> 2. **Cabeçalhos de módulo:** uma ilustração horizontal (proporção 3:1) para cada módulo de cada ano. os nomes dos módulos estão nas tabelas das seções 3 a 11 deste plano. Cada uma mostra o tema do módulo com o Tuca ou uma criança da turma, sem texto.
> 3. **Figuras das questões**, listadas abaixo, em vetor (SVG), cada uma reconhecível em 1 segundo no celular.
> 4. **Celebração de fim de módulo** da disciplina (Tuca e turma comemorando com o motivo gráfico).
>
> Regras: sem texto dentro das imagens; diversidade sem estereótipo; partes que o aluno toca ficam como áreas separadas para virar botões HTML (no máximo 8 por figura); tudo tem que caber e ficar nítido num celular de 390 px de largura; entregue o SVG final limpo e otimizado (até ~15 KB por figura, ~40 KB por personagem ou cena).

### 13.2 Figuras que este plano pede
- **Banco de figuras `D.fig(nome)`** (seção 2.4): **no mínimo 80 objetos e animais**, um por palavra dos bancos de alfabetização (bola, boneca, cavalo, casa, dado, dedo, faca, foca, gato, galo, janela, jacaré, lata, leão, mala, macaco, navio, nuvem, pato, pipa, rato, rede, sapo…). É a parte mais importante: o 1º e o 2º ano **não leem**, então a figura é a palavra.
- **Cartões de letra e sílaba** (`D.letras`, `D.palavra`): parecem peças de brinquedo, com a letra grande e um destaque quando faltam (`?`).
- **`D.balao(fala, quem)`**: balões de fala com o Tuca e as crianças da turma, para diálogo e pontuação, com expressões que combinam com a pontuação (pergunta, exclamação, susto).
- **`D.leitura(texto)`**: o cartão de leitura (papel, cor e margem), confortável para ler no celular.
- **Cenas para gêneros textuais** (6º–9º): bilhete, convite, notícia, anúncio, poema e história em quadrinhos, como molduras ilustradas **sem texto real** (o texto entra pelo HTML).

### 13.3 Cuidados próprios de Língua Portuguesa
**Cada figura tem um só nome possível** para a criança de 6 anos: "pato" não pode parecer "ganso", "rato" não pode parecer "camundongo" ou "hamster", "caneca" não pode parecer "xícara". Teste cada figura perguntando "o que é isso?" a uma criança ou a um colega. Nada de letra ou palavra escrita dentro das figuras.

### 13.4 Prompts de imagem (em inglês, para o gerador de imagens)
Comece cada um com o **bloco de estilo-mestre** de `IDENTIDADE-VISUAL.md` (seção 6) e anexe a prancha aprovada.
- **Hero da disciplina:** `Tuca the mascot with a big pencil behind its ear, sitting on a giant open book, colorful toy letter tiles (A, B, C shapes as blocks without readable words) and speech bubbles floating around, two diverse Brazilian kids reading together. Wide format, plain light background, no text.`
- **Amostras para a prancha:**
1. `a sheet of 12 simple objects for literacy, each isolated: ball, doll, house, cat, duck, kite, frog, boat, cloud, suitcase, hammock, monkey; front or side view, one clear meaning each`
2. `Tuca and a kid talking with empty speech bubbles, one asking, one surprised`
3. `toy-like letter tiles and syllable tiles, blank faces for text to be added later`
4. `a cozy reading card: paper sheet on a desk with a bookmark, empty for text`

Cada imagem aprovada é redesenhada em SVG limpo (veja `IDENTIDADE-VISUAL.md`, seção 6), entra em `assets/ilustracoes/por/` e é ligada à mesma função `D.*` de hoje, sem mudar os parâmetros. Depois, rode `DISC=por ANO=n node testes/jogador.mjs` e mostre os prints do celular ao Matheus.

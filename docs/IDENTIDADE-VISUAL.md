# Identidade visual do app · base comum de todas as disciplinas

**Objetivo (pedido do Matheus, 20/12/2026):** criar uma identidade visual nova, **no nível do Duolingo**, com personagens marcantes e ilustrações de alta qualidade. Os desenhos de hoje (`conteudo/desenhos.js`) são funcionais e genéricos. Eles servem só como lista do que precisa ser desenhado, **não** como referência de estilo.

Cada plano de disciplina termina com uma seção **"Prompt: identidade visual e ilustrações"**, com o prompt pronto para colar no ChatGPT. Este arquivo é a base que todos esses prompts usam: leia antes.
- Matemática 1º–9º: [PLANO-6-AO-9.md](PLANO-6-AO-9.md), seção 4
- Língua Portuguesa: [PLANO-PORTUGUES.md](PLANO-PORTUGUES.md), seção 13
- História: [PLANO-HISTORIA.md](PLANO-HISTORIA.md), seção 13
- Geografia: [PLANO-GEOGRAFIA.md](PLANO-GEOGRAFIA.md), seção 13
- Ciências: [PLANO-CIENCIAS.md](PLANO-CIENCIAS.md), seção 13

**Ordem obrigatória:**
1. Faça primeiro a **base comum** (etapas A a C da seção 4), uma vez só, para o app inteiro.
2. Depois, uma disciplina por vez, com o prompt do plano dela.

Assim todas as disciplinas ficam com cara de um app só.

---

## 1. O que "estilo Duolingo" quer dizer aqui

É a **qualidade e o jeito de construir**, não a cópia. Não use a coruja Duo, os personagens, o verde da marca, a fonte, os ícones nem qualquer arte do Duolingo. A referência é como o Duolingo trabalha:

1. **Personagens com personalidade.** Um elenco fixo e reconhecível pela silhueta, com expressões exageradas e poses cheias de energia. Os personagens reagem ao aluno: comemoram no acerto, fazem cara de "quase!" no erro e pensam junto na dica.
2. **Formas simples e geométricas.** Tudo é construído com círculos, retângulos de canto bem arredondado e curvas suaves, com proporções "fofas" (cabeça e olhos grandes).
3. **Cor chapada com volume.** Cada cor tem 3 tons: base, sombra (um tom mais escuro) e luz (um brilho pequeno). Não há degradê, textura nem contorno preto grosso. A separação vem do contraste entre os tons.
4. **Cores vivas e alegres**, numa paleta fechada e com nome, usada sempre igual.
5. **Botões "fofinhos" com profundidade.** O botão tem uma borda inferior mais escura que afunda quando é tocado. Os estados de acerto e erro são claros e coloridos.
6. **Movimento.** O personagem respira e pisca quando está parado, pula no acerto e desanima no erro. Há uma celebração no fim da unidade e do módulo.
7. **Consistência total.** A mesma luz (vinda de cima à esquerda), o mesmo arredondamento, o mesmo peso visual e a mesma família de formas em todas as telas e disciplinas.

## 2. O que já existe e pode mudar

Tudo abaixo pode ser **redesenhado**: a identidade nova substitui. Mantenha só o que o código usa (nomes de funções e variáveis).

| Elemento | Hoje | Onde | Na identidade nova |
| --- | --- | --- | --- |
| Mascote **Tuca** | ave redonda azul-petróleo, barriga clara, bico e topete laranja | `mascot(mood)`, `index.html` ~403 | Redesenhar como personagem de verdade (seção 3). Pode mudar de espécie se a nova proposta for melhor, mas só com o "pode" do Matheus. |
| **Bia** e **Léo** | avatares redondos simples | `kid(who)`, ~417 | Redesenhar como personagens de corpo inteiro e aumentar o elenco. |
| Cores | `--teal #0097a7`, fundo `#e5f5ff`, tinta `#163040`, ok `#2e9e4f`, aviso `#e8780c` | `:root`, ~19 | Nova paleta com 3 tons por cor. Troque os valores das variáveis CSS, não os nomes. |
| Cor das disciplinas | Mat `#0097a7` · Port `#e65100` · Ciên `#2e7d32` · Hist `#8d5524` · Geo `#1565c0` · Arte `#ad1457` · EF `#ef6c00` · Ing `#5e35b1` | `DISC`, ~680 | Ajustar para a nova paleta, mantendo as 8 bem diferentes entre si. |
| Ilustração da disciplina | ícones simples com contorno | `DISC_ART`, ~693 | Trocar por ilustração "hero" da disciplina com o Tuca. |
| Fonte | Nunito 600–900 | `index.html` 17 | Pode trocar por outra gratuita, arredondada e muito legível para criança (OFL, servida localmente para funcionar offline). |
| Figuras das questões | SVG com contorno escuro | `conteudo/desenhos.js` (`api.D`) | Redesenhar no estilo novo **mantendo a mesma função e os mesmos parâmetros**, como `D.relogio(h,m)`. Assim os arquivos de conteúdo não mudam. |
| Ícones | coração, X, som, repetir | `ICON`, ~425 | Redesenhar no estilo novo. |

## 3. O elenco (base comum)

- **Tuca, o mascote-guia.** Aparece em toda tela. Precisa de:
  - uma **ficha de modelo** (frente, 3/4, perfil, costas, com proporções em grade);
  - **12 expressões**: neutro, feliz, muito feliz, orgulhoso, pensando, curioso, surpreso, "quase!", triste leve, confuso, sonolento e piscando;
  - **12 poses**: acenando, apontando para a direita e para baixo, comemorando com os braços para cima, pulando, lendo, escrevendo, segurando uma placa, correndo, sentado, dando joinha e abraçando;
  - **objetos por disciplina** (seção 5).
- **Turma de crianças** (6 a 8 personagens, de 6 a 14 anos), incluindo Bia e Léo:
  - diversidade real brasileira de pele, cabelo e corpo;
  - pelo menos uma criança com deficiência visível tratada com naturalidade (cadeira de rodas, aparelho auditivo, óculos);
  - uma criança indígena e uma negra de cabelo crespo, sem caricatura.
  - Cada personagem tem nome, uma característica de personalidade, uma cor própria e uma ficha de modelo com 6 expressões.
- **Adultos de apoio:** uma professora, um professor, avó, avô e responsáveis diversos. Servem para História (família) e Ciências (saúde).
- **Regras do elenco:**
  - silhueta reconhecível;
  - olhos grandes e expressivos;
  - roupa sem marca nem texto;
  - nada de estereótipo;
  - corpo humano sempre estilizado, nunca realista.

## 4. Etapas de trabalho (cada uma espera o "pode" do Matheus)

**A. Três direções de estilo.** Faça 3 propostas diferentes, cada uma numa prancha com o Tuca, 2 crianças, uma tela de questão e uma ilustração de disciplina. Por exemplo:
- formas bem geométricas;
- traço mais orgânico e macio;
- visual mais "brinquedo" com volume.

Mostre ao Matheus; ele escolhe uma direção ou mistura.

**B. Sistema visual** da direção escolhida, numa página de guia de estilo:
- paleta com nome e 3 tons por cor (base, sombra e luz), com contraste AA para texto;
- tipografia;
- regras de forma: raio dos cantos, espessuras e direção da luz;
- botões e seus estados (normal, tocado, certo, errado, desativado);
- barra de progresso, corações, cartões de unidade e de módulo;
- 20 ícones da interface;
- o nome e o logotipo do app (o nome ainda está em aberto: proponha 3).

**C. Personagens:** as fichas de modelo da seção 3.

**D. Por disciplina** (o prompt de cada plano):
- ilustração "hero" da disciplina, para a home;
- o Tuca com o objeto da disciplina;
- uma ilustração de cabeçalho por módulo, tirada do nome do módulo nas tabelas do plano;
- as figuras das questões (as funções `D.*` do plano);
- uma celebração de fim de módulo.

**E. Animação** (opcional, com "pode"):
- Tuca com idle, piscar, comemorar e "quase!", em Rive (`.riv`) ou Lottie (`.json`);
- o runtime fica salvo no repositório, sem CDN, para funcionar offline.

## 5. Objeto do Tuca e motivo de cada disciplina

| Disciplina | Objeto do Tuca | Motivo gráfico (aparece no cartão, no cabeçalho dos módulos e na celebração) |
| --- | --- | --- |
| Matemática | régua no ombro e blocos coloridos | blocos de montar, números redondos, formas geométricas |
| Língua Portuguesa | lápis grande atrás da orelha | letras de cartão, balões de fala, livro aberto |
| História | chapéu de explorador e lupa | ampulheta, pergaminho, linha do tempo como trilha |
| Geografia | mochila e bússola | rosa dos ventos, mapa dobrado, globo |
| Ciências | jaleco e óculos de laboratório | frasco, folha, lupa, estrelas |
| Arte, Ed. Física e Inglês | pincel, apito, balão "Hi!" | (quando houver plano) |

## 6. Como produzir com IA e chegar a vetor de qualidade

O ChatGPT gera imagem em PNG. Para o app, o resultado final precisa ser **vetor limpo**. Fluxo:

1. **Conceito em PNG** com o gerador de imagem, sempre com o **bloco de estilo-mestre** (abaixo) e a **prancha aprovada** anexada como referência. Assim todas as imagens saem iguais.
2. **Aprovação** do Matheus.
3. **Vetorização:**
   - redesenhe em SVG limpo, à mão ou no Figma/Inkscape a partir do PNG;
   - o rastreamento automático só serve como rascunho, porque deixa nós demais e bordas tortas;
   - use formas simples, poucas camadas e a paleta exata (cores por variável ou classe, não cores soltas).
4. **Otimização:** SVGO, com no máximo ~40 KB por personagem e ~15 KB por figura de questão. Para cenas muito ricas, WebP 2× com até 120 KB.
5. **Teste no app** (seção 7).

### Bloco de estilo-mestre (cole no início de todo prompt de imagem, depois de a direção A ser escolhida e ajustada)
```
Children's educational app illustration, original character design for a Brazilian school learning app
in the spirit of top mobile learning games: bold simple geometric shapes, rounded corners, chunky cute
proportions, big expressive eyes, flat vibrant colors with one darker shade and one small highlight per
color (no gradients, no textures, no black outlines), soft light from top-left, clean vector look,
plain light background, high quality, consistent with the attached style sheet.
Do not copy any existing brand, mascot or character (no owl, no Duolingo assets). No text in the image.
```
(Tradução: ilustração de app educativo infantil, personagem original para um app escolar brasileiro, no espírito dos melhores jogos de aprendizagem para celular: formas geométricas simples e fortes, cantos arredondados, proporções fofas, olhos grandes e expressivos, cores vivas chapadas com um tom de sombra e um brilho pequeno por cor, sem degradê, sem textura e sem contorno preto, luz suave de cima à esquerda, aparência de vetor limpo, fundo claro liso, alta qualidade, igual à prancha de estilo anexada. Não copie marca, mascote ou personagem existente (nada de coruja nem arte do Duolingo). Sem texto na imagem.)

## 7. Regras técnicas para virar app

- **Arquivos:**
  - `assets/ilustracoes/base/` (personagens e interface) e `assets/ilustracoes/<disc>/` (mat, por, his, geo, cie);
  - nomes em minúsculas, sem acento: `tuca-comemorando.svg`, `cie-modulo-agua.svg`.
  - Coloque todos em `FILES` no `sw.js` (suba o `CACHE`), para funcionar offline.
- **Mesma interface de código:**
  - `mascot(mood)` passa a devolver a arte nova do humor pedido;
  - cada `D.funcao(...)` mantém o nome e os parâmetros, só muda o desenho.
  - Figuras fixas podem virar `<img class="dsn" src="assets/...svg" alt="">`. Figuras com números variáveis (relógio, balança, frações, mapa) continuam geradas em SVG no código, no estilo novo.
- **Partes tocáveis** continuam sendo `<button data-v>` HTML por cima da imagem, porque o jogador de teste usa `el.click()`, que não existe em SVG. São no máximo 8 por figura, com pelo menos 44 px no celular.
- **Cabe no celular:** 390×844 sem rolar e sem corte, e cresce no monitor 23" com `var(--z)`.
- **A figura não entrega a resposta:** nada de texto dentro da imagem de uma questão. Quem é daltônico também tem que acertar: não use só vermelho × verde.
- **Peso total:** todas as ilustrações de uma disciplina somam até ~8 MB, porque o app é baixado no celular do aluno.
- **Teste:** `DISC=x ANO=n node testes/jogador.mjs` e revisão dos prints `testes/prints/cel-*` e `pc-*`, com `cortes: 0` e `errors: none`. Mostre os prints ao Matheus antes do merge na `main`.

## 8. Checklist de qualidade de cada ilustração
- [ ] Parece da mesma família das pranchas aprovadas (forma, cor, luz, arredondamento).
- [ ] Reconhecível em 1 segundo no celular, com uma só leitura possível (o "pato" não parece "ganso").
- [ ] Personagem com expressão clara e pose com energia.
- [ ] 3 tons por cor, sem degradê, sem contorno preto, paleta exata.
- [ ] Original: nada do Duolingo, do livro Caderno do Futuro, do GCompris ou de banco de imagens.
- [ ] Diversidade sem estereótipo; corpo humano estilizado.
- [ ] Sem texto que entregue a resposta; não depende só da cor.
- [ ] SVG otimizado dentro do peso; testado no app (PC e celular).

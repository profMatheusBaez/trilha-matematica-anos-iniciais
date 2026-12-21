# Trilhas de aprendizagem · Matemática, Português e Ciências

App de trilhas no estilo Duolingo para o **1º ao 5º ano**, alinhado à BNCC. Ele roda no PC do laboratório (monitor 23", 1920×1080) e no celular, em casa. Funciona sem internet depois da primeira visita (PWA).

**Língua Portuguesa, 1º ano:** 9 módulos, 36 unidades e 180 fases de alfabetização, conforme `docs/PLANO-PORTUGUES.md`. Na página inicial, escolha **Português → 1º ano**. Do 6º ao 9º ano de Português ainda não há trilha.
**Língua Portuguesa, 2º ano:** mais 9 módulos, 36 unidades e 180 fases de ortografia, sílabas, pontuação e sentido das palavras. Escolha **Português → 2º ano**.
**Língua Portuguesa, 3º ao 5º ano:** cada ano tem 9 módulos, 36 unidades e 180 fases, seguindo a ordem e os IDs de `docs/PLANO-PORTUGUES.md`. Escolha o ano na seção **Português**.
**Ciências, 1º e 2º anos:** cada ano tem 9 módulos, 36 unidades e 180 fases, seguindo `docs/PLANO-CIENCIAS.md`. As respostas são desenhos e todos os toques usam botões HTML. Escolha **Ciências** na página inicial.
**Ciências, 3º e 4º anos:** cada ano tem 9 módulos, 36 unidades e 180 fases, seguindo a ordem do plano. As fases incluem classificação, previsão, sequência, conceitos e toque em diagramas.
**Ciências, 5º ano:** 9 módulos, 36 unidades e 180 fases, seguindo `docs/PLANO-CIENCIAS.md`. O módulo de reprodução humana requer revisão do professor antes da publicação.

| Disciplina / ano | Módulos | Unidades | Fases |
| --- | --- | --- | --- |
| Língua Portuguesa · 1º | 9 (letras e vogais; sílabas; famílias; letras especiais; dígrafos; sons nasais; encontros e frases) | 36 | 180 |
| Língua Portuguesa · 2º | 9 (alfabeto; sílabas; sons parecidos; ortografia; sons nasais; encontros; pontuação; substantivo; sentido e ação) | 36 | 180 |
| Língua Portuguesa · 3º, 4º e 5º | 9 por ano, conforme o plano de Português | 36 por ano | 180 por ano |
| Ciências · 1º e 2º | 9 por ano, conforme o plano de Ciências | 36 por ano | 180 por ano |

O texto das novas atividades contém a mesma informação da narração. Figuras são usadas nas escolhas de objetos; letras, sílabas, palavras e números aparecem nas atividades que pedem leitura, escrita por escolha ou contagem. A figura de exame de raio X tem legenda para explicitar seu significado.

**Jogar:** abra `index.html` no navegador ou use o link do GitHub Pages do repositório. No topo da tela inicial, escolha o ano.

## O que tem

| Ano | Módulos | Unidades | Fases |
| --- | --- | --- | --- |
| 1º | 9 (números, comparar, até 100, juntar e tirar, padrões, posição, formas, medidas e tempo, dinheiro/chance/gráficos) | 36 | 180 |
| 2º | 10 (até 1000, compor e decompor, cálculo mental, problemas, grupos iguais, sequências, caminhos, formas, medidas, chance e gráficos) | 40 | 200 |
| 3º | 9 (até 10 000, reta, + e −, ×, ÷ e partes, igualdades, localização e figuras, medidas, chance e gráficos) | 36 | 180 |
| 4º | 9 (até 100 000, + e −, ×, ÷, frações e decimais, regularidades, ângulos/simetria/sólidos, medidas, probabilidade) | 36 | 180 |
| 5º | 8 (números grandes, decimais, frações e %, operações, contagem e proporção, plano cartesiano e figuras, área e volume, probabilidade) | 32 | 160 |

Cada módulo tem **4 unidades × 5 fases = 20 fases** (45 módulos, 180 unidades, 900 fases). Cada unidade tem 5 fases: **Conheça → Faça igual → Varie → Sem ajuda → Desafio** (o Desafio tem a corridinha de kart). Dentro de um módulo, cada unidade abre quando a anterior termina.

- A narração usa a voz pt-BR do próprio aparelho. O botão de alto-falante liga e desliga o som; a seta circular repete a fala.
- **Vidas:** 5 corações por fase. Cada erro tira um; quando acabam, a fase recomeça. No "Conheça" não se perde vida. O professor pode desligar as vidas na tela inicial.
- Não tem cronômetro. A questão errada volta duas telas depois, e a fase só termina quando todas forem acertadas.
- A resposta numérica é corrigida sozinha quando o número de dígitos bate (igual à Corrida Matemática). Nos decimais aparece a tecla de vírgula.
- Para testar tudo, ligue o **Modo professor** no fim da tela inicial.

## Como o código está organizado

- `index.html`: motor (trilha, fila, ciclo de resposta, recompensa, progresso) e os módulos 1 a 5 do 1º ano, que têm mecânicas próprias (ligar frutas, separar em caixas, colar de contas...).
- `conteudo/desenhos.js`: todos os desenhos em SVG (relógio, cédulas e moedas, frações, material dourado, malha, plano cartesiano, gráficos, sólidos, balança, dado...).
- `conteudo/figuras.js`: 149 figuras próprias/reutilizadas para alfabetização (`D.fig`), cartões de sílabas e letras, leitura e balões. Carregado depois dos arquivos antigos e antes de Português; os nomes das funções ficam estáveis para a futura identidade visual.
- `conteudo/por3.js`, `conteudo/por4.js` e `conteudo/por5.js`: trilhas de Português do 3º ao 5º ano, com 36 unidades por ano.
- `conteudo/por1.js`: as 36 unidades de Português, na ordem e com os IDs do plano. Usa `familia()` e o padrão de ortografia do modelo testado, com os tipos existentes `opc` e `conta`.
- `conteudo/por2.js`: as 36 unidades do 2º ano, na ordem e com os IDs do plano.
- `conteudo/comum.js`: geradores reutilizáveis para conceitos, classificação, sequência e escolhas visuais de Ciências.
- `conteudo/cie1.js` e `conteudo/cie2.js`: 36 unidades por ano, com desenhos reutilizáveis em `conteudo/desenhos.js`.
- `conteudo/cie3.js` e `conteudo/cie4.js`: Ciências do 3º e 4º ano, com 36 unidades por ano.
- `conteudo/cie5.js`: Ciências do 5º ano, com 36 unidades e diagramas de órgãos, água e circuito elétrico.
- `conteudo/extra1.js` a `extra5.js`: unidades que completam cada módulo até 4 unidades.
- `conteudo/ano1.js` a `ano5.js`: cada unidade é um registro `U({ ano, id, title, bncc, intro, gen })`. O gerador `gen(nível)` devolve uma questão de teclado (`t:'conta'`) ou de escolha (`t:'opc'`) para os níveis 1 a 4.

O código segue as 6 camadas da Corrida Matemática: dados da trilha → geradores parametrizados → fila (errou, volta) → ciclo de resposta → recompensa desacoplada → progresso. As mecânicas foram inspiradas no GCompris (só ideias, sem código nem artes GPL).

## Testes

```
npm install
npx playwright install chromium
npm test                  # jogador automático: todas as fases no PC e no celular
ANO=3 npm test            # só um ano
node testes/fuzz.mjs      # gera milhares de questões e confere se estão bem formadas
node testes/audio.mjs     # confere fala e informação disponível na tela
node testes/portugues.mjs # IDs, ordem, módulos, figuras e paridade p/s do 1º ano
node testes/portugues2.mjs # mesmas verificações para o 2º ano
node testes/portugues3.mjs # IDs, ordem e questões do 3º ano
node testes/portugues4.mjs # IDs, ordem e questões do 4º ano
node testes/portugues5.mjs # IDs, ordem e questões do 5º ano
DISC=por ANO=1 node testes/jogador.mjs # 180 fases de Português no PC e no celular
DISC=por ANO=2 node testes/jogador.mjs # 180 fases do 2º ano no PC e no celular
DISC=por ANO=3,4,5 node testes/jogador.mjs # três anos no PC e no celular
node testes/ciencias1.mjs # IDs, ordem, questões e narração do 1º ano
node testes/ciencias2.mjs # mesmas verificações para o 2º ano
node testes/ciencias34.mjs # IDs, ordem, questões e narração do 3º e 4º ano
node testes/ciencias5.mjs # mesmas verificações para o 5º ano
DISC=cie ANO=1,2 node testes/jogador.mjs # Ciências no PC e no celular
```

No PowerShell, defina as variáveis antes do comando: `$env:N='200'; node testes/fuzz.mjs` e `$env:DISC='por'; $env:ANO='1'; node testes/jogador.mjs`.

Não foi criada a mecânica `monta`: as atividades usam os botões HTML do motor existente. Escrita à mão e produção livre de texto permanecem atividades mediadas pelo professor. A nova identidade visual será feita em outra etapa.

O jogador automático erra de propósito em algumas fases e salva prints em `testes/prints/`.

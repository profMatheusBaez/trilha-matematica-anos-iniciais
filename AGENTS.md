# Instruções para a IA que assumir este projeto (ChatGPT, Codex, Claude ou outra)

Leia este arquivo inteiro antes de mexer em qualquer coisa. Responda ao professor sempre em **português do Brasil**, curto e conversacional.

## 0. Correções do Matheus que vencem o resto (29/12/2026)
Valem para o 6º ao 9º ano e para qualquer lição nova. Se um plano em `docs/` disser o contrário, siga esta lista e avise.
1. **Uma ideia por lição**, em etapas bem elementares: uma por tela, devagar, como no quadro.
2. **Suponha que o aluno não lembra o básico.** Levante as habilidades da BNCC desde o primeiro ano do assunto até o ano da turma e comece pela revisão.
3. **Explique desenhando**, com uma cor para cada papel. Exemplo: `docs/modelos/licao-fracao.html`.
4. **A fala não vira legenda.** Do 6º ano em diante, `p` tem uma frase curta e `s` pode dizer mais. O motor ainda mostra o `s` como `.legenda` em `showStep()` (`index.html`): corrigir isso antes de publicar o 6º ano.
5. **O desenho que ensina é a maior coisa da tela.** Nada de miniatura.
6. **Sem a corrida de kart do 6º ao 9º ano.** Ele achou o carrinho genérico e mal desenhado.
7. Animação ou interação: escolha por etapa. Interação só quando mexer ajuda a aprender.
8. Código e texto de habilidade saem do documento oficial, nunca da memória.

## 1. O que é
"Duolingo de matemática dos anos iniciais" do professor **Matheus** (GitHub `profMatheusBaez`).
- Alunos do 1º ao 5º ano (6 a 11 anos). O 1º ano **não lê**: toda tela tem narração por voz.
- Usado no laboratório da escola (PC, monitor 23", 1920×1080) e no celular em casa. Tudo tem que funcionar nos dois.
- Site publicado: https://profmatheusbaez.github.io/trilha-matematica-anos-iniciais/ (GitHub Pages, branch `main`, pasta raiz). **Cada push na `main` republica o site.**
- Conteúdo segue a BNCC (códigos EF0xMAyy em cada unidade).

## 2. Método (obrigatório) — veja `skills/trilha-gamificada-escolar/SKILL.md`
- Trilha estilo Duolingo. **Cada módulo = 4 unidades × 5 fases = 20 fases** (pedido do Matheus em 20/12/2026).
- As 5 fases de toda unidade: **Conheça → Faça igual → Varie → Sem ajuda → Desafio** (a ajuda some aos poucos; o Desafio tem a corrida de kart só até o 5º ano).
- **Vidas**: 5 corações por fase; errar perde um; acabou, a fase recomeça. Não perde vida no "Conheça". O professor pode desligar na tela inicial. (Isso substitui a regra antiga "sem vidas" da skill.)
- Com sons e voz; sem timer; sem modal com blur; nunca mostrar "aperte 1 2 3" nas opções.
- Nenhuma fase exige arrastar: tocar e depois tocar no destino.
- Erro: a mesma questão volta mais tarde na fila, com dica.
- Inspiração em mecânicas do GCompris (GPL): **só ideias**, código e arte próprios.
- Estrutura herdada da "Corrida Matemática" do Matheus (mod do SuperTuxKart): config da lição (operação + nível) → gerador paramétrico → fila → ciclo de resposta → recompensa desacoplada.

## 3. Como o código está organizado (sem build, HTML/JS puro)
- `index.html`: motor inteiro (CSS + JS) + 1º ano módulos 1–5 com mecânicas próprias (cmp, dz, rt, mm, som, sub, dez, grp, seq).
- `conteudo/desenhos.js`: desenhos SVG reutilizáveis em `api.D` (relógio, dinheiro, frações, malha, gráficos, sólidos, balança...).
- `conteudo/ano1.js` … `ano5.js`: unidades de cada ano usando o **motor genérico**.
- Português e Ciências: escreva **linhas de dados** nos padrões de `letras.js` (`api.POR`) e `comum.js` (`api.CIE`), não geradores soltos. Exemplo: `['gelo','O gelo é ___.','frio',['quente','seco'],'Frio diz como é o gelo.']`.
- História e Geografia (1º ao 5º prontos): mesmas linhas de dados, com `api.HG.ano(N)` (`hg-comum.js`). Além dos padrões de `comum.js`, há linha do tempo, pares (antes e hoje), achar pela pista, certo ou errado, mapa (`D.mapa`), rosa dos ventos e quadra. Figuras em `epocas.js` (História) e `lugares.js` (Geografia); contornos em `mapas.js`. Item = `'figura:o nome'`. Não retrate pessoas reais, confira todo fato e data, use linguagem respeitosa e não opine sobre governos recentes.
- Figura: só de `api.F` (`D.cie`). Nunca use emoji, figura repetida como enfeite nem figura que não mostre o que o texto diz. Se faltar uma, desenhe em `cenas.js` com os pincéis de `tracos.js` e **olhe o resultado** antes de usar.
- Leia em voz alta uma amostra das frases de cada unidade antes de publicar: concordância, artigo (o/a) e duas respostas possíveis são os erros mais comuns.
- `sw.js`: PWA (offline). Ao adicionar arquivo novo, inclua em `FILES` e suba o número do `CACHE`.
- Progresso no `localStorage` (chave `trilha-mat-1ano-v1`, objeto `P`: done, xp, prof, ano, disc, ultima, semVidas).

### Criar uma unidade nova (motor genérico)
```js
window.TRILHA_CONTEUDO.push(api => {
  const { U, MOD, rnd, pick, shuffle, D } = api;
  const u = U({ ano:3, id:'xyz3', title:'Título curto', bncc:'EF03MA07', color:'#00897b',
    intro:[ { p:'Texto na tela', s:'Frase falada pela voz.', html:D.arranjo(3,4) } ],
    gen(nivel){                     // nivel 1 = Faça igual, 2 = Varie, 3 = Sem ajuda, 4 = Desafio
      const a = rnd(2,9), b = rnd(2,9);
      return { t:'conta', p:'Quanto é?', s:`Quanto é ${a} vezes ${b}?`, eq:`${a} × ${b} = {?}`, ans:a*b,
               ok:'frase de acerto', dica:'frase de ajuda no erro', ajuda:'dica visível no nível 1' };
      // ou múltipla escolha:
      // { t:'opc', pic:'<svg..>', p, s, opts:[{v:'12',h:'12'},{v:'15',h:'15'}], ans:'12', ok, dica, cls:'txt' }
    } });
  MOD(3, 'Módulo X · Nome', [u, /* mais 3 unidades */]);
});
```
- `t:'conta'`: teclado numérico; confere sozinho quando o nº de dígitos digitados = dígitos da resposta. `virgula:true` mostra a tecla vírgula (resposta como `'3,5'`).
- `t:'opc'`: tocar numa opção ou em qualquer elemento `[data-v]` do desenho.
- `p` = texto na tela; `s` = frase falada. Sempre os dois.
- Unidade abre quando a anterior do módulo termina; "Modo professor" libera tudo.

## 4. Testes (rode antes de publicar)
```bash
npm i playwright   # se precisar
node testes/fuzz.mjs                 # gera milhares de questões e confere respostas/opções (N=200 para mais)
ANO=3 node testes/historia.mjs        # confere História (ou geografia.mjs); ANO de 1 a 5
ANO=3 SHOTS=0 node testes/jogador.mjs          # joga todas as fases do 3º ano no PC e no celular
UNID=tab3,div4 DEV=pc node testes/jogador.mjs  # só algumas unidades; prints em testes/prints/
```
O jogador erra de propósito uma vez por unidade para testar a dica e as vidas. Resultado esperado: `errors: none`.
Revise os prints com o checklist de `skills/revisor-pedagogico-fpga-edu/SKILL.md` (nada cortado, nada sobreposto, legível no 23" e no celular).

## 5. Fluxo de trabalho com o Matheus
- Trabalhe na branch `desenvolvimento`; quando estiver testado, faça merge na `main` (publica).
- Ele prefere: testar tudo localmente e publicar em blocos grandes (economiza tempo).
- Mecânica ou animação NOVA: mostre o plano antes e espere o "pode".
- Quando ele corrigir algo numa tela, procure o mesmo problema em todos os módulos e corrija tudo junto.
- Correções que ele já fez: o alto-falante liga/desliga o som (repetir a fala é outro botão); no "ligar um a um" as frutas ficam empilhadas com ligações retas e paralelas.

## 6. Situação em 20/12/2026 e o que falta
- Publicado: 1º ao 5º ano, 45 módulos, **todos com 4 unidades (20 fases)**: 180 unidades, 900 fases, com vidas.
- As unidades que completaram os módulos estão em `conteudo/extra1.js` a `extra5.js` (acrescentadas com `ADD(nºdoMódulo, ...unidades)`).
- **PRÓXIMA TAREFA (pedido do Matheus, 20/12/2026): criar o 6º ao 9º ano**, com 9 módulos × 4 unidades × 5 fases por ano, seguindo **[docs/PLANO-6-AO-9.md](docs/PLANO-6-AO-9.md)** e o detalhamento em **[docs/plano/](docs/plano/)**: primeiro `00-MOTOR-E-CODIGO.md` (código existente e o que copiar), depois `6ano.md` a `9ano.md` (cada unidade com as páginas do Caderno do Futuro, os tipos de exercício e o que cada fase faz). As abas de ano aparecem sozinhas.
- **Página inicial (20/12/2026):** mostra todas as disciplinas (anos iniciais e finais), cada uma com ilustração e botões das séries. A série acende sozinha quando existe um `MOD(ano, nome, unidades, disc)` daquela disciplina. Matemática = `'mat'` (padrão), Português = `'por'`.
- **Português 1º ao 9º:** siga **[docs/PLANO-PORTUGUES.md](docs/PLANO-PORTUGUES.md)** e copie o modelo testado **[docs/modelos/por-modelo.js](docs/modelos/por-modelo.js)**.
- **História e Geografia 1º ao 9º:** siga **[docs/PLANO-HISTORIA.md](docs/PLANO-HISTORIA.md)** e **[docs/PLANO-GEOGRAFIA.md](docs/PLANO-GEOGRAFIA.md)** (9 módulos × 20 fases por ano, `MOD(..., 'his')` e `MOD(..., 'geo')`, IDs terminam em `h`+ano e `g`+ano) e copie os modelos testados **[docs/modelos/his-modelo.js](docs/modelos/his-modelo.js)** e **[docs/modelos/geo-modelo.js](docs/modelos/geo-modelo.js)** (linha do tempo, banco de conceitos, rosa dos ventos, Brasil em quadradinhos, escala). Tudo que o aluno toca deve ser `<button data-v>` HTML (o jogador não consegue clicar em SVG).
- **Identidade visual (pedido do Matheus, 20/12/2026):** antes de redesenhar qualquer coisa, leia **[docs/IDENTIDADE-VISUAL.md](docs/IDENTIDADE-VISUAL.md)** (nível Duolingo, personagens e ilustrações de alta qualidade, sem copiar o Duolingo). Cada plano termina com o prompt da disciplina.
- **Ciências 1º ao 9º:** siga **[docs/PLANO-CIENCIAS.md](docs/PLANO-CIENCIAS.md)** (9 módulos × 20 fases por ano, `MOD(..., 'cie')`, IDs terminam em `c`+ano) e copie o modelo testado **[docs/modelos/cie-modelo.js](docs/modelos/cie-modelo.js)** (vivo/não vivo, `classifica()`, corpo humano e ciclo da água com botões de toque, cálculo de consumo de energia). Módulos de reprodução e sexualidade (5º e 8º) só vão ao ar depois de o Matheus revisar.
- Outros próximos passos: revisão do professor tela a tela; voz gravada; relatório do professor.
- Em aberto: voz gravada x sintetizada; relatório do professor on-line; nome do app e mascote (hoje: Tuca, com Bia e Léo).

## 7. Skills (método do professor)
A pasta `skills/` tem as instruções que o Claude usava neste projeto. Leia como guia de estilo:
- `trilha-gamificada-escolar` — método, estrutura da trilha, regras de interface (a mais importante).
- `revisor-pedagogico-fpga-edu` — checklist de revisão de cada tela.
- `webapp-testing` — testes com Playwright.
- `offline-gamified-webapp` — padrões de app offline com gamificação.

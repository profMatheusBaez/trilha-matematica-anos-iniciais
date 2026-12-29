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
   - Nível 1 = Faça igual (com `ajuda`), 2 = Varie, 3 = Sem ajuda, 4 = Desafio (sem corrida de kart do 6º ao 9º ano, correção de 29/12/2026).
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

## 2. Unidades de cada ano

O detalhamento de cada unidade (páginas do Caderno do Futuro, tipos de exercício, Conheça e níveis N1–N4, com o modelo de código para copiar) está em:
- [6º ano](plano/6ano.md)
- [7º ano](plano/7ano.md)
- [8º ano](plano/8ano.md)
- [9º ano](plano/9ano.md)

Antes de qualquer unidade, leia [00-MOTOR-E-CODIGO.md](plano/00-MOTOR-E-CODIGO.md).

## 3. Ordem de trabalho sugerida

Faça **um ano por vez**: 6º, 7º, 8º e 9º. Para cada ano:

1. Crie os desenhos novos que o ano usa (tabela 4.1 do guia do código). Antes do 7º ano, acrescente a tecla "−" (seção 6.1 do guia).
2. Escreva os 9 módulos do ano, com 36 unidades, **seguindo o arquivo do ano em `docs/plano/`**. Não invente unidade fora do plano; se algo não der certo, explique ao Matheus e proponha a troca.
3. Rode a fuzz, o audio e o jogador do ano, no PC e no celular. Revise os prints.
4. Faça merge na `main` e avise o Matheus com o link: https://profmatheusbaez.github.io/trilha-matematica-anos-iniciais/


---

## 4. Prompt: identidade visual e ilustrações (Matemática, 1º ao 9º ano)

**Antes:** leia [`docs/IDENTIDADE-VISUAL.md`](IDENTIDADE-VISUAL.md). A base comum (etapas A a C: estilo, sistema visual e personagens) tem que estar **aprovada pelo Matheus** antes deste prompt. Os desenhos atuais são genéricos e só dizem **o que** desenhar, não **como**.

### 4.1 Prompt para colar no ChatGPT

> Você é diretor de arte e ilustrador sênior de jogos educativos para celular. Vai criar a parte de **Matemática** da identidade visual do app "trilha" do professor Matheus (alunos do 1º ao 9º ano, escola pública brasileira, celular e laboratório). O nível de qualidade esperado é o do **Duolingo**: personagens com muita personalidade, formas geométricas arredondadas, cores vivas chapadas com um tom de sombra e um brilho, sem contorno preto, movimento e celebração. **Não copie nada do Duolingo** (nem coruja, nem personagens, nem cores da marca), nem do livro didático.
>
> Use o que já foi aprovado: a prancha de estilo, a paleta, o Tuca e a turma de crianças (anexe as imagens aprovadas a cada pedido). A cor da disciplina é **#0097a7 (azul-petróleo)**, ajustada para a paleta nova com 3 tons.
>
> Entregue, nesta ordem, e pare para aprovação do Matheus a cada etapa:
> 1. **Prancha da disciplina:** o Tuca com **régua no ombro e blocos coloridos de montar** em 4 poses (acenando, apontando, comemorando, pensando); o motivo gráfico (blocos de montar, números com cantos arredondados, formas geométricas (círculo, triângulo, cubo)); a ilustração "hero" da disciplina para o cartão da página inicial; e uma tela de questão de exemplo no celular (390×844).
> 2. **Cabeçalhos de módulo:** uma ilustração horizontal (proporção 3:1) para cada módulo de cada ano. os nomes dos módulos estão nos `MOD(...)` de `index.html` e `conteudo/ano1.js`…`ano5.js` (1º–5º) e nas tabelas de `docs/plano/6ano.md`…`9ano.md` (6º–9º). Cada uma mostra o tema do módulo com o Tuca ou uma criança da turma, sem texto.
> 3. **Figuras das questões**, listadas abaixo, em vetor (SVG), cada uma reconhecível em 1 segundo no celular.
> 4. **Celebração de fim de módulo** da disciplina (Tuca e turma comemorando com o motivo gráfico).
>
> Regras: sem texto dentro das imagens; diversidade sem estereótipo; partes que o aluno toca ficam como áreas separadas para virar botões HTML (no máximo 8 por figura); tudo tem que caber e ficar nítido num celular de 390 px de largura; entregue o SVG final limpo e otimizado (até ~15 KB por figura, ~40 KB por personagem ou cena).

### 4.2 Figuras que este plano pede
- **Redesenhar no estilo novo** (mesma função e parâmetros, em `conteudo/desenhos.js`): `D.bolinhas`, `D.arranjo`, `D.grupos`, `D.dourado`, `D.ordens`, `D.armada`, `D.retaN`, `D.relogio`, `D.digital`, `D.calendario`, `D.dinheiro`/`D.reais`/`D.moedaCK` (cédulas e moedas **próprias**, sem copiar o Real), `D.regua`, `D.balanca`, `D.termometro`, `D.fr`/`D.pizza`/`D.barraFr`, `D.malha`, `D.plana`, `D.solido`, `D.plano`, `D.barras`, `D.picto`, `D.tabela`, `D.dado`, `D.saco`.
- **Novos do 6º–9º** (`docs/plano/00-MOTOR-E-CODIGO.md`, seção 4.1): `D.planoZ`, `D.transferidor`, `D.triangulo`, `D.paralelas`, `D.poligonoReg`, `D.circulo`, `D.feixe`, `D.quadradoAB`, `D.setores`, `D.planif`, `D.vistas`, `D.linhas`.
- **Do 1º ano, no `index.html`:** as frutas e os pratos da Bia e do Léo (comparar quantidades), o kart da corrida do Desafio e a pista.
- **Banco de objetos para contar** (`D.objeto`): frutas, brinquedos e bichos com a mesma família de formas, todos fáceis de contar quando estão juntos.

### 4.3 Cuidados próprios de Matemática
Figuras de medida têm que ser **exatas** (ponteiro do relógio no lugar certo, régua com escala real, fração com partes iguais). Na Matemática a beleza nunca pode atrapalhar a contagem: objetos para contar ficam separados, sem sobreposição.

### 4.4 Prompts de imagem (em inglês, para o gerador de imagens)
Comece cada um com o **bloco de estilo-mestre** de `IDENTIDADE-VISUAL.md` (seção 6) e anexe a prancha aprovada.
- **Hero da disciplina:** `Tuca the mascot building a tower of colorful rounded number blocks, a ruler on its shoulder, floating friendly geometric shapes (circle, triangle, cube) around, two diverse Brazilian kids cheering. Wide format, plain light background, no text.`
- **Amostras para a prancha:**
1. `a set of 10 countable fruits (apple, banana, orange, grape bunch, strawberry, pear, watermelon slice, pineapple, mango, cashew fruit), each isolated, same size, front view`
2. `an analog clock face for children, numbers 1–12, clear hour and minute hands, no brand`
3. `a balance scale toy with two plates, friendly look, empty plates`
4. `a small go-kart race scene with Tuca driving, simple track, celebration flags (no text)`

Cada imagem aprovada é redesenhada em SVG limpo (veja `IDENTIDADE-VISUAL.md`, seção 6), entra em `assets/ilustracoes/mat/` e é ligada à mesma função `D.*` de hoje, sem mudar os parâmetros. Depois, rode `DISC=mat ANO=n node testes/jogador.mjs` e mostre os prints do celular ao Matheus.

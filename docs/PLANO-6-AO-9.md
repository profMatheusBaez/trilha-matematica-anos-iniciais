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

# Guia do código para criar o 6º ao 9º ano

Leia este arquivo **antes** de escrever qualquer unidade. Ele descreve o código que **já existe**. Não crie motor novo, não troque o formato das questões e não mude a estrutura de arquivos. Tudo o que o 6º ao 9º ano precisa cabe no motor genérico `U()`. As únicas mudanças no motor permitidas estão na seção 6.

Arquivos de plano:
- `00-MOTOR-E-CODIGO.md` (este): como o código funciona e o que copiar.
- `6ano.md`, `7ano.md`, `8ano.md`, `9ano.md`: cada unidade, com as páginas do livro, os tipos de exercício e o que cada fase faz.

---

## 1. Onde fica cada coisa

| Arquivo | O que tem |
| --- | --- |
| `index.html` | Motor, telas, sons, vidas, tela cheia, 1º ano M1–M5. Não mexa fora do que a seção 6 manda. |
| `index.html` linha ~1627 | `function U(sp)`: cria uma unidade de 5 fases. |
| `index.html` linha ~1636 | `function MOD(ano, nome, unidades, disc)`: registra um módulo; `disc` = disciplina (`'mat'` padrão, `'por'` Português...). |
| `index.html` linha ~1637 | `GEN.G`: chama o seu `gen`, evita questão repetida e **valida** a resposta (erro no console se `ans` for inválido). |
| `index.html` linha ~1650 | `RENDER.G`: desenha a questão (`conta` = teclado; `opc` = botões). |
| `index.html` linha ~1031 | `function pad(virg)`: teclado numérico. |
| `index.html` linha ~1092 | `function keyIn(k)`: digitação e correção automática. |
| `index.html` linha ~1716 | `const API = {...}`: o que o seu arquivo recebe (`U, MOD, MODULES, rnd, pick, shuffle, ...`). |
| `conteudo/desenhos.js` | `api.D`: todos os desenhos SVG (lista na seção 4). |
| `conteudo/ano1.js` … `ano5.js` | Unidades de cada ano, com `MOD(...)`. |
| `conteudo/extra1.js` … `extra5.js` | Unidades extras, adicionadas aos módulos com `ADD(k, ...)`. |
| `sw.js` | Cache offline. Lista `FILES` e versão `CACHE`. |
| `testes/jogador.mjs`, `testes/fuzz.mjs`, `testes/audio.mjs` | Testes automáticos (seção 7). |

## 2. Esqueleto de um arquivo de ano (copie exatamente)

Crie `conteudo/ano6.js` (e depois `ano7.js`, `ano8.js`, `ano9.js`):

```js
/* =====================================================================
   6º ANO · 9 módulos × 4 unidades (BNCC EF06MA01 a EF06MA34)
   Plano: docs/plano/6ano.md
   ===================================================================== */
window.TRILHA_CONTEUDO.push(api => {
  const { U, MOD, rnd, pick, shuffle, D } = api;
  const ano = 6;
  const O = (v, h, a) => ({ v, h, a });                           // opção de botão
  const fmt = n => n.toLocaleString('pt-BR');                       // 12345 → "12.345"
  const dec = (n, k=1) => n.toFixed(k).replace('.', ',');           // 2.5 → "2,5"
  const decS = n => String(+n.toFixed(3)).replace('.', ',');        // sem zeros sobrando
  const mdc = (a,b) => b ? mdc(b, a%b) : a;
  const mmc = (a,b) => a/mdc(a,b)*b;
  // 3 alternativas sem repetir e sem negativos (copiado de ano5.js:13)
  const tres = (ans, alts) => { const s = new Set([ans]); for (const a of shuffle(alts)) if (s.size<3 && a!==ans && a>=0) s.add(a); let k=2; while (s.size<3) s.add(ans+k++); return shuffle([...s]); };
  const NOMES = ['Bia','Léo','Ana','Davi','Lia','Caio','Nina','Théo','Rafa','Malu'];

  /* ---------- Módulo 1 · ... ---------- */
  const snd6 = U({ ano, id:'snd6', title:'...', bncc:'EF06MA01', color:'#1565c0', intro:[...], gen(l){ ... } });
  // ... mais 3 unidades
  MOD(ano, 'Módulo 1 · Sistema de numeração e naturais', [snd6, ret6, ope6, pot6]);
  // ... Módulos 2 a 9
});
```

Regras do esqueleto:
- O nome do módulo **tem que** começar com `Módulo N · ` (com o ponto do meio). O `ADD` dos extras procura por isso.
- Cada `MOD` recebe **exatamente 4 unidades**. Coloque as 4 no mesmo arquivo; não use `extraN.js` para o 6º–9º.
- Ordem das unidades no array = ordem em que abrem na trilha (cada uma abre quando a anterior termina).
- `color` muda por módulo. Use cores escuras o bastante para texto branco (`#1565c0`, `#2e7d32`, `#ef6c00`, `#6a1b9a`, `#c2185b`, `#00838f`, `#5d4037`, `#3949ab`, `#558b2f`).

## 3. A unidade: `U({...})`

```js
const id6 = U({
  ano, id:'id6', title:'Título curto', bncc:'EF06MA03', color:'#3949ab',
  q:[4,5,6,6],            // opcional: nº de questões por nível (padrão [4,5,6,6])
  intro:[ passo, passo, passo ],   // o Conheça
  gen(l){ return questao; }        // l = 1..4
});
```

O motor monta sozinho as 5 fases:

| Fase | Quem faz | Nível `l` | Detalhe do motor |
| --- | --- | --- | --- |
| Conheça | `intro` | — | Passos com seta → e depois 2 questões guiadas de `gen(1)`. Não perde vida. |
| Faça igual | `gen(1)` | 1 | `ajuda` aparece na tela. Mão fantasma se a questão tiver `mao`. |
| Varie | `gen(2)` | 2 | `ajuda` só aparece quando a questão errada volta. |
| Sem ajuda | `gen(3)` | 3 | Idem. |
| Desafio | `gen(4)` | 4 | Corrida de kart até o 5º ano. Do 6º ao 9º ano, sem kart (correção do Matheus, 29/12/2026). |

Erro: perde 1 coração (são 5) e a questão volta no fim da fila com `ajuda`.

### 3.1 Passo do Conheça

```js
{ p:'Título que aparece na tela (frase curta e completa)',
  s:'Fala. Tudo o que é dito aqui TEM que estar em p ou no desenho.',
  html:`${D.barraFr(1,2)}<div class="eqbig">1/2 = 2/4</div>` }
```
- 2 a 4 passos. O texto de `s` aparece também como legenda (`.legenda`), mas **não confie nela**: os números e nomes importantes vão no `p` ou dentro do desenho.
- Comece numa situação do dia a dia (compra, receita, temperatura, mapa) e termine com o nome técnico.
- `html` pode ser uma função `st => '...'`.

### 3.2 Questão de conta (teclado)

```js
{ t:'conta',
  p:'Quanto é 3⁴?',                  // texto da tela, completo
  s:'Quanto é 3 elevado a 4?',        // fala
  pic:D.algumDesenho(...),            // opcional
  eq:'3<sup>4</sup> = {?}',           // {?} vira a caixa onde o número aparece
  ans:81,                             // número natural, ou texto '3,5' com virgula:true
  virgula:true,                       // opcional: mostra a tecla vírgula
  ok:'3 × 3 × 3 × 3 = 81.',           // aparece no acerto
  dica:'Multiplique o 3 por ele mesmo 4 vezes.',  // aparece no erro (pode ser função v => '...')
  ajuda:'3 × 3 × 3 × 3' }             // no N1 e quando a questão volta
```
- O teclado corrige **sozinho** quando o aluno digita o mesmo número de caracteres de `ans`. Por isso `ans` deve ter tamanho fixo e não ambíguo.
- `GEN.G` aceita só `/^\d+(,\d+)?$/`: natural ou decimal com vírgula. **Negativo não passa** até você fazer a seção 6.1.
- Decimal: `ans:'2,5'` (texto) e `virgula:true`. Nunca `ans:2.5`.
- Fração como resposta: peça só o numerador ou só o denominador (`eq:\`${D.fr(3,4)} = ${D.fr('{?}',8)}\``). Exemplo pronto: `fra5` N1 em `conteudo/ano5.js:46`.
- Se `eq` for longo, o motor reduz a fonte (`.eq.longo` / `.longo2`). Mesmo assim, mantenha até ~24 caracteres.

### 3.3 Questão de escolha (botões)

```js
{ t:'opc',
  p:'Qual fração é a maior?', s:'Qual é a maior: 3 sobre 8 ou 5 sobre 8?',
  pic:'...',                                   // opcional
  opts:[ O('3', D.fr(3,8)), O('5', D.fr(5,8)) ],   // v = valor, h = HTML do botão, a = texto para leitor de tela
  ans:'5',                                     // igual a um dos v (como texto)
  cls:'txt',                                   // aparência dos botões (abaixo)
  ok:'...', dica:'...' }
```
- `cls`: `txt` (texto ou expressão curta), `mini` (letras A, B, C), `cenas` (desenhos SVG grandes), `grandes`, `fila` (5 numa linha).
- 2 a 4 opções. O motor tira opções repetidas. Se `ans` não estiver em `opts` (nem em um `[data-v]` do `pic`), dá erro no console e o fuzz acusa.
- Toque na figura: qualquer elemento do `pic` com `data-v="..."` vira resposta (ex.: `D.calendario(m, a, [], true)`, `D.dinheiro(v, true)`; modelo de linha de objetos tocáveis em `conteudo/extra1.js:94`).
- **Verdadeiro ou falso** (muito usado nos livros): `opts:[O('V','Verdadeiro'),O('F','Falso')], cls:'txt'`.
- **Associe** (livros): vire uma questão por item: mostre o item e 3 opções da coluna da direita.
- **Complete com > < =**: `opts:['>','<','='].map(x=>O(x,x)), cls:'txt'`. Para `<` e `>` no HTML, use `&lt;` e `&gt;` em `h` e mantenha `v` como `'<'` / `'>'`.

### 3.4 Como converter os tipos de exercício do livro

| No livro | No app |
| --- | --- |
| "Calcule", "Efetue", "Determine o valor", "Resolva" com resposta natural/decimal | `conta` |
| Mesma coisa com resposta negativa | `opc` com 3 opções (o certo, o sinal trocado, um erro comum) **ou** `conta` com a tecla − (seção 6.1) |
| "Complete a sentença / a tabela / a sequência" | `conta` com `{?}` no lugar da lacuna; tabela com `D.tabela` e `?` numa célula |
| "Assinale com X", "Assinale a alternativa" | `opc` |
| "Escreva V ou F" | `opc` V/F |
| "Associe as colunas" | `opc`, um item por questão |
| "Classifique (simples/composta, P/I, Q/I, monômio/binômio...)" | `opc` com as classes como botões |
| "Escreva como se lê" | `opc` com 3 leituras (uma certa) |
| "Represente na reta / no plano" | `opc` com `D.retaN` ou `D.plano` e letras A, B, C nos pontos; ou tocar no ponto |
| "Problemas" (texto longo) | 1 frase curta no `p`, números sorteados, `conta`; a armação (x + 20 = 37) vira `ajuda` |
| "Desenhe", "Construa o gráfico", "Trace" | Não dá para desenhar: vire `opc` "Qual desenho/gráfico está certo?" com 3 desenhos (`cls:'cenas'`) |
| Exercício de passo a passo (divisões sucessivas, Bhaskara, fatoração) | Quebre em telas: cada nível pede **um** passo (ex.: N1 calcula Δ, N2 a soma, N3 as raízes) |

**Direitos autorais:** use do livro o **tipo** de exercício e a faixa dos números. Nunca copie o enunciado, as figuras nem os nomes. Sorteie números com `rnd`.

## 4. Desenhos que já existem (`api.D`, em `conteudo/desenhos.js`)

| Função | Desenha | Uso no 6º–9º |
| --- | --- | --- |
| `D.arranjo(r,c,cor)` | r × c bolinhas | Multiplicação, princípio multiplicativo |
| `D.grupos(k,n,cor)` | k grupos de n | Divisão, mdc |
| `D.bolinhas(n,cor)` | n bolinhas em linhas de 10 | Contagem |
| `D.dourado(n)` | Material dourado | Valor posicional |
| `D.ordens(n,k,oculto)` | Quadro de ordens U D C UM DM CM | Sistema decimal (até centena de milhar; para milhões, ampliar `ORD`) |
| `D.pizza(n,d,cor,tam)` | Círculo em d partes, n pintadas | Frações, setores |
| `D.barraFr(n,d,cor,w)` | Barra em d partes, n pintadas | Frações equivalentes, comparação |
| `D.fr(n,d)` | Fração empilhada (HTML) | Em `p`, `eq` e opções; `D.fr('{?}',8)` funciona |
| `D.relogio(h,m)`, `D.digital(h,m)` | Relógios | Tempo |
| `D.calendario(mes,ano,marca,tocar)` | Calendário | — |
| `D.termometro(t)` | Termômetro de −10 a 40 °C | **Inteiros negativos** (7º) |
| `D.dinheiro(vals,tocar)`, `D.reais(v)`, `D.reaisFala(v)` | Notas e moedas; texto "R$ 2,50" e fala | Porcentagem, juros, problemas |
| `D.regua(cm,max,cor)` | Régua | Medidas |
| `D.balanca(esq,dir,pende)` | Balança de pratos | **Equações** (6º `igu6`, 7º `eq17`) |
| `D.plana(nome,cor,tam)` | circulo, quadrado, retangulo, triangulo, pentagono, hexagono, losango… | Polígonos |
| `D.solido(nome,tam)` | cubo, paralelepipedo, esfera, cilindro, cone, piramide | Sólidos |
| `D.objeto(nome,tam)` | bola, lata, caixa, dado, casquinha, chapeu | — |
| `D.malha(cols,rows,cel,opts)` | Malha quadriculada com células pintadas | Área, perímetro, simetria, ampliação |
| `D.plano(max,pts)` | Plano cartesiano 1º quadrante, pontos `{x,y,rot,cor}` | 6º `car6` |
| `D.barras(dados,opts)` | Gráfico de colunas `[[rótulo,valor],...]` | Estatística |
| `D.tabela(cab,linhas)` | Tabela HTML | Tabelas, sequências, funções |
| `D.picto(dados,icone,vale)` | Pictograma | Estatística |
| `D.saco(bolas)`, `D.dado(n)`, `D.moedaCK(lado)` | Saco de bolinhas, dado, moeda | Probabilidade |
| `D.retaN(ini,passo,n,k,rot,fmt)` | Reta numérica de `ini` com `n` passos; `k` = posição da seta "?" | Funciona com `ini` negativo: **reta dos inteiros** |
| `D.armada(nums,op)` | Conta armada vertical | Operações |

Helpers locais que já existem e podem ser **copiados** para o seu arquivo:
- `angS(g)`: desenha um ângulo de g graus (`conteudo/extra5.js:86`).
- `cubos(a,b,c)`: bloco de cubinhos a × b × c (`conteudo/ano5.js:187`).
- `ext(n)`: número por extenso até 999.999 (`conteudo/extra5.js:16-19`). Para milhões, acrescente uma camada igual.

### 4.1 Desenhos novos que o plano pede (crie em `desenhos.js`, SVG próprio)

Faça cada um **uma vez**, com esta assinatura, e reaproveite em todos os anos. Largura sempre `min(96%, calc(Wpx*var(--z)))` para caber no celular.

| Função nova | Desenha | Usada em |
| --- | --- | --- |
| `D.planoZ(min,max,pts)` | Plano cartesiano com os 4 quadrantes, de `min` a `max` nos dois eixos; pontos `{x,y,rot,cor}`; opção `reta:[a,b]` para traçar y = ax + b | 7º `cpl7`, 8º `eq18`, 9º `afi9`, `dis9`, `pmd9` |
| `D.transferidor(g, opts)` | Meio transferidor 0–180 com um ângulo de g graus marcado | 6º `ang6` |
| `D.triangulo(lados, angulos, opts)` | Triângulo com rótulos nos lados (`['5 cm','x','4 cm']`) e nos ângulos (`['60°','x','?']`); `opts.tipo`: 'qualquer', 'isosceles', 'equilatero', 'retangulo' | 7º `tri7`, `ain7`; 8º `cgr8`, `ang8`; 9º `pit9`, `rmt9` |
| `D.paralelas(g, marca)` | Duas retas paralelas r // s cortadas por uma transversal com ângulo g; `marca` = lista de posições (1–8) com rótulo `x` ou valor | 7º `ang7`, 8º `ain8` |
| `D.poligonoReg(n, opts)` | Polígono regular de n lados, com opção de mostrar diagonais, ângulo interno, ângulo central ou circunferência circunscrita | 6º `pol6`; 7º `pre7`; 8º `pol8`, `ain8`; 9º `pir9` |
| `D.circulo(r, opts)` | Circunferência com raio, diâmetro, corda ou arco destacados e rótulos | 7º `cir7`; 8º `are8`; 9º `ain9`, `cir9` |
| `D.feixe(a,b,c,d)` | Três paralelas cortadas por duas transversais, com os 4 segmentos rotulados (um deles `x`) | 9º `tal9` |
| `D.quadradoAB(a,b)` | Quadrado de lado a + b dividido em a², ab, ab, b² (produtos notáveis) | 8º `pnt8`; 9º `fat9` |
| `D.setores(dados)` | Gráfico de setores com rótulos e % | 6º `gra6`; 7º `gra7` |
| `D.planif(nome, certo)` | Planificação de cubo, prisma, pirâmide ou cilindro (com variações erradas quando `certo=false`) | 6º `vis6`; 7º `vol7` |
| `D.vistas(blocos)` | Pilha de cubinhos e suas vistas frontal, lateral e de cima | 6º `vis6`; 9º `vis9` |
| `D.linhas(series, opts)` | Gráfico de linhas (já existe um em `lin5`, extra5.js:112: mova para `D`) | 8º `gra8`; 9º `gra9`, `fun9` |

Não use imagens de fora, emoji como figura principal, nem arte do livro.

## 5. Modelos prontos para copiar

Antes de escrever uma unidade, abra o modelo indicado no plano do ano. Os mais usados:

| Precisa de… | Copie de |
| --- | --- |
| Conta simples com `ajuda` no N1 | `pct5` (`conteudo/ano5.js:59`) |
| Fração equivalente com `D.fr('{?}',d)` | `fra5` N1 (`conteudo/ano5.js:46`) |
| Comparar frações (opc com `D.fr` nos botões) | `fra5` N3 |
| Opção de texto com 3 alternativas | `fra5` N4 (`umDe`, `cls:'txt'`) |
| Plano cartesiano | `car5` (`conteudo/ano5.js:135`) |
| Ângulos | `ang5` (`conteudo/extra5.js:88`) |
| Decimais com vírgula | `opd5` (`ano5.js:74`), `x105` (`extra5.js:47`) |
| Fração na reta | `fre5` (`extra5.js:58`) |
| Problema com dinheiro | `tro4` (`extra4.js:116`), `din5` (`extra5.js:41`) |
| Proporção / receita | `rec5` (`extra5.js:78`), `prp5` (`ano5.js:120`) |
| Igualdade e valor que falta | `equ5` (`ano5.js:111`), `eqd4` (`extra4.js:95`) |
| Volume com cubinhos | `vol5` (`ano5.js:189`) |
| Área e perímetro na malha | `arp5` (`ano5.js:178`), `are4` (`ano4.js:218`) |
| Probabilidade | `prb5` (`ano5.js:199`) |
| Gráfico e tabela | `gra5` (`ano5.js:208`), `dpl4` (`extra4.js:132`) |
| Número por extenso | `ext5` (`extra5.js:21`) |
| Reta numerada | `ord5` (`extra5.js:27`) |
| Polígonos | `pol5` (`ano5.js:146`) |
| Medidas e conversões | `cnv5` (`ano5.js:168`) |

## 6. Mudanças no motor permitidas (e só estas)

### 6.1 Tecla de menos (necessária no 7º ao 9º)

Hoje só existe a tecla vírgula. Faça a tecla "−" do mesmo jeito:

1. `index.html`, `function pad(virg)` (linha ~1031): passe a receber `pad(virg, menos)` e, quando `menos`, troque o `<span></span>` vazio (ou acrescente uma linha) por `<button data-k="-" aria-label="menos">−</button>`.
2. Onde o teclado é montado (`$('panel').innerHTML = pad(L.cur && L.cur.virgula)`, linha ~1039): passe também `L.cur && L.cur.menos`.
3. `function keyIn(k)` (linha ~1092): aceite `k==='-'` só se `q.menos` e se ainda não houver nada digitado (`t.v===''`). O tamanho de `ans` já inclui o "-", então a correção automática continua funcionando.
4. Evento de teclado (`keydown`, linha ~1701): `if (e.key==='-') return keyIn('-');`.
5. `GEN.G` (linha ~1642): troque o regex por `/^-?\d+(,\d+)?$/`.
6. `testes/jogador.mjs` e `testes/fuzz.mjs`: onde a resposta é digitada, clique em `[data-k="-"]` quando `ans` começar com "-"; ajuste o mesmo regex.
7. Na questão: `{ t:'conta', ans:'-7', menos:true, ... }` (resposta negativa sempre como **texto**).

Problema conhecido: se `ans` for `-7`, o aluno que digita `7` erra logo no 2º caractere? Não: `7` tem 1 caractere e `-7` tem 2; o motor só corrige ao chegar a 2. Por isso o aluno que esquecer o sinal verá a caixa esperando mais um dígito. Escreva na `dica`: "Não esqueça o sinal".

### 6.2 Nada mais

Não mude `localStorage` (`trilha-mat-1ano-v1`), vidas, kart, `fitScene`, tela cheia nem a home. Se achar que precisa, pergunte ao Matheus.

## 7. Testes antes de publicar (obrigatório)

```bash
npx serve -l 8080 . &                  # ou python3 -m http.server 8080
N=200 node testes/fuzz.mjs             # gera 200 questões por nível de cada unidade: tem que dar "sem problemas"
ANO=6 node testes/jogador.mjs          # joga todas as fases no PC e no celular (ANOS padrão = 1..5, por isso passe ANO=6): errors none
ANO=6 DEV=cel node testes/jogador.mjs   # só celular; o jogador já mede cortes (LAYOUT liga por padrão): cortes: 0
node testes/audio.mjs                  # compara fala × tela: corrija o que for real
```
Depois:
1. Abra os prints em `testes/prints/` (PC e celular) e confira se cada tela se entende **sem som**.
2. `sw.js`: acrescente `conteudo/ano6.js` em `FILES` e aumente `CACHE` (`'trilha-v5'` → `'trilha-v6'`).
3. `index.html`: `<script src="conteudo/ano6.js"></script>` depois de `extra5.js` (linha ~388).
4. `README.md`: acrescente a linha do ano na tabela de unidades.
5. Commit na branch `desenvolvimento`, merge na `main`, push. O GitHub Pages publica sozinho.

## 8. Checklist de cada unidade (confira antes do commit)

- [ ] 4 níveis diferentes de verdade: N1 com `ajuda`, N4 mais difícil (é a corrida).
- [ ] `p` tem toda a informação de `s` (número, nome do objeto, operação). Teste: tape os ouvidos.
- [ ] Nenhuma resposta ambígua: só uma opção certa; `ans` com tamanho fixo.
- [ ] Números sorteados dentro da faixa do plano; sem resposta negativa em `conta` sem `menos:true`; sem decimal infinito.
- [ ] `dica` explica o caminho, não só "tente de novo".
- [ ] Termo técnico com sentido simples entre parênteses na primeira vez: "expoente (quantas vezes multiplica)".
- [ ] Cabe no celular (390×844) sem rolar.
- [ ] Nada copiado do livro.

# Gamification Reference

## Game state object

```js
const G = {
  // identity
  playerId: null,
  contentId: null,      // text, quiz, level, etc.

  // content
  items: [],            // lines, questions, challenges
  cur: 0,               // current index

  // health
  hearts: 5,            // current hearts (lives)
  maxHearts: 5,

  // scoring
  xp: 0,                // session XP
  errors: 0,            // total errors this session
  correctItems: 0,      // items completed without error
  itemErrors: 0,        // errors on current item (resets each item)

  // timing
  startTime: null,      // session start ms
  itemStart: null,      // current item start ms

  // typing specific
  correctChars: 0,
  totalChars: 0,
};
```

## XP formulas

```js
// Per-item XP (degrades with errors, floored at minimum)
const xpItem = Math.max(5, 20 - G.itemErrors * 4);
// 0 errors → 20 XP
// 1 error  → 16 XP
// 2 errors → 12 XP
// 3 errors →  8 XP
// 4+ errors → 5 XP (floor)

// Session bonus XP
const perfectBonus = G.errors === 0 ? 50 : 0;
const speedBonus   = wpm > 60 ? 20 : wpm > 40 ? 10 : 0;
const totalXP = G.xp + perfectBonus + speedBonus;

// Penalize on game over
const gameOverXP = Math.floor(G.xp * 0.5);
```

## WPM calculation

```js
// Standard: 1 word = 5 characters
function calcWPM(chars, startTimeMs) {
  const minutes = (Date.now() - startTimeMs) / 60000;
  return minutes > 0 ? Math.round((chars / 5) / minutes) : 0;
}

// Live WPM from word count in typed text
function liveWPM(typedText, lineStartMs) {
  const minutes = (Date.now() - lineStartMs) / 60000;
  if (minutes < 0.01) return 0;
  const words = typedText.trim().split(/\s+/).filter(Boolean).length;
  return Math.round(words / minutes);
}
```

## Accuracy calculation

```js
// Per-line accuracy (live)
function liveAccuracy(typed, target) {
  if (!typed.length) return null;
  let correct = 0;
  for (let i = 0; i < Math.min(typed.length, target.length); i++)
    if (typed[i] === target[i]) correct++;
  return Math.round((correct / Math.max(typed.length, target.length)) * 100);
}

// Session accuracy
function sessionAccuracy(correctChars, totalChars) {
  return totalChars > 0 ? Math.round((correctChars / totalChars) * 100) : 0;
}
```

## Hearts (lives) UI

```js
function renderHearts(containerId, current, max = 5) {
  const d = document.getElementById(containerId);
  d.innerHTML = '';
  for (let i = 0; i < max; i++) {
    const s = document.createElement('span');
    s.className = 'heart' + (i >= current ? ' empty' : '');
    s.textContent = '♥';
    d.appendChild(s);
  }
}
```

```css
.heart       { font-size: 20px; transition: all .2s; color: #ff4b4b; }
.heart.empty { filter: grayscale(1); opacity: .3; }
```

## Progress bar

```js
function updateProgress(cur, total, barId) {
  const pct = total > 1 ? (cur / (total - 1)) * 100 : cur > 0 ? 100 : 0;
  document.getElementById(barId).style.width = pct + '%';
}
```

```css
.progress-bg   { height: 14px; background: #f0efeb; border-radius: 999px; overflow: hidden; border: 1px solid #e5e5e0; }
.progress-fill { height: 100%; background: linear-gradient(90deg, #58cc02, #84e800); border-radius: 999px; transition: width .4s ease; }
```

## Progress dots

```js
function renderDots(containerId, total, cur) {
  const d = document.getElementById(containerId);
  d.innerHTML = '';
  for (let i = 0; i < total; i++) {
    const dot = document.createElement('div');
    dot.className = 'dot' + (i < cur ? ' done' : i === cur ? ' cur' : '');
    d.appendChild(dot);
  }
}
```

```css
.dot      { width: 9px; height: 9px; border-radius: 50%; background: #d0d0c8; transition: all .3s; }
.dot.done { background: #58cc02; }
.dot.cur  { background: #1cb0f6; transform: scale(1.4); }
.dot.err  { background: #ff4b4b; }
```

## Typing game engine (line-by-line)

```js
function startLine() {
  const target = G.items[G.cur];
  renderCharDisplay(target, '');
  const inp = document.getElementById('typing-input');
  inp.value = ''; inp.className = ''; inp.disabled = false; inp.focus();
  G.itemErrors = 0; G.itemStart = Date.now();
  inp.oninput   = () => onType(target);
  inp.onkeydown = e => { if (e.key === 'Enter') { e.preventDefault(); submitLine(); } };
}

function onType(target) {
  const typed = document.getElementById('typing-input').value;
  renderCharDisplay(target, typed);
  document.getElementById('ls-wpm').textContent = liveWPM(typed, G.itemStart) || '—';
  const acc = liveAccuracy(typed, target);
  document.getElementById('ls-acc').textContent = acc !== null ? acc + '%' : '—';
}

function submitLine() {
  const target = G.items[G.cur];
  const typed  = document.getElementById('typing-input').value;

  if (normalize(typed) === normalize(target)) {
    // ✓ Correct
    const xp = Math.max(5, 20 - G.itemErrors * 4);
    G.xp += xp; G.correctChars += target.length; G.totalChars += target.length;
    showFeedback('correct', `Correto! +${xp} XP`);
    const inp = document.getElementById('typing-input');
    inp.classList.add('ok'); inp.disabled = true;
    document.getElementById('btn-check').textContent = 'Próxima →';
    document.getElementById('btn-check').onclick = advanceLine;
    if (G.cur === G.items.length - 1) setTimeout(finishSession, 700);
  } else {
    // ✗ Wrong
    G.itemErrors++; G.errors++;
    G.hearts = Math.max(0, G.hearts - 1); G.totalChars += target.length;
    renderHearts('game-hearts', G.hearts);
    showFeedback('wrong', `Incorreto! Esperado: <code>${esc(target)}</code>`);
    const inp = document.getElementById('typing-input');
    inp.classList.add('err'); setTimeout(() => inp.classList.remove('err'), 500);
    if (G.hearts === 0) setTimeout(gameOver, 600);
  }
}

function advanceLine() {
  if (G.cur < G.items.length - 1) { G.cur++; startLine(); }
  else finishSession();
}

function showFeedback(type, html) {
  const fb = document.getElementById('feedback');
  fb.className = 'feedback show ' + type;
  fb.innerHTML = (type === 'correct' ? '✓ ' : '✗ ') + html;
}

function normalize(s) { return s.trim().replace(/\s+/g,' ').toLowerCase(); }
```

## Char display rendering

```js
function renderCharDisplay(target, typed) {
  let html = '';
  for (let i = 0; i < target.length; i++) {
    const ch = target[i] === ' ' ? '&nbsp;' : esc(target[i]);
    if (i < typed.length)
      html += `<span class="ch ${typed[i] === target[i] ? 'correct' : 'wrong'}">${ch}</span>`;
    else if (i === typed.length)
      html += `<span class="ch cursor pending">${ch}</span>`;
    else
      html += `<span class="ch pending">${ch}</span>`;
  }
  // Extra typed chars shown as wrong
  for (let i = target.length; i < typed.length; i++)
    html += `<span class="ch wrong">${typed[i]===' '?'&nbsp;':esc(typed[i])}</span>`;
  document.getElementById('char-display').innerHTML = html;
}
```

```css
#char-display { font-family: 'JetBrains Mono', monospace; font-size: 18px; line-height: 1.9; word-break: break-all; }
.ch           { display: inline; position: relative; }
.ch.correct   { color: #58cc02; }
.ch.wrong     { color: #ff4b4b; text-decoration: underline wavy #ff4b4b; }
.ch.pending   { color: #a0a090; }
.ch.cursor::after {
  content: ''; position: absolute; left: 0; top: 4px; bottom: 4px;
  width: 2px; background: #1a1a16; border-radius: 1px;
  animation: blink .9s infinite;
}
@keyframes blink { 0%,49%{opacity:1} 50%,100%{opacity:0} }
```

## Result screen data

```js
async function finishSession() {
  const elapsed = (Date.now() - G.startTime) / 60000;
  const allChars = G.items.join(' ').length;
  const wpm = calcWPM(allChars, G.startTime);
  const acc = sessionAccuracy(G.correctChars, allChars);

  // Save to DB
  await dbAdd('sessoes', {
    alunoId: G.playerId, textoId: G.contentId,
    xp: G.xp, wpm, acc, errors: G.errors,
    linhas: G.items.length, linhasConcluidas: G.cur,
    data: new Date().toISOString()
  });

  // Show results
  showResult({
    icon: G.errors === 0 ? '🏆' : G.errors < 5 ? '⭐' : '✅',
    title: G.errors === 0 ? 'Perfeito!' : 'Concluído!',
    xp: G.xp, acc, wpm, errors: G.errors
  });
}
```

## Floating XP pop animation

```js
function showXpPop(text, anchorEl) {
  const el = document.createElement('div');
  el.style.cssText = `
    position:fixed; pointer-events:none; z-index:500;
    font-family:'Nunito',sans-serif; font-size:18px; font-weight:900; color:#ff9600;
    animation: xpFloat .8s ease-out forwards;`;
  el.textContent = text;
  const r = anchorEl.getBoundingClientRect();
  el.style.left = r.left + 'px';
  el.style.top  = (r.top + window.scrollY - 10) + 'px';
  document.body.appendChild(el);
  setTimeout(() => el.remove(), 900);
}
// CSS: @keyframes xpFloat { 0%{opacity:1;transform:translateY(0) scale(1)} 100%{opacity:0;transform:translateY(-50px) scale(1.2)} }
```

## Confetti burst

```js
function spawnConfetti(count = 35) {
  const colors = ['#58cc02','#1cb0f6','#ff9600','#ce82ff','#ff4b4b'];
  for (let i = 0; i < count; i++) {
    const el = document.createElement('div');
    el.style.cssText = `
      position:fixed; pointer-events:none; z-index:400; border-radius:2px;
      left:${Math.random()*100}vw; top:-10px;
      width:${6+Math.random()*6}px; height:${6+Math.random()*6}px;
      background:${colors[Math.floor(Math.random()*colors.length)]};
      animation: confFall ${.8+Math.random()*1.3}s linear ${Math.random()*.5}s forwards;`;
    document.body.appendChild(el);
    setTimeout(() => el.remove(), 2500);
  }
}
// CSS: @keyframes confFall { to { transform: translateY(105vh) rotate(720deg); opacity:0; } }
```

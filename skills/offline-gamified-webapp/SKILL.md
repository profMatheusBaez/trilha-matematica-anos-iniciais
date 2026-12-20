---
name: offline-gamified-webapp
description: >
  Build offline-first, single-file HTML web applications with gamification mechanics
  (XP, hearts, progress, ranking) and IndexedDB persistence. Use this skill whenever
  the user wants to create: educational tools for schools/labs, typing practice games,
  quiz or exercise apps, learning management systems, classroom tools that run offline,
  or any app that needs local database + admin/student role separation + gamification.
  Also triggers for: "quero um site para rodar offline", "painel do professor", "cadastro
  de turmas/alunos", "jogo educacional", "ranking local", "sem servidor", "sem internet",
  "laboratório de informática", "HTML único", role-separated apps with password protection.
---

# Offline Gamified Web App Skill

Builds complete, production-ready offline web applications as single `.html` files
(or a small set of files sharing an IndexedDB). No server, no npm, no build step —
just open in browser.

## When to apply this skill

- School/lab tools (typing, quizzes, exercises) that must work without internet
- Apps needing local persistence across sessions
- Role-separated systems (admin/student, teacher/player)
- Gamified learning with XP, hearts, streaks, leaderboards
- Multi-entity CRUD (classes, students, texts, sessions)

---

## Architecture Decisions

### File split strategy
| Scenario | Files |
|---|---|
| Single user, one role | 1 HTML file |
| Two roles (admin + student) | 2 HTML files — same IndexedDB name/version |
| Complex app with many screens | 1 HTML + optionally JS/CSS siblings |

**Key rule:** both files MUST use `indexedDB.open('SameDBName', SameVersion)` and
identical `onupgradeneeded` schemas so they share data seamlessly.

### Technology choices
- **Storage:** IndexedDB (not localStorage — 5 MB limit, no structured queries)
- **Fonts:** Google Fonts via CDN (Nunito for UI, JetBrains Mono for monospace)
- **Styling:** CSS custom properties, no frameworks, no Tailwind
- **No dependencies:** zero npm, zero bundlers — pure HTML/CSS/JS

---

## IndexedDB Patterns

Read `references/indexeddb.md` for the full helper library.

### Standard store schema (this project)
```js
// turmas: id(auto), nome, ano, obs, createdAt
// alunos: id(auto), nome, turmaId(idx), matricula, createdAt
// textos: id(auto), nome, linhas[], createdAt
// sessoes: id(auto), alunoId(idx), textoId(idx), xp, wpm, acc, errors, data(idx)
```

### One-liner helpers (copy into every project)
```js
const dbGetAll = s => new Promise((r,j)=>{const q=db.transaction(s,'readonly').objectStore(s).getAll();q.onsuccess=()=>r(q.result);q.onerror=j;});
const dbGet    = (s,id) => new Promise((r,j)=>{const q=db.transaction(s,'readonly').objectStore(s).get(id);q.onsuccess=()=>r(q.result);q.onerror=j;});
const dbAdd    = (s,d)  => new Promise((r,j)=>{const q=db.transaction(s,'readwrite').objectStore(s).add(d);q.onsuccess=()=>r(q.result);q.onerror=j;});
const dbPut    = (s,d)  => new Promise((r,j)=>{const q=db.transaction(s,'readwrite').objectStore(s).put(d);q.onsuccess=()=>r(q.result);q.onerror=j;});
const dbDel    = (s,id) => new Promise((r,j)=>{const q=db.transaction(s,'readwrite').objectStore(s).delete(id);q.onsuccess=()=>r();q.onerror=j;});
const dbClear  = s      => new Promise((r,j)=>{const q=db.transaction(s,'readwrite').objectStore(s).clear();q.onsuccess=()=>r();q.onerror=j;});
const dbByIdx  = (s,idx,val) => new Promise((r,j)=>{const q=db.transaction(s,'readonly').objectStore(s).index(idx).getAll(val);q.onsuccess=()=>r(q.result);q.onerror=j;});
```

---

## Auth Pattern (password-only, no server)

For the admin/teacher file:

```js
const DEFAULT_PWD = 'prof1234';
function getPwd() { return localStorage.getItem('tl_pwd') || DEFAULT_PWD; }
function setPwd(p) { localStorage.setItem('tl_pwd', p); }

function doLogin() {
  if (document.getElementById('login-pwd').value === getPwd()) {
    document.getElementById('login-screen').classList.add('hidden');
    // On first login with default pwd → prompt to change
    if (getPwd() === DEFAULT_PWD) setTimeout(() => openModal('modal-change-pwd'), 600);
  } else {
    // show error
  }
}
```

**Recovery instruction to show in UI:**
> Pressione F12 → Console → `localStorage.removeItem('tl_pwd')` → recarregue. Senha volta ao padrão.

---

## Gamification System

Read `references/gamification.md` for full implementation.

### Core variables
```js
const G = {
  alunoId: null, textoId: null, linhas: [],
  cur: 0,           // current line index
  hearts: 5,        // max 5, lose 1 per error/skip
  xp: 0,            // accumulated this session
  errors: 0,        // total errors this session
  correctChars: 0,  // for accuracy calc
  totalChars: 0,
  lineErrors: 0,    // errors on current line (affects XP per line)
  startTime: null,  // session start (ms)
  lineStart: null,  // line start (ms) for WPM
};
```

### XP formula
```js
const xpLine = Math.max(5, 20 - G.lineErrors * 4);
// Perfect line = 20 XP, 1 error = 16, 2 errors = 12, min = 5
```

### WPM calculation
```js
const elapsed = (Date.now() - G.startTime) / 60000; // minutes
const wpm = elapsed > 0 ? Math.round((totalChars / 5) / elapsed) : 0;
// Standard: chars/5 = words
```

### Accuracy calculation
```js
const acc = totalChars > 0 ? Math.round((correctChars / totalChars) * 100) : 0;
```

---

## Character-by-character display

Core to typing games. Render each char with correct/wrong/pending/cursor classes:

```js
function renderCharDisplay(target, typed) {
  let html = '';
  for (let i = 0; i < target.length; i++) {
    const ch = target[i] === ' ' ? '&nbsp;' : esc(target[i]);
    if (i < typed.length)        html += `<span class="ch ${typed[i]===target[i]?'correct':'wrong'}">${ch}</span>`;
    else if (i === typed.length) html += `<span class="ch cursor pending">${ch}</span>`;
    else                         html += `<span class="ch pending">${ch}</span>`;
  }
  if (typed.length > target.length)
    for (let i = target.length; i < typed.length; i++)
      html += `<span class="ch wrong">${typed[i]===' '?'&nbsp;':esc(typed[i])}</span>`;
  document.getElementById('char-display').innerHTML = html;
}
```

CSS for the cursor blink:
```css
.ch.cursor::after {
  content:''; position:absolute; left:0; top:4px; bottom:4px;
  width:2px; background:var(--text); border-radius:1px;
  animation: blink .9s infinite;
}
@keyframes blink { 0%,49%{opacity:1} 50%,100%{opacity:0} }
```

### Text normalization for comparison
```js
function normalize(s) { return s.trim().replace(/\s+/g,' ').toLowerCase(); }
// Tolerates extra spaces and case differences
```

---

## File loading (.txt)

```js
document.getElementById('file-input').addEventListener('change', e => loadTxts(e.target.files));
const dz = document.getElementById('drop-zone');
dz.addEventListener('dragover', e => { e.preventDefault(); dz.classList.add('over'); });
dz.addEventListener('dragleave', () => dz.classList.remove('over'));
dz.addEventListener('drop', e => { e.preventDefault(); dz.classList.remove('over'); loadTxts(e.dataTransfer.files); });

function loadTxts(files) {
  Array.from(files).filter(f => f.name.endsWith('.txt')).forEach(file => {
    const r = new FileReader();
    r.onload = async e => {
      const linhas = e.target.result.split('\n').map(l => l.trim()).filter(l => l);
      if (linhas.length) await dbAdd('textos', { nome: file.name.replace('.txt',''), linhas, createdAt: new Date().toISOString() });
    };
    r.readAsText(file, 'UTF-8');
  });
}
```

---

## Export / Import (JSON backup)

Essential for offline apps since clearing browser data wipes IndexedDB.

```js
async function exportDados() {
  const data = {
    turmas: await dbGetAll('turmas'),
    alunos: await dbGetAll('alunos'),
    textos: await dbGetAll('textos'),
    sessoes: await dbGetAll('sessoes'),
    exportedAt: new Date().toISOString(),
    version: 2
  };
  const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' });
  const a = document.createElement('a');
  a.href = URL.createObjectURL(blob);
  a.download = `backup-${new Date().toISOString().slice(0,10)}.json`;
  a.click();
}

async function importDados(file) {
  const text = await file.text();
  const data = JSON.parse(text);
  for (const store of ['turmas','alunos','textos','sessoes']) {
    await dbClear(store);
    for (const item of (data[store] || [])) await dbPut(store, item);
  }
}
```

> ⚠️ Always tell the user: export before clearing browser data/cache.

---

## UI Components

Read `references/ui-components.md` for full CSS system.

### Color palette (CSS vars)
```css
--green:#58cc02; --green-dark:#46a302; --green-light:#e9fcd4;
--blue:#1cb0f6;  --blue-dark:#0a95d4; --blue-light:#e6f4ff;
--orange:#ff9600; --orange-light:#fff3e0;
--red:#ff4b4b;   --red-dark:#cc3333;  --red-light:#fff0f0;
--purple:#ce82ff; --purple-light:#f5eeff;
--bg:#f7f7f5; --surface:#ffffff; --surface2:#f0efeb;
--border:#e5e5e0; --border2:#d0d0c8;
--text:#1a1a16; --text2:#6b6b5f; --text3:#a0a090;
```

### Button with 3D press effect
```css
.btn-primary {
  background: var(--green); color: white;
  box-shadow: 0 4px 0 var(--green-dark);
}
.btn-primary:hover { transform: translateY(-1px); }
.btn-primary:active { transform: translateY(2px); box-shadow: 0 2px 0 var(--green-dark); }
```

### Avatar with color cycling
```js
const avClass = `av${item.id % 6}`;
const initials = name.split(' ').map(w=>w[0]).join('').slice(0,2).toUpperCase();
```

### Toast notification
```js
let toastT;
function toast(msg, type) {
  const el = document.getElementById('toast');
  el.textContent = msg;
  el.style.background = type==='error'?'#ff4b4b' : type==='success'?'#46a302' : '#1a1a16';
  el.classList.add('show');
  clearTimeout(toastT);
  toastT = setTimeout(() => el.classList.remove('show'), 3000);
}
```

### Confetti burst
```js
function spawnConfetti() {
  const colors = ['#58cc02','#1cb0f6','#ff9600','#ce82ff','#ff4b4b'];
  for (let i = 0; i < 35; i++) {
    const el = document.createElement('div');
    el.style.cssText = `position:fixed;pointer-events:none;z-index:400;border-radius:2px;
      left:${Math.random()*100}vw;top:-10px;
      width:${6+Math.random()*6}px;height:${6+Math.random()*6}px;
      background:${colors[Math.floor(Math.random()*colors.length)]};
      animation:confFall ${.8+Math.random()*1.3}s linear ${Math.random()*.5}s forwards;`;
    document.body.appendChild(el);
    setTimeout(() => el.remove(), 2500);
  }
}
// CSS: @keyframes confFall { to { transform: translateY(105vh) rotate(720deg); opacity:0; } }
```

---

## Ranking / Leaderboard

```js
async function buildRanking(turmaFilter, textoFilter) {
  let [alunos, turmas, sessoes] = await Promise.all([dbGetAll('alunos'), dbGetAll('turmas'), dbGetAll('sessoes')]);
  if (turmaFilter) alunos = alunos.filter(a => a.turmaId === parseInt(turmaFilter));
  return alunos.map(a => {
    let s = sessoes.filter(x => x.alunoId === a.id);
    if (textoFilter) s = s.filter(x => x.textoId === parseInt(textoFilter));
    return {
      aluno: a,
      turma: turmas.find(t => t.id === a.turmaId),
      xp:  s.reduce((sum, x) => sum + (x.xp || 0), 0),
      acc: s.length ? Math.round(s.reduce((sum,x)=>sum+(x.acc||0),0)/s.length) : 0,
      wpm: s.length ? Math.max(...s.map(x => x.wpm || 0)) : 0,
      n:   s.length
    };
  }).filter(x => x.xp > 0 || x.n > 0).sort((a, b) => b.xp - a.xp);
}
```

---

## Security note

This auth is **convenience-only** — prevents casual access but not devtools inspection.
Suitable for school labs, classroom management, internal tools where the threat model
is "students shouldn't see the admin panel by accident."

---

## Checklist for new projects

- [ ] Define DB name + version (bump version when schema changes)
- [ ] Identical `onupgradeneeded` in both files if split by role
- [ ] All stores have indexes on foreign keys
- [ ] Export/import backup UI visible to admin
- [ ] `esc()` applied to all user-supplied strings rendered as HTML
- [ ] Password recovery instructions visible in login screen
- [ ] No external API calls at runtime (only CDN fonts/icons)
- [ ] Tested: close tab → reopen → data persists

---

## Reference files

- `references/indexeddb.md` — Full DB helper patterns, error handling, migrations
- `references/gamification.md` — Hearts, XP, WPM, accuracy, feedback UI, line-by-line engine
- `references/ui-components.md` — Full CSS system, sidebar, modals, tables, forms

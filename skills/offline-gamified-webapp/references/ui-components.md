# UI Components Reference

## CSS custom properties (full palette)

```css
:root {
  /* Brand colors */
  --green:#58cc02;  --green-dark:#46a302;  --green-light:#e9fcd4;
  --blue:#1cb0f6;   --blue-dark:#0a95d4;   --blue-light:#e6f4ff;
  --orange:#ff9600; --orange-light:#fff3e0;
  --red:#ff4b4b;    --red-dark:#cc3333;    --red-light:#fff0f0;
  --purple:#ce82ff; --purple-light:#f5eeff;

  /* Neutral */
  --bg:#f7f7f5; --surface:#ffffff; --surface2:#f0efeb;
  --border:#e5e5e0; --border2:#d0d0c8;
  --text:#1a1a16; --text2:#6b6b5f; --text3:#a0a090;

  /* Radii */
  --radius:12px; --radius-sm:8px; --radius-lg:16px;
}
```

## Fonts

```html
<link href="https://fonts.googleapis.com/css2?family=Nunito:wght@400;600;700;800;900&family=JetBrains+Mono:wght@400;600&display=swap" rel="stylesheet"/>
```

- **Nunito** — all UI text (friendly, rounded, great for education apps)
- **JetBrains Mono** — typing display and code blocks

## Base reset

```css
* { box-sizing: border-box; margin: 0; padding: 0; }
body { font-family: 'Nunito', sans-serif; background: var(--bg); color: var(--text); min-height: 100vh; font-size: 15px; }
```

## Sidebar layout

```css
#sidebar {
  position: fixed; left: 0; top: 0; bottom: 0; width: 220px;
  background: var(--surface); border-right: 1px solid var(--border);
  display: flex; flex-direction: column; z-index: 50;
}
#main { margin-left: 220px; padding: 28px; min-height: 100vh; }

.nav-btn {
  display: flex; align-items: center; gap: 10px; width: 100%;
  padding: 9px 12px; border-radius: var(--radius-sm);
  border: none; background: transparent; color: var(--text2);
  font-family: 'Nunito', sans-serif; font-size: 14px; font-weight: 600;
  cursor: pointer; text-align: left; transition: all .15s;
}
.nav-btn:hover  { background: var(--surface2); color: var(--text); }
.nav-btn.active { background: var(--green-light); color: var(--green-dark); }
```

## Buttons with 3D press

```css
.btn {
  display: inline-flex; align-items: center; justify-content: center; gap: 8px;
  padding: 10px 20px; border-radius: var(--radius-sm); border: none;
  font-family: 'Nunito', sans-serif; font-size: 14px; font-weight: 700;
  cursor: pointer; transition: all .15s;
}
.btn:active { transform: scale(.97); }

.btn-primary {
  background: var(--green); color: #fff;
  box-shadow: 0 4px 0 var(--green-dark);
}
.btn-primary:hover  { background: #64d900; transform: translateY(-1px); }
.btn-primary:active { transform: translateY(2px); box-shadow: 0 2px 0 var(--green-dark); }

.btn-ghost {
  background: transparent; color: var(--text2);
  border: 1.5px solid var(--border2);
}
.btn-ghost:hover { background: var(--surface2); color: var(--text); }

.btn-danger {
  background: var(--red); color: #fff;
  box-shadow: 0 3px 0 var(--red-dark);
}
.btn-danger:active { transform: translateY(1px); box-shadow: none; }

.btn-sm  { padding: 7px 14px; font-size: 13px; }
.btn-lg  { padding: 13px 28px; font-size: 16px; }
.btn-block { width: 100%; }
```

## Cards

```css
.card {
  background: var(--surface); border: 1px solid var(--border);
  border-radius: var(--radius-lg); padding: 20px; margin-bottom: 16px;
}
.card-title {
  font-size: 11px; font-weight: 800; text-transform: uppercase;
  letter-spacing: 1px; color: var(--text3); margin-bottom: 14px;
}
.stat-card {
  background: var(--surface); border: 1px solid var(--border);
  border-radius: var(--radius); padding: 16px; text-align: center;
}
.stat-val { font-size: 28px; font-weight: 900; line-height: 1; margin-bottom: 4px; }
.stat-lbl { font-size: 11px; font-weight: 700; text-transform: uppercase; letter-spacing: .8px; color: var(--text3); }
```

## Data table

```css
.table-wrap { overflow-x: auto; }
table.data-table { width: 100%; border-collapse: collapse; font-size: 14px; }
.data-table th {
  text-align: left; padding: 10px 14px; font-size: 11px;
  font-weight: 800; text-transform: uppercase; letter-spacing: .8px;
  color: var(--text3); border-bottom: 1px solid var(--border);
  background: var(--surface2);
}
.data-table td { padding: 11px 14px; border-bottom: 1px solid var(--border); vertical-align: middle; }
.data-table tr:last-child td { border-bottom: none; }
.data-table tr:hover td { background: var(--surface2); }
```

## Forms

```css
.form-group { margin-bottom: 14px; }
label.form-label {
  display: block; font-size: 12px; font-weight: 800;
  text-transform: uppercase; letter-spacing: .8px;
  color: var(--text2); margin-bottom: 6px;
}
input.form-input, select.form-input, textarea.form-input {
  width: 100%; padding: 10px 14px; border: 1.5px solid var(--border2);
  border-radius: var(--radius-sm); font-family: 'Nunito', sans-serif;
  font-size: 14px; font-weight: 600; color: var(--text);
  background: var(--surface); outline: none; transition: border-color .15s;
}
input:focus, select:focus, textarea:focus { border-color: var(--green); }
```

## Badges / Pills

```css
.badge {
  display: inline-block; padding: 3px 10px; border-radius: 999px;
  font-size: 11px; font-weight: 800; text-transform: uppercase; letter-spacing: .5px;
}
.badge-green  { background: var(--green-light);  color: var(--green-dark); }
.badge-blue   { background: var(--blue-light);   color: var(--blue-dark); }
.badge-orange { background: var(--orange-light); color: #c06000; }
.badge-gray   { background: var(--surface2);     color: var(--text2); }
```

## Avatar circle with color cycling

```css
.avatar { width: 36px; height: 36px; border-radius: 50%; display: inline-flex; align-items: center; justify-content: center; font-size: 13px; font-weight: 800; flex-shrink: 0; }
.av0 { background: var(--green-light);  color: var(--green-dark); }
.av1 { background: var(--blue-light);   color: var(--blue-dark); }
.av2 { background: var(--orange-light); color: #c06000; }
.av3 { background: var(--purple-light); color: #9040d0; }
.av4 { background: var(--red-light);    color: var(--red-dark); }
.av5 { background: #e8f8f8;             color: #0a8080; }
```

```js
// Usage
const initials = name.split(' ').map(w=>w[0]).join('').slice(0,2).toUpperCase();
const avClass  = `av${item.id % 6}`;
// <div class="avatar ${avClass}">${initials}</div>
```

## Modal

```css
.modal-backdrop {
  position: fixed; inset: 0; background: rgba(0,0,0,.45);
  display: flex; align-items: center; justify-content: center;
  z-index: 200; opacity: 0; pointer-events: none; transition: opacity .2s;
}
.modal-backdrop.open { opacity: 1; pointer-events: all; }
.modal {
  background: var(--surface); border-radius: var(--radius-lg);
  padding: 28px; max-width: 480px; width: 90%;
  box-shadow: 0 4px 16px rgba(0,0,0,.12);
  transform: scale(.95); transition: transform .2s;
}
.modal-backdrop.open .modal { transform: scale(1); }
.modal h2 { font-size: 20px; font-weight: 800; margin-bottom: 6px; }
.modal p  { color: var(--text2); font-size: 14px; margin-bottom: 20px; }
.modal-actions { display: flex; gap: 10px; justify-content: flex-end; margin-top: 20px; }
```

```js
function openModal(id)  { document.getElementById(id).classList.add('open'); }
function closeModal(id) { document.getElementById(id).classList.remove('open'); }
// Close on backdrop click:
document.querySelectorAll('.modal-backdrop').forEach(m =>
  m.addEventListener('click', () => m.classList.remove('open'))
);
```

## Confirm dialog (reusable)

```js
function confirm2(title, msg, onOk) {
  document.getElementById('confirm-title').textContent = title;
  document.getElementById('confirm-msg').textContent   = msg;
  document.getElementById('confirm-ok-btn').onclick    = () => { closeModal('modal-confirm'); onOk(); };
  openModal('modal-confirm');
}
```

## Toast notification

```css
#toast {
  position: fixed; bottom: 24px; right: 24px;
  background: var(--text); color: #fff;
  padding: 12px 20px; border-radius: var(--radius);
  font-size: 14px; font-weight: 600; z-index: 999;
  transform: translateY(80px); opacity: 0; transition: all .25s;
  pointer-events: none; max-width: 320px;
}
#toast.show { transform: translateY(0); opacity: 1; }
```

```js
let toastT;
function toast(msg, type) {
  const el = document.getElementById('toast');
  el.textContent  = msg;
  el.style.background = type==='error'?'#ff4b4b' : type==='success'?'#46a302' : '#1a1a16';
  el.classList.add('show');
  clearTimeout(toastT);
  toastT = setTimeout(() => el.classList.remove('show'), 3000);
}
```

## File drag-and-drop zone

```css
.file-drop {
  border: 2px dashed var(--border2); border-radius: var(--radius);
  padding: 28px; text-align: center; cursor: pointer; transition: all .15s;
}
.file-drop:hover, .file-drop.over {
  border-color: var(--green); background: var(--green-light);
}
.file-drop input { display: none; }
```

```js
const dz = document.getElementById('drop-zone');
dz.addEventListener('dragover', e => { e.preventDefault(); dz.classList.add('over'); });
dz.addEventListener('dragleave', ()  => dz.classList.remove('over'));
dz.addEventListener('drop', e => { e.preventDefault(); dz.classList.remove('over'); handleFiles(e.dataTransfer.files); });
```

## Grid layouts

```css
.grid-2 { display: grid; grid-template-columns: 1fr 1fr; gap: 16px; }
.grid-3 { display: grid; grid-template-columns: 1fr 1fr 1fr; gap: 16px; }
.grid-4 { display: grid; grid-template-columns: repeat(4, 1fr); gap: 12px; }

/* Responsive fallback */
@media (max-width: 768px) {
  .grid-2, .grid-3, .grid-4 { grid-template-columns: 1fr; }
  #sidebar { transform: translateX(-100%); }
  #main { margin-left: 0; }
}
```

## HTML safety

```js
// Always escape user-supplied content rendered as HTML
function esc(s) {
  return String(s || '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}
```

## Screen navigation pattern (no router)

```js
function showScreen(id) {
  document.querySelectorAll('.screen').forEach(s => s.classList.remove('active'));
  document.getElementById(id).classList.add('active');
}

// With sidebar active state + data refresh
function navTo(screenId, btn) {
  showScreen(screenId);
  document.querySelectorAll('.nav-btn').forEach(b => b.classList.remove('active'));
  if (btn) btn.classList.add('active');
  // Refresh data for each screen
  const refreshMap = {
    'screen-dashboard': refreshDashboard,
    'screen-turmas':    renderTurmas,
    'screen-alunos':    renderAlunos,
    'screen-ranking':   renderRanking,
  };
  if (refreshMap[screenId]) refreshMap[screenId]();
}
```

## Login screen overlay

```css
#login-screen {
  position: fixed; inset: 0; background: var(--bg);
  display: flex; align-items: center; justify-content: center; z-index: 999;
  transition: opacity .3s;
}
#login-screen.hidden { opacity: 0; pointer-events: none; }
```

## Empty state component

```html
<div class="empty-state">
  <div class="es-icon">📋</div>
  <div class="es-title">Nenhum item encontrado</div>
  <div class="es-sub">Crie um novo item para começar</div>
</div>
```

```css
.empty-state { text-align: center; padding: 40px 24px; color: var(--text3); }
.empty-state .es-icon  { font-size: 36px; margin-bottom: 10px; }
.empty-state .es-title { font-size: 15px; font-weight: 700; color: var(--text2); margin-bottom: 4px; }
.empty-state .es-sub   { font-size: 13px; }
```

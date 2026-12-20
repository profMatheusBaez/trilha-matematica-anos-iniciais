---
name: "webapp-testing"
description: "Testa apps web locais com Playwright: HTML único, simulador 3D (Three.js/WebGL), exports web do Godot. Captura screenshots, logs de console e valida interações antes de levar para a sala."
---

# Teste de aplicações web com Playwright

Escreva scripts Playwright em Python (síncronos) para abrir o app, interagir, capturar screenshots e ler o console. Adaptado do skill oficial `webapp-testing` da Anthropic, sem depender de scripts auxiliares.

## Preparação

```bash
python3 -c "import playwright" 2>/dev/null || pip install playwright --break-system-packages
# Se o Chromium não existir: python3 -m playwright install chromium
```

No ambiente em nuvem do Claude, Chromium e Playwright já vêm instalados: não reinstale.

## Árvore de decisão

1. **HTML estático / arquivo único** → abra via `file:///caminho/absoluto/app.html`. Não precisa de servidor.
2. **App que exige HTTP** (fetch, módulos ES, export web do Godot, service worker) → suba um servidor em segundo plano:
   ```bash
   python3 -m http.server 8765 --directory <pasta> >/dev/null 2>&1 &
   SERVER_PID=$!
   # ... roda o teste ...
   kill $SERVER_PID
   ```
3. **App dinâmico com build** (`npm run dev`) → inicie o comando em segundo plano, espere a porta responder (`curl -s localhost:PORTA`) e então teste. Sempre encerre o processo ao final.

## Esqueleto de script

```python
from playwright.sync_api import sync_playwright

logs = []
with sync_playwright() as p:
    browser = p.chromium.launch(headless=True)  # sempre headless
    page = browser.new_page(viewport={"width": 1280, "height": 720})
    page.on("console", lambda m: logs.append(f"[{m.type}] {m.text}"))
    page.on("pageerror", lambda e: logs.append(f"[pageerror] {e}"))
    page.goto("file:///caminho/app.html")
    page.wait_for_load_state("networkidle")   # CRÍTICO em apps com JS
    page.screenshot(path="/tmp/inspect.png", full_page=True)
    # ... interações ...
    browser.close()
print("\n".join(logs))
```

## Reconhecimento antes da ação

1. Navegue e espere `networkidle`.
2. Tire screenshot e/ou liste elementos: `page.locator("button").all_inner_texts()`.
3. Escolha seletores a partir do DOM renderizado (`text=`, `role=`, `#id`, CSS).
4. Só então execute cliques, digitação e asserções.

Não inspecione o DOM antes do `networkidle` em apps dinâmicos.

## Casos específicos

- **WebGL / Three.js (simulador 3D):** o Chromium headless pode não ter GPU. Lance com:
  `p.chromium.launch(headless=True, args=["--use-gl=angle", "--use-angle=swiftshader", "--enable-unsafe-swiftshader", "--ignore-gpu-blocklist"])`
  Aguarde alguns frames (`page.wait_for_timeout(1500)`) antes do screenshot e compare com o esperado. Verifique erros de shader/contexto no console.
- **Export web do Godot:** sirva por HTTP (nunca `file://`). Se o export usar threads, o servidor precisa enviar `Cross-Origin-Opener-Policy: same-origin` e `Cross-Origin-Embedder-Policy: require-corp`; com export single-thread o `http.server` simples basta. Espere o canvas aparecer (`page.wait_for_selector("canvas")`) e dê tempo para o carregamento do `.wasm`.
- **Apps com IndexedDB / papéis professor-aluno:** teste o fluxo completo (cadastro de turma → login do aluno → XP/ranking) e recarregue a página (`page.reload()`) para confirmar a persistência. Use um contexto novo (`browser.new_context()`) para simular outro usuário/máquina.
- **Modo offline:** `context.set_offline(True)` ou bloqueie rede com `page.route("**/*", lambda r: r.abort() if r.request.url.startswith("http") else r.continue_())` para provar que o app não depende de CDN.
- **Teclado/jogos:** `page.keyboard.press("ArrowRight")`, `page.keyboard.down("w")`; use screenshots em sequência para verificar movimento.

## Boas práticas

- Use `sync_playwright()` e sempre feche o navegador.
- Prefira esperas explícitas (`wait_for_selector`, `expect`) a `sleep` fixo.
- Salve screenshots em `/tmp` e olhe-os (Read) para validar o visual de verdade, não só o DOM.
- Relate ao usuário: o que foi testado, o que passou, erros de console e evidência (screenshot).
- Não altere o app durante o teste; relate os problemas encontrados e corrija só se pedido.
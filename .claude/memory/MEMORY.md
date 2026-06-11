# MEMORY.md

Índice de memorias del proyecto fit-demo-memory.

## Estado actual

- **App:** Portfolio single-page, sin scroll — `position: fixed` en `#app`, todo en viewport
- **Canvas:** Grafo de infraestructura distribuida (15 nodos: API, DB, CDN, Auth, LLM, K8s...) con paquetes de datos animados
- **Fondo:** 3 capas animadas — lluvia de código (binario + katakana), scanline horizontal, valores hex flotantes
- **Paleta:** fondo `#00040f`, accent cian `#00b4ff`, verde `#00ffaa`, violeta `#a78bfa`, amber `#fbbf24`
- **Stack:** React 19 + TypeScript 6 + Vite 8 + Tailwind CSS v4

## Decisiones de UI no obvias

- Sin scroll: `#app { position: fixed; inset: 0 }` + `#overlay { position: absolute; inset: 0; overflow: hidden }`
- Canvas en `position: absolute` (no fixed) dentro del `#app` fixed
- Padding y tipografía comprimidos para caber en un viewport sin overflow
- El grafo usa `canvas.offsetWidth/Height` en resize — no `window.innerWidth`
- Estilo "tech dark" con glassmorphism en el overlay (`backdrop-filter: blur`)

## Convenciones

- Conventional Commits: `type(scope): description`
- Sin `Co-Authored-By: Claude` en commits
- Ante cambios importantes: actualizar esta memoria, `CLAUDE.md` y commitear

## Archivos

- [loop.md](loop.md) — ciclo de actualización de memoria
- [memory-policy.md](memory-policy.md) — qué recordar y cuándo actualizar

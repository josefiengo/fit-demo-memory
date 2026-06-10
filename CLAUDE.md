# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Comandos

Desde `./src`:

```bash
npm run dev     # http://localhost:5173
npm run build   # tsc -b && vite build
npm run lint
```

## Decisiones no obvias

- Tailwind v4 no usa `tailwind.config.js` — configurado con `@import "tailwindcss"` en `src/src/index.css`
- Los estilos de `App.css` usan variables CSS (`--accent`, `--border`, etc.), no clases Tailwind directas en el markup

## Git

Conventional Commits: `type(scope): description`. Sin `Co-Authored-By: Claude`.

## Memoria

Ante cambios importantes: actualizar `.claude/memory/MEMORY.md`, la memoria persistente y commitear con `docs(memory):` o `docs(claude):`.

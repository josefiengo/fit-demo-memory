# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Repositorio

Repositorio de demostración de memoria para Claude Code. Contiene un scaffold React + Vite + Tailwind CSS en `./src` y documentación de prompts reutilizables en `./prompts`.

## Estructura

- `src/` — aplicación React + TypeScript + Tailwind CSS v4 (Vite)
- `prompts/` — prompts reutilizables para Claude Code
- `.claude/memory/` — sistema de memoria persistente de Claude Code

## Comandos

Todos los comandos se ejecutan desde `./src`:

```bash
npm run dev       # servidor de desarrollo (http://localhost:5173)
npm run build     # compilar TypeScript + bundle de producción
npm run lint      # ESLint
npm run preview   # previsualizar build de producción
```

## Git

Usar **Conventional Commits**: `type(scope): description`. No incluir `Co-Authored-By: Claude` en ningún commit.

## Stack

- **React 19** + **TypeScript 6**
- **Vite 8** con plugin `@vitejs/plugin-react`
- **Tailwind CSS v4** vía `@tailwindcss/vite` (sin `tailwind.config.js`, configuración en CSS)
- La directiva `@import "tailwindcss"` está en `src/src/index.css`

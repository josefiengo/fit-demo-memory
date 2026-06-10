# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Propósito

Repositorio de demostración del sistema de memoria de Claude Code. Combina un scaffold React + Vite + Tailwind CSS con una estructura de prompts reutilizables y memoria persistente. Sirve como referencia práctica para configurar y experimentar con las capacidades de memoria de Claude Code.

## Estructura

```
fit-demo-memory/
├── src/                    # Aplicación React + TypeScript + Vite + Tailwind v4
│   ├── src/
│   │   ├── App.tsx         # Landing personalizada (perfil del autor)
│   │   ├── App.css         # Estilos de la landing
│   │   ├── main.tsx
│   │   └── index.css       # @import "tailwindcss" aquí
│   ├── package.json
│   └── vite.config.ts
├── prompts/                # Prompts reutilizables para Claude Code
│   ├── 01-memory-file.md
│   ├── 02-loop-consolidation.md
│   └── 03-memory-boundaries.md
├── .claude/
│   ├── memory/             # Memoria versionada del proyecto
│   │   ├── MEMORY.md       # Índice y estado del proyecto
│   │   ├── loop.md         # Ciclo de actualización de memoria
│   │   └── memory-policy.md # Qué recordar y cuándo actualizar
│   └── settings.json
├── README.md
└── CLAUDE.md
```

## Comandos

Todos los comandos se ejecutan desde `./src`:

```bash
npm run dev       # servidor de desarrollo (http://localhost:5173)
npm run build     # tsc -b && vite build
npm run lint      # ESLint
npm run preview   # previsualizar build de producción
```

## App — Landing

`src/src/App.tsx` es una landing de perfil personal con:
- Avatar de iniciales, nombre completo y link a FactorIT
- Chips del stack y entorno (React, TypeScript, Vite, Tailwind, WSL2, VS Code)
- Project card de `fit-demo-memory` con descripción y tags

Los estilos usan variables CSS definidas en `index.css` (`--accent`, `--border`, `--text`, etc.) — no clases de Tailwind directamente en el markup.

## Stack

- **React 19** + **TypeScript 6**
- **Vite 8** con `@vitejs/plugin-react`
- **Tailwind CSS v4** vía `@tailwindcss/vite` — sin `tailwind.config.js`, configurado con `@import "tailwindcss"` en `src/src/index.css`
- **ESLint** con `typescript-eslint`

## Git

Usar **Conventional Commits**: `type(scope): description`. No incluir `Co-Authored-By: Claude` en ningún commit.

Tipos comunes: `feat`, `fix`, `chore`, `docs`, `refactor`, `style`, `test`.

## Sistema de memoria

Este repositorio usa dos capas de memoria:

1. **`.claude/memory/`** — memoria versionada dentro del repo (visible en git, compartible con el equipo)
2. **`~/.claude/projects/.../memory/`** — memoria persistente del asistente (local, entre sesiones)

Ante cualquier cambio importante (nuevo stack, decisión de arquitectura, preferencia del usuario, nueva convención), actualizar ambas capas y hacer commit.

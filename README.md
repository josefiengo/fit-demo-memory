# fit-demo-memory

Repositorio de demostración del sistema de memoria de Claude Code. Muestra cómo configurar memoria persistente, prompts reutilizables y documentación viva en un proyecto real con stack frontend moderno.

## App

Landing de perfil personal — nombre, stack, entorno y project card — construida con React 19 + Tailwind CSS v4.

```bash
cd src
npm install
npm run dev      # http://localhost:5173
npm run build
npm run lint
```

## Estructura

```
fit-demo-memory/
├── src/                        # App React + TypeScript + Vite + Tailwind v4
│   └── src/
│       ├── App.tsx             # Landing personalizada
│       ├── App.css             # Estilos con variables CSS
│       └── index.css           # @import "tailwindcss" + variables globales
├── prompts/                    # Prompts reutilizables para Claude Code
│   ├── 01-memory-file.md
│   ├── 02-loop-consolidation.md
│   └── 03-memory-boundaries.md
├── .claude/
│   └── memory/                 # Memoria versionada del proyecto
│       ├── MEMORY.md           # Índice y estado actual
│       ├── loop.md             # Ciclo de actualización
│       └── memory-policy.md    # Qué recordar y cuándo
└── CLAUDE.md                   # Guía de trabajo para Claude Code
```

## Sistema de memoria

Dos capas complementarias:

| Capa | Ubicación | Alcance |
|------|-----------|---------|
| Versionada | `.claude/memory/` | En git, compartible con el equipo |
| Persistente | `~/.claude/projects/.../memory/` | Local del asistente, entre sesiones |

`.claude/memory/MEMORY.md` es el punto de entrada: estado del proyecto y enlaces a los archivos de detalle.

## Convenciones

- **Conventional Commits:** `type(scope): description`
- Sin `Co-Authored-By: Claude` en commits
- Ante cambios importantes: actualizar `.claude/memory/`, `CLAUDE.md` y hacer commit

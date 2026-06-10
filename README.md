# fit-demo-memory

Repositorio de demostración del sistema de memoria de Claude Code. Muestra cómo configurar memoria persistente, prompts reutilizables y documentación viva en un proyecto real.

## Estructura

```
fit-demo-memory/
├── src/                        # App React + TypeScript + Vite + Tailwind v4
├── prompts/                    # Prompts reutilizables para Claude Code
│   ├── 01-memory-file.md       # Uso del archivo de memoria
│   ├── 02-loop-consolidation.md # Consolidación del loop de memoria
│   └── 03-memory-boundaries.md # Límites y alcance de la memoria
├── .claude/
│   ├── memory/                 # Memoria versionada del proyecto
│   │   ├── MEMORY.md           # Índice y resumen de estado
│   │   ├── loop.md             # Ciclo de actualización de memoria
│   │   └── memory-policy.md    # Qué recordar y cuándo actualizar
│   └── settings.json
└── CLAUDE.md                   # Guía de trabajo para Claude Code
```

## Sistema de memoria

Este repo usa dos capas de memoria complementarias:

| Capa | Ubicación | Alcance |
|------|-----------|---------|
| Versionada | `.claude/memory/` | Compartida en git, visible al equipo |
| Persistente | `~/.claude/projects/.../memory/` | Local del asistente, entre sesiones |

El archivo `.claude/memory/MEMORY.md` es el punto de entrada: resume el estado del proyecto y enlaza a los archivos de detalle.

## App (./src)

```bash
cd src
npm install
npm run dev      # http://localhost:5173
npm run build
npm run lint
```

## Convenciones

- **Conventional Commits:** `type(scope): description`
- Ante cambios importantes: actualizar `.claude/memory/`, `CLAUDE.md` y hacer commit

# fit-demo-memory

Demo del sistema de memoria de Claude Code — memoria persistente entre sesiones, prompts reutilizables y documentación viva en un proyecto React real.

## Quickstart

```bash
cd src && npm install && npm run dev  # http://localhost:5173
```

## Sistema de memoria

Dos capas complementarias:

| Capa | Ubicación | Alcance |
|------|-----------|---------|
| Versionada | `.claude/memory/` | Git — compartible con el equipo |
| Persistente | `~/.claude/projects/.../memory/` | Local del asistente, entre sesiones |

## Convenciones

- Conventional Commits: `type(scope): description`
- Sin `Co-Authored-By: Claude` en commits
- Ante cambios importantes: actualizar ambas capas de memoria y commitear

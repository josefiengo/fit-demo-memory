# loop.md

## Loop de actualización de memoria

Ante cambios importantes en el proyecto o preferencias del usuario, seguir este ciclo:

1. **Identificar** — ¿es un cambio de stack, convención, preferencia o arquitectura?
2. **Memoria persistente** — actualizar o crear archivo en `~/.claude/projects/.../memory/`
3. **Memoria versionada** — reflejar en `.claude/memory/MEMORY.md`
4. **CLAUDE.md** — actualizar si afecta el flujo de trabajo
5. **Commit** — `docs(memory):` o `docs(claude):` según corresponda

## Disparadores

- Nuevo paquete o tecnología agregada al stack
- Decisión de arquitectura no trivial
- Preferencia explícita del usuario
- Nueva convención de código o git
- Cambio de propósito del repositorio

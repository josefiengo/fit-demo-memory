# memory-policy.md

## Qué recordar

- Decisiones de arquitectura o stack que no sean obvias del código
- Preferencias del usuario sobre flujo de trabajo, herramientas o estilo
- Convenciones de proyecto (commits, naming, estructura)
- Cambios importantes al propósito o dirección del repositorio

## Cuándo actualizar

Ante cualquier cambio importante:
1. Actualizar `~/.claude/projects/.../memory/` (memoria persistente del asistente)
2. Actualizar `.claude/memory/MEMORY.md` (índice versionado)
3. Actualizar `CLAUDE.md` si el cambio afecta cómo trabajar en el repo
4. Hacer commit con `docs(memory): ...` o `docs(claude): ...`

## Qué NO guardar

- Código, patrones o convenciones derivables del código
- Estado temporal o de sesión
- Cosas ya documentadas en `CLAUDE.md`

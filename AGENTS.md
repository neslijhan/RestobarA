# Instrucciones locales de RESTOBAR

## Skill de calidad del proyecto

- `restobar-code-quality`: [SKILL.md](.agents/skills/restobar-code-quality/SKILL.md).
- Usarla al implementar, modificar o revisar código del frontend Ionic/Angular de este repositorio, antes de entregar el trabajo o preparar un PR.
- La política de gates está en [docs/SKILL_CODE_QUALITY_RESTOBAR.md](docs/SKILL_CODE_QUALITY_RESTOBAR.md). Verificar los cambios reales y distinguir evidencia medida, controles no ejecutados y problemas preexistentes.
- Si solo cambia documentación, revisar consistencia y enlaces; marcar controles de código como `NO APLICA`.
- Esta skill pertenece únicamente al proyecto: no instalarla ni copiarla a directorios globales.

## graphify

This project has a knowledge graph at graphify-out/ with god nodes, community structure, and cross-file relationships.

When the user types `/graphify`, use the installed graphify skill or instructions before doing anything else.

Rules:
- For codebase questions, first run `graphify query "<question>"` when graphify-out/graph.json exists. Use `graphify path "<A>" "<B>"` for relationships and `graphify explain "<concept>"` for focused concepts. These return a scoped subgraph, usually much smaller than GRAPH_REPORT.md or raw grep output.
- Dirty graphify-out/ files are expected after hooks or incremental updates; dirty graph files are not a reason to skip graphify. Only skip graphify if the task is about stale or incorrect graph output, or the user explicitly says not to use it.
- If graphify-out/wiki/index.md exists, use it for broad navigation instead of raw source browsing.
- Read graphify-out/GRAPH_REPORT.md only for broad architecture review or when query/path/explain do not surface enough context.
- After modifying code, run `graphify update .` to keep the graph current (AST-only, no API cost).

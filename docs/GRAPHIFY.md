# Graphify en RESTOBAR

El mapa local incluye estructura AST de código, conceptos documentales y contenido
visual de las imágenes. La integración de Codex está en `AGENTS.md`.

## Consultar el mapa

- Abrir [graph.html](../graphify-out/graph.html) en el navegador.
- Leer [GRAPH_REPORT.md](../graphify-out/GRAPH_REPORT.md) para navegar por comunidades y revisar limitaciones.
- Usar [graph.json](../graphify-out/graph.json) como datos del grafo.

Desde la raíz del repositorio:

```sh
graphify query "RestaurantPort RestaurantMock RESTAURANT"
graphify explain "PosPage"
graphify path "PosPage" "RestaurantMock"
```

## Mantenerlo actualizado

Graphify 0.9.48 ya estaba instalado mediante `uv tool`. En otro equipo:

```sh
uv tool install graphifyy==0.9.48
```

Después de cambiar código, ejecutar `graphify update .`. Esta actualización usa
AST local, sin API. Para cambios documentales o visuales, invocar la skill
`/graphify . --update` en el agente: la actualización AST por sí sola no reemplaza
la extracción semántica. Para regenerar la vista, usar `graphify export html`.

La caché y el estado temporal permanecen locales y están excluidos de Git.
No se instaló un servicio MCP ni un proceso de vigilancia. La configuración
SonarQube existente permanece independiente de Graphify.

## Límites y verificación

El informe registra cobertura del corpus, referencias externas sin nodo propio y
relaciones agrupadas. El filtro de Graphify omitió `src/theme/tokens.scss` por su
nombre y no clasificó los estilos SCSS. Las capturas SVG se analizaron mediante
miniaturas parcialmente recortadas; solo se describió lo visible. El grafo no es
un análisis exhaustivo de estilos ni una certificación de calidad del frontend.

Los contadores de tokens de los subagentes no están disponibles. Los ceros del
esquema son marcadores técnicos y no una medición de consumo gratuito.

Esta tarea genera artefactos y documentación; compilación, cobertura, pruebas de
aplicación y accesibilidad UI: **NO APLICA**, al no cambiar el frontend.

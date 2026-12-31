# Apertura de mesa y primer pedido

Fecha: 23 de diciembre de 2026 (America/Lima). Base: `3b246aa`, estado de trabajo inicial conservado. Implementación sobre el flujo POS existente, Angular standalone e Ionic 8, sin dependencias nuevas.

## Comportamiento entregado

1. Iniciar sesión demo (`carlos` o `andrea`, contraseña `demo`). Las mesas muestran disponibilidad, capacidad y consumo mediante `rb-table-card`.
2. Seleccionar una mesa libre, indicar comensales enteros entre uno y su capacidad y confirmar. Una mesa ocupada abre su cuenta existente; el servicio rechaza otra apertura y la prueba concurrente verifica una única cuenta.
3. La carta usa `rb-product-card`. Los productos agotados tienen su acción deshabilitada. El mock consulta su catálogo vigente por ID para validar disponibilidad, precio y configuración; no confía en una copia del producto enviada por la vista.
4. Agregar productos, configurar variantes y modificar cantidades. Se mantiene el límite de 99 anunciado por el campo existente, ahora validado también al agregar e incrementar. Cero retira una línea de borrador; los importes se calculan en céntimos.
5. Revisar cantidades, estaciones y total antes de confirmar. Tanto la UI como el servicio impiden confirmar un borrador vacío.
6. Confirmar guarda una ronda, vacía el borrador y muestra la cuenta. Se conserva la separación entre registro del pedido e impresión simulada: una incidencia de impresión mantiene la ronda registrada.
7. «Volver a mesas» limpia filtros de estado, salón y búsqueda para que una mesa recién ocupada no quede oculta por el filtro anterior de mesas libres. La tarjeta muestra el consumo enviado; seleccionarla vuelve al mismo pedido.

## Decisiones técnicas

- Se reutilizan `rb-table-card`, `rb-product-card`, `rb-icon`, estilos, tokens y modales Ionic existentes. No se crea un segundo flujo paralelo al POS.
- La página coordina las vistas de mesas, catálogo y cuenta mediante `RESTAURANT`. Los componentes presentacionales siguen recibiendo inputs y emitiendo eventos; no importan mocks ni se consultan entre sí. Contratos en `core`; fixtures y reglas simuladas en `mocks`. No se introducen módulos Angular vacíos ni capas adicionales.
- Un mismo template de pedido se presenta como panel de escritorio o modal Ionic en móvil, evitando duplicar la lógica de las líneas. El modal aporta foco inicial, confinamiento y restauración de foco. Tiene nombre accesible, igual que el diálogo de operación. El cambio de viewport conserva cantidades y total.
- `busy` evita confirmaciones repetidas desde la UI. El bloqueo por mesa del adaptador protege la confirmación incluso cuando se llama directamente al servicio: durante la espera no se puede agregar, editar cantidades, solicitar precuenta ni trasladar/unir esa cuenta o usarla como destino. El bloqueo se libera con `finally`.
- Antes de guardar se revalidan cuenta abierta, borrador no vacío, cantidades y disponibilidad. Las validaciones preceden a las mutaciones. Si falla el guardado, permanecen las mismas líneas, identificadores, observaciones y cantidades; no se crea ninguna ronda.
- Ante desconexión/error de carga simulados, la confirmación conserva el diálogo y ofrece «Restablecer conexión simulada y reintentar». También se puede cerrar, corregir y revisar de nuevo. El reintento exitoso crea una única ronda.
- La lógica de validación del borrador y generación de trabajos/estados de impresión se separó en funciones pequeñas. No se certifica una puntuación de complejidad sin Sonar.

## Pruebas observadas

`npm test`: 13 pruebas correctas, cero fallos. Conserva las seis pruebas anteriores y agrega siete casos: apertura concurrente, comensales inválidos sin mutación, pedido vacío, catálogo autoritativo, límites de cantidad, bloqueo/conservación/reintento y disponibilidad modificada antes de confirmar.

`npm run e2e`: cuatro ejecuciones correctas en Chromium, dos recorridos a 1440×1000 y 390×844: flujo anterior con variante/precuenta y nuevo flujo con capacidad inválida, doble clic de apertura, producto agotado, pedido vacío deshabilitado, cantidad inválida, incrementos/decrementos, error de guardado, recuperación y retorno a la mesa ocupada con una sola ronda por S/ 56.00.

`npm run e2e -- --grep 'el borrador conserva'`: dos ejecuciones adicionales correctas del tercer caso, una por proyecto. Cambia escritorio → móvil → escritorio con dos Alitas BBQ pendientes y comprueba conservación de cantidad y total, foco dentro del modal móvil y cierre al volver a escritorio. Se ejecutó por separado porque se agregó después de iniciar la primera batería. Total: seis ejecuciones de navegador satisfactorias.

## RESTOBAR · Revisión de calidad

**Estado global:** NO VERIFICADO para la certificación integral de calidad.

**Alcance:** cambios propios en `src/app/features/pos/pos.page.ts`, `pos.page.html`, `src/app/mocks/services/restaurant.mock.ts`, `tests/restaurant.test.ts`, `tests/e2e/waiter.spec.ts`, este informe y enlace desde el README raíz; comparación con HEAD `3b246aa`. Se revisaron los diffs reales y los archivos nuevos. Las modificaciones/documentos locales anteriores se preservaron. No hubo commit, publicación ni instalación.

| Control | Estado | Evidencia |
|---|---|---|
| Complejidad cognitiva ≤10 | NO EJECUTADO | Funciones revisadas y reducidas; no hay analizador `typescript:S3776` con umbral 10 disponible. Revisión manual no certifica puntuación. |
| TypeScript strict / strictTemplates | APROBADO | Configuración estricta conservada; typecheck y compilación Angular con salida 0. Sin nuevos `any`, supresiones ni aserciones no nulas. |
| SonarQube: bugs / vulnerabilidades / hotspots / mantenibilidad | NO EJECUTADO | MCP Sonar ausente en la sesión, Docker y `sonar-scanner` no disponibles. Configuración TOML local comprobada sin revelar credenciales: token ficticio y URL de ejemplo. No hay análisis ni Quality Gate real consultable. |
| Cobertura nueva ≥80 % | NO EJECUTADO | No existe infraestructura de medición configurada; 13 pruebas correctas no acreditan porcentaje. |
| Duplicación nueva ≤3 % | NO EJECUTADO | Sin métricas Sonar; el template compartido evita duplicar el panel, pero no sustituye la medición. |
| Lint | NO EJECUTADO | `package.json` no contiene script de lint; Prettier y el checker de imports no lo sustituyen. |
| Typecheck / build | APROBADO | `npx --no-install tsc --noEmit -p tsconfig.app.json` y `npm run build`: salida 0. |
| Pruebas | APROBADO | 13 pruebas del mock y seis ejecuciones E2E correctas, estas últimas en dos comandos. |
| Fronteras básicas | APROBADO | `npm run check:architecture`: salida 0, `Architecture boundaries: OK`. No equivale a un análisis completo de arquitectura. |
| Formato / whitespace | APROBADO | `npm run format:check` y `git diff --check`: salida 0. |
| Storybook | APROBADO | `npm run build-storybook`: salida 0, catálogo estático generado. Advertencias de tamaño de bundles y entradas TS sin uso; configuración del catálogo sin cambios. |
| Accesibilidad / seguridad UI | APROBADO en alcance revisado | Nombres de diálogos, foco dentro del pedido móvil, controles agotados/vacíos, errores visibles y ausencia de overflow comprobados en los recorridos. Sin nuevos secretos, HTML dinámico ni dependencias. No certifica contraste integral, WCAG ni seguridad de servidor. |

### Hallazgos

Corregidos en el flujo afectado:

- [MEDIUM] `src/app/mocks/services/restaurant.mock.ts:70` — el máximo declarado por la UI no se aplicaba al guardar ni cambiar cantidades; ahora valida enteros entre 1 y 99 y permite retirar al llegar a cero.
- [HIGH] `src/app/mocks/services/restaurant.mock.ts:144` — la confirmación no impedía editar/trasladar el borrador durante la espera; ahora comparte bloqueo con estas operaciones y preserva el pedido ante fallo.
- [MEDIUM] `src/app/mocks/services/restaurant.mock.ts:168` — confirmar vacío devolvía éxito silencioso; ahora rechaza con mensaje y sin ronda.
- [MEDIUM] `src/app/features/pos/pos.page.html:460` — el panel móvil anterior no confinaba el foco; se presenta mediante modal Ionic con nombre accesible.
- [MEDIUM] `src/app/features/pos/pos.page.ts:209` — volver con filtro «Libre» podía ocultar la mesa recién ocupada; se restablecen los filtros al regresar.

Sin bloqueantes conocidos nuevos en este flujo después de las correcciones y pruebas. La revisión previa [revision-src.md](revision-src.md) documenta problemas independientes de unión/traslado y acceso al perfil en tablet, que siguen siendo deuda preexistente fuera del recorrido solicitado; este informe no los da por resueltos ni reemplaza aquella revisión global.

### Cambios efectuados durante la revisión

Se corrigieron las validaciones, concurrencia, recuperación, navegación y foco descritos y se añadieron pruebas. La compilación detectó inicialmente un literal de escenario partido en la plantilla; se trasladó esa condición a un `computed` tipado y se repitió la compilación satisfactoriamente. La primera ejecución del nuevo E2E encontró un selector de escenario sin nombre exacto; se añadió `aria-label` y se repitieron las pruebas con éxito.

### Comandos y resultados

- `npm test`: APROBADO, 13/13, salida 0 tras la última modificación del mock.
- `npm run e2e`: APROBADO, 4/4, salida 0 tras corregir el selector.
- `npm run e2e -- --grep 'el borrador conserva'`: APROBADO, 2/2, salida 0.
- `npx --no-install tsc --noEmit -p tsconfig.app.json`: APROBADO, salida 0.
- `npm run build`: APROBADO, salida 0, compilación de producción y plantillas estrictas.
- `npm run check:architecture`: APROBADO, salida 0.
- `npm run format:check`: APROBADO, salida 0, incluida la última prueba añadida.
- `npm run build-storybook`: APROBADO, salida 0 con advertencias descritas.
- `git diff --check`: APROBADO, salida 0.
- Descubrimiento MCP y `command -v docker` / `command -v sonar-scanner`: Sonar ausente; comprobación TOML por booleanos confirma configuración de ejemplo.

### Pendientes y riesgos

SonarQube, S3776, cobertura, duplicación y lint quedan pendientes de herramientas y una instancia real configurada. No se han debilitado reglas, excluido archivos ni instalado infraestructura para aparentar aprobación.

Figma MCP está disponible, pero `get_metadata` rechazó la consulta sin `fileKey`; no existe enlace/identificador de diseño en los documentos del proyecto. Se utilizaron el sistema visual existente y referencias locales; no se declara fidelidad a un archivo Figma consultado.

El mock mantiene datos en memoria durante la ejecución. Recargar pierde el pedido; la recuperación probada corresponde a fallos simulados en la misma sesión. La prevención de duplicados es local, sin idempotencia distribuida. Se mantienen fuera de alcance backend, pagos e impresión física. No se realizó auditoría WCAG completa ni prueba en dispositivo físico.

**Decisión:** PENDIENTE DE VERIFICACIÓN de los gates sin medición. Implementación y pruebas funcionales entregadas.

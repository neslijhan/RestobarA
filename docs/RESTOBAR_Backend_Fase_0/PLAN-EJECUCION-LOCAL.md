# Plan de ejecución local — Mesas y zonas

**Estado** · Plan integral pendiente de aprobación. La prueba del mozo termina en la precuenta. La confirmación de Caja se conserva como regla futura. La sección 6 distingue la prueba del mozo de los casos aislados de la API de mesas.
**Inspección:** 24 de diciembre de 2026, America/Lima.
**Revisión de estados** · 28 de diciembre de 2026, America/Lima. Caja confirma el pago completo y la mesa pasa inmediatamente a Libre. La confirmación de Caja sustituye la espera por el cierre de la cuenta y la preparación de la mesa. Bloqueo, desbloqueo y cambio de zona de una mesa quedan para otra fase.
**Base:** HEAD `eaf9189`. Al iniciar, `PROMPT-IMPLEMENTATION.md` era un archivo no rastreado; se conserva.

## 1. Evidencia y alcance

Se leyeron `AGENTS.md` de la raíz y los once documentos Markdown de fase 0: AGENTS, README, BACKEND-STACK, BACKEND-ARCHITECTURE, MODULE-TABLES, DATA-MODEL, API-STANDARDS, BACKEND-CODING-STANDARDS, SECURITY-STANDARDS, TESTING-STANDARDS e IMPLEMENTATION-PLAN. Este plan es un documento adicional, no sustituye ni aprueba los anteriores.

Se consultó Graphify conforme al AGENTS raíz. Su grafo describe principalmente la aplicación Ionic y el backend como trabajo futuro; las decisiones siguientes se contrastaron con los archivos actuales, no se dedujeron del grafo.

El repositorio contiene Angular/Ionic, contratos en `src/app/core/contracts.ts`, proveedor mock en `src/main.ts`, pruebas Node/tsx y Playwright. No hay aplicación NestJS ni scripts de backend. Se verificaron Node `v22.23.2` y npm `11.21.0` mediante sus ejecutables locales.

Alcance a aprobar: backend independiente en `backend/`, gestión local de zonas y mesas, API HTTP, dominio, repositorios en memoria, coordinación atómica, OpenAPI, validación, errores, logs y pruebas. Una sola instalación local ficticia. No incluye cuentas, pedidos, cobros, usuarios, persistencia, integración efectiva con Ionic, publicación ni servicios externos.

## 2. Diferencias con Ionic y decisiones para aprobación

| Tema | Evidencia actual | Propuesta de este plan |
|---|---|---|
| Estados | Ionic conserva Limpieza y Bloqueada. | Fase 0 opera con Libre, Ocupada y Por cobrar. Bloqueo, desbloqueo y cambio de zona de una mesa quedan para otra fase. Limpieza y Reservada se difieren. Véase sección 6. |
| Identificadores y zonas | Ionic usa identificadores como `M01` y nombre de salón en `zone`. Backend propone UUID, `code` y `zoneId`. | Mantener UUID y relación `zoneId` en backend; `M01` será el código de negocio. Documentar el futuro adaptador sin implementarlo. |
| Atención | El mock actual usa `open()` antes de tomar el pedido. | El mozo entra directamente a la carta de una mesa Libre. La fase 0 simula el inicio del pedido con el cambio a `OCCUPIED`. |
| Sedes | Ionic contiene `tenantId` y `branchId`. Fase 0 los excluye. | Un establecimiento ficticio local; no afirmar aislamiento multiempresa. |
| CORS | Documento propone `http://localhost:8100`; Playwright/frontend usan `http://localhost:4200`. | Origen permitido exacto `http://localhost:4200`, configurable mediante `CORS_ORIGIN`; sin comodines ni credenciales. Backend siempre en `127.0.0.1`. |
| Límites | Fase 0 propone capacidad 1–100; nombre 1–100; código 1–30. | Adoptarlos como límites del MVP aprobado, validando valores normalizados. |
| PATCH sin cambio efectivo | Versiones aumentan solo por modificación efectiva; no-op explícito para estado. | PATCH general que repita valores normalizados conserva versión y `updatedAt`, después de validar versión e invariantes. |
| DELETE repetido | No definido expresamente en fase 0. | Recurso ya inactivo con versión vigente: 204 sin incrementar versión. Versión obsoleta: 412. No permite reactivación. |
| Filtro y resumen por zona inexistente | No definido expresamente. | UUID válido de zona inexistente: 404. Zona existente sin mesas activas: 200, conteos cero. Filtros sin coincidencias: listado vacío 200. |

La aprobación integral incluye las propuestas técnicas de la sección 6. La precuenta y la confirmación de Caja se representan mediante solicitudes HTTP locales.

## 3. Hitos y archivos

Todos los archivos siguientes son nuevos y se ubicarán bajo `backend/`. Se conserva el `package.json`, lockfile, configuración Angular y código frontend de la raíz.

| Hito | Trabajo y archivos principales | Criterio de salida |
|---|---|---|
| H0 — Aprobación | Este plan y las decisiones de la sección 2. | Aprobación explícita o plan corregido antes de código/instalación. |
| H1 — Aplicación aislada | `package.json`, `package-lock.json`, `nest-cli.json`, `tsconfig.json`, `tsconfig.build.json`, `eslint.config.mjs`, configuración Prettier, `.gitignore`, `.env.example`; `src/main.ts`, `src/app.module.ts`. | Build inicial y arranque solo en loopback; scripts propios y versiones registradas. |
| H2 — Frontera HTTP | `src/config/environment.ts`, `src/common/errors/domain-error.ts`, `src/common/filters/api-exception.filter.ts`, `src/common/http/request-context.middleware.ts`, `src/common/http/expected-version.ts`, `src/common/dto/pagination-query.dto.ts`, `src/health/health.controller.ts`, `src/bootstrap.ts`. | Validación uniforme, requestId, errores sin stack, health y Swagger comprobables; producción y tests comparten configuración. |
| H3 — Dominio y almacenamiento | `src/modules/zones/domain/zone.ts`, `src/modules/tables/domain/table.ts`, `src/modules/tables/domain/table-status.ts`; puertos `application/ports/zone-repository.ts` y `table-repository.ts` en sus módulos; `src/modules/seating/application/ports/seating-unit-of-work.ts`; `src/infrastructure/memory/{memory-store,memory-unit-of-work,zone-memory.repository,table-memory.repository,seeds,memory.module}.ts`. | Invariantes, máquina de estados, copias defensivas, repositorio aislado y unidad de trabajo síncrona probados. |
| H4 — Casos de uso y endpoints | `src/modules/zones/application/zone.service.ts`, `src/modules/tables/application/table.service.ts`, `src/modules/seating/application/seating-coordinator.ts`, `src/modules/seating/seating.module.ts`; `zones.module.ts`, `tables.module.ts`; `presentation/zones.controller.ts`, `tables.controller.ts` y DTO de entrada/salida explícitos en cada módulo. | Endpoints, unicidad, versiones y operaciones entre zonas/mesas funcionan sin dependencias circulares. |
| H5 — Pruebas y calidad | `*.spec.ts` de dominio/aplicación; `test/integration/memory.integration.spec.ts`, `test/e2e/{zones,tables,concurrency,errors,health-openapi}.e2e-spec.ts`, `test/support/create-test-app.ts`, configuraciones Jest. | Matriz T01–T16 y extensiones ejecutadas, cobertura medida y comandos registrados. |
| H6 — Entrega | `README.md`, `docs/API-CONTRACT.md`, `docs/FRONTEND-COMPATIBILITY.md`, `docs/VERIFICATION.md`, `docs/openapi.json` generado. | Instalación reproducible, ejemplos curl, decisiones, cambios, resultados y limitaciones documentados. |

Los nombres de archivos representan las responsabilidades previstas; se podrán ajustar nombres al implementar sin ampliar funcionalidad. No se generará un proyecto Angular/Nest combinado ni un workspace adicional.

El dominio no importa Nest, HTTP ni adaptadores. Los servicios de aplicación usan puertos, entidades y el coordinador; los controladores traducen DTO y errores. Una única instancia de almacenamiento por aplicación. Cada prueba crea una instancia nueva. La unidad de trabajo proporciona acceso coordinado a ambos repositorios sin exponer sus Maps.

## 4. Dependencias propuestas y compatibilidad

No se instaló ninguna dependencia. Se consultó el registro npm con `npm view` para verificar metadatos, no se ejecutaron scripts de paquetes.

| Grupo | Paquetes propuestos | Justificación |
|---|---|---|
| Framework | `@nestjs/common`, `@nestjs/core`, `@nestjs/platform-express` | Inyección, ciclo de vida y HTTP Express. Alinear sus versiones compatibles. |
| Infraestructura Nest | `reflect-metadata`, `rxjs` | Dependencias requeridas por Nest, sin nuevas capas de negocio. |
| Contrato y DTO | `@nestjs/swagger`, `class-validator`, `class-transformer` | OpenAPI, validación estricta y transformación explícita de entradas. |
| Configuración | `@nestjs/config` | Carga de `.env` y validación al iniciar mediante función propia; sin Joi/Zod adicional. |
| HTTP local | `helmet` | Cabeceras seguras. Se solicita aprobación junto con este plan. |
| Desarrollo | `@nestjs/cli`, `typescript`, tipos Node/Express | Compilar, ejecutar con vigilancia y comprobar tipos; instalación local al backend. |
| Calidad | `eslint`, `typescript-eslint`, `prettier` | Lint TypeScript estricto y formato propios. Evitar dependencias de lint duplicadas sin necesidad. |
| Pruebas | `@nestjs/testing`, `jest`, `ts-jest`, `@types/jest`, `supertest`, `@types/supertest` | Pruebas de dominio/aplicación, compilación de módulos e interacciones HTTP reales locales. |

Metadatos observados: `@nestjs/core` 12.7.6 exige Node >=20 y peers Nest ^12; `@nestjs/swagger` 12.2.0 declara peers Nest ^12 y TypeScript ^5.5/^6/^7. `ts-jest` 29.4.15 declara Jest ^29/^30 y TypeScript >=4.3 <7; Jest 30.5.2 admite Node ^22. Esto respalda proponer Nest 12, Swagger 12, TypeScript 5.9 y Jest 30 con ts-jest compatible. La combinación completa, incluidos CLI, config y herramientas de lint, se verificará antes de instalar tras aprobar el plan. Se fijarán versiones exactas y lockfile del backend; el build y tests serán la comprobación efectiva, no solo los peers.

No se añaden ORM, drivers, Redis, Docker, autenticación, logger externo, UUID externo ni librería de locks. Se propone usar `crypto.randomUUID()` y salida JSON estructurada con herramientas de Node/Nest.

## 5. Contrato HTTP a implementar

Base: `http://127.0.0.1:3000/api/v1`. Swagger UI `/api/docs`, documento JSON exportable y health `/health` fuera del prefijo. Respetar configuración explícita de puerto sin aceptar un host externo en este MVP.

| Método | Ruta | Función / éxito |
|---|---|---|
| GET / POST | `/zones` | Listar paginado (200) / crear (201). |
| GET / PATCH / DELETE | `/zones/:id` | Detalle (200) / editar (200) / desactivar (204). |
| GET / POST | `/tables` | Listar filtrado y paginado (200) / crear (201). |
| GET | `/tables/summary` | Conteo de mesas activas, total y todos los estados, incluidos ceros (200). Declarar antes de `:id`. |
| GET / PATCH / DELETE | `/tables/:id` | Detalle (200) / editar código, nombre o capacidad (200) / desactivar (204). |
| PATCH | `/tables/:id/status` | Simular el inicio del pedido, la solicitud de precuenta o la reapertura (200). |
| POST | `/tables/:id/payment-confirmation` | Simular confirmación de Caja y liberar la mesa (200). |

- DTO rechaza campos extra y `null` no admitido. No usar `IsOptional` de forma que permita `null` accidentalmente. Parseo booleano explícito para `active`; no transformar la cadena `false` mediante coerción de verdad.
- `active` por defecto true; false lista inactivas. `page=1`, `limit=20`, máximo 100; validar enteros. Orden estable de mesas por código/id y zonas por displayOrder/id.
- UUID de servidor; fechas UTC ISO; versión inicial 1. Código único global incluso inactivo, normalizado con trim y mayúsculas; zona única por nombre ignorando mayúsculas y espacios externos, también entre inactivas.
- PATCH requiere `version` y al menos un campo editable; no admite `status` en edición general. DELETE requiere `If-Match: "2"`; ausencia/formato inválido 400, versión obsoleta 412. Versión obsoleta PATCH: 409.
- Verificar versión antes de resolver no-op: una segunda ocupación con versión vieja devuelve 409 aunque ya tenga el estado solicitado.
- Errores uniformes: `{statusCode, code, message, requestId}`; 400 validación, 404 inexistente, 409 duplicado/transición/invariante, 412 precondición DELETE, 500 inesperado sin stack ni datos internos. Catálogo de códigos estables en OpenAPI y documento de contrato.
- Logs: requestId generado por servidor, método, ruta sin cuerpos ni secretos, estado y duración. Propuesta: JSON body máximo 64 KiB, configurable con límites validados. `.env` local ignorado.

## 6. Máquina de estados y concurrencia

El [contrato Ionic](../../src/app/core/contracts.ts) conserva dos estados adicionales. La fase 0 propone estos códigos para los tres estados operativos.

| Estado Ionic | Código backend propuesto | Significado |
|---|---|---|
| Libre | `AVAILABLE` | Mesa disponible para iniciar atención. |
| Ocupada | `OCCUPIED` | Mesa en atención; no acredita por sí sola una cuenta abierta en este prototipo. |
| Por cobrar | `PENDING_PAYMENT` | Atención pendiente de resolución de cuenta; no implica pago, cierre ni liberación. |

El resumen incluye los tres estados operativos, incluso con conteo cero. La baja administrativa se representa mediante `isActive`.

Flujo habitual confirmado: **Libre → Ocupada → Por cobrar → Libre**. La mesa pasa a Por cobrar al registrar la solicitud de precuenta del cliente; no por imprimir una comanda de cocina/barra ni por cualquier primer ticket. El fallo de impresión conserva Por cobrar y permite reintentar la impresión sin otro cambio de estado. La precuenta no acredita pago ni cierre y no libera la mesa.

Si el cliente pide otra ronda, reabrir la atención devuelve la mesa a Ocupada. Caja confirma el pago completo y la mesa pasa inmediatamente a Libre. La confirmación de Caja sustituye la espera por el cierre de la cuenta y la preparación de la mesa.

En el mock actual, `prebill()` pasa la mesa a Por cobrar y la cuenta a Por cerrar; `reopen()` vuelve a Ocupada y Abierta. El mock todavía no implementa el cierre por pago. Traslado/unión también pueden liberar la mesa de origen sin equivaler a un pago; no se implementan en este backend.

La tabla recoge el flujo confirmado en [MODULE-TABLES](MODULE-TABLES.md).

| Origen | Destinos permitidos |
|---|---|
| AVAILABLE | OCCUPIED al iniciar el pedido |
| OCCUPIED | PENDING_PAYMENT |
| PENDING_PAYMENT | OCCUPIED, AVAILABLE (solo por confirmación de Caja) |

Propuesta técnica para el prototipo local: simular la confirmación de Caja con `POST /tables/:id/payment-confirmation` y cuerpo `{"version": 3}`. Solo una mesa activa en `PENDING_PAYMENT` con versión vigente pasa a `AVAILABLE` (200, versión 4 en el ejemplo). Estado incompatible o versión obsoleta: 409 sin cambios. La operación registra el cambio de estado en memoria. Caja, cuentas y pasarela de pago quedan fuera del prototipo.

PATCH de estado conserva versión y fecha si se repite el estado vigente. Propuesta de baja administrativa solo para mesas Libres, sin reactivación. La zona se asigna al crear la mesa. Una zona inactiva impide nuevas altas y ediciones. Desactivar una zona con mesas activas devuelve 409.

La unidad de trabajo ejecutará comprobaciones, unicidad, comparación de versión y escritura en una sección síncrona, sin `await` entre ellas. La coordinación incluye las zonas y mesas, no solo bloqueos independientes por mesa. Los fallos no deben dejar cambios parciales; se validará el estado completo antes de aplicar o se descartará la copia de trabajo fallida. Garantía limitada a un proceso.

Carrera crear mesa vs desactivar zona:

- Si crea primero: 201; desactivar devuelve 409 por mesa activa.
- Si desactiva primero: 204; crear devuelve 409 por zona inactiva.
- Nunca ambos exitosos dejando una mesa activa en zona inactiva.

Se probarán ambas ordenaciones y concurrencia HTTP. La sección crítica se ejecutará de forma síncrona.

### Flujo del mozo y consulta de estado

Flujo de prueba del mozo. El mozo inicia sesión con su empresa y usuario, ve sus mesas asignadas y selecciona una mesa Libre para tomar el pedido directamente. Envía la comanda y, cuando el cliente pide la cuenta, solicita la precuenta. La mesa queda Por cobrar. La confirmación de pago corresponde a una etapa posterior.

Propuesta para el inicio del pedido. Al guardar el primer producto, el servidor comprueba la asignación, la disponibilidad y la versión de la mesa. Registra el pedido y cambia la mesa a Ocupada en una sola operación. Consultar la mesa o navegar por la carta conserva su estado. La fase 0 prueba únicamente el cambio de estado con la API local.

**Cambios en el pedido.** El mozo puede añadir, modificar o retirar productos del borrador. Cada cambio afecta solo a los productos seleccionados. La cuenta y las rondas anteriores se conservan. Si ya hay platos entregados, permanecen en la cuenta y la mesa sigue Ocupada durante la edición. Una corrección de una comanda enviada requiere motivo y autorización según las [reglas de negocio](../01-producto/04-reglas-negocio.md).

Ejemplo para la integración. El cliente ya recibió un plato y pide una bebida. El mozo añade la bebida y luego la retira antes de enviarla. El plato sigue en la cuenta y la mesa continúa Ocupada.

**Cancelación confirmada por el mozo.** Si el borrador queda vacío antes de enviar la primera comanda, la mesa sigue Ocupada. El mozo puede continuar el pedido o confirmar la cancelación en el [modal de atención](../03-ux-ui/03-vistas-mozo.md#cancelar-atención). Al confirmar, el servidor debe comprobar que la atención sigue vigente, el borrador está vacío y la cuenta carece de rondas enviadas. Solo entonces registra la cancelación y libera la mesa en una operación. Si cambió el pedido, conserva la atención y devuelve 409 para actualizar la vista.

Esta excepción de Ocupada a Libre pertenece a la integración con pedidos. La fase 0 conserva su matriz de estados y el rechazo del cambio directo por PATCH.

Propuesta de actualización sin WebSockets.

1. Consultar las mesas al entrar al salón, al volver a la aplicación y cada cinco minutos mientras el salón esté visible. El intervalo es configurable.
2. Permitir seleccionar una mesa incluso si el listado muestra Por cobrar. Consultar `GET /tables/:id` antes de mostrar las acciones. Si Caja ya confirmó el pago, mostrar Libre y habilitar un pedido nuevo con la versión actual. Si sigue Por cobrar, mostrar la atención vigente. Si otra atención ya ocupa la mesa, mostrar su estado actual.
3. Si la consulta falla, mostrar que el estado está pendiente de verificación y permitir reintentar. Si la versión cambia antes de guardar el pedido, responder 409 y volver a consultar. Descartar respuestas antiguas que lleguen después de una versión más reciente.

Caso para la futura integración con Caja. El salón muestra Por cobrar. Caja confirma el pago y llega otro cliente antes de la siguiente consulta periódica. Al seleccionar la mesa, el mozo ve Libre y puede iniciar un pedido independiente.

### Propuesta de integración local sin mock de Ionic

La prueba del mozo usa una API NestJS y termina en la precuenta. Caja, pagos y liberación por cobro quedan fuera de esta prueba. Propuesta de almacenamiento temporal pendiente de aprobación: SQLite en un archivo local de desarrollo, con datos ficticios. El servidor conserva mesas, pedidos y precuentas al reiniciar. El archivo queda fuera de Git. La fase 0 aislada mantiene el repositorio en memoria.

Ampliación del alcance para revisar antes de implementar.

1. Completar la API de mesas y zonas. Añadir sesión local por empresa y usuario, asignaciones, carta, atención, borrador, rondas y precuenta. Validar la empresa y el mozo asignado en el servidor.
2. Proponer una operación de cancelación por identificador de atención y versión. Probar que retirar el último producto conserva la ocupación, que confirmar libera la mesa vacía y que una comanda enviada entre la apertura del modal y la confirmación impide liberar la mesa.
3. Conectar el flujo de Ionic a la API mediante el contrato RESTAURANT. Revisar `src/main.ts`, `src/app/core/contracts.ts` y las vistas POS. Implementar el [componente de confirmación](../02-design-system/03-componentes.md#confirmación-de-atención) y su historia en Storybook.
4. Probar el flujo hasta solicitar la precuenta. Reiniciar NestJS y recargar Ionic. Verificar la mesa Por cobrar, las rondas y el total. Para repetir la prueba, restaurar los datos iniciales de una base de pruebas independiente. La impresión física queda para otra etapa.

## 7. Matriz de aceptación y evidencia prevista

| ID | Caso | Evidencia prevista |
|---|---|---|
| T01 | Crear zona/mesa válidas: 201, UUID, versión 1 y fechas. | Aplicación + HTTP. |
| T02 | Límites, tipos, null, campos extra, UUID, booleanos, PATCH vacío e If-Match inválido: 400 sin mutación. | DTO/HTTP parametrizados. |
| T03 | Código de mesa y nombre de zona duplicados tras normalizar, incluso inactivos: 409. | Dominio/aplicación + HTTP. |
| T04 | Zona inexistente 404 o inactiva 409 al crear. PATCH de mesa con zoneId devuelve 400. | Aplicación + HTTP. |
| T05 | Inicio de pedido, precuenta y reapertura simulados. Tras la confirmación de Caja, GET de detalle devuelve Libre y la nueva versión de inmediato. PATCH directo a Libre desde Por cobrar, confirmación duplicada o fuera de estado y versión obsoleta devuelven 409 sin cambios. BLOCKED devuelve 400. | Unitarias + HTTP con confirmación simulada. Impresión y cobro real se prueban en la integración futura. |
| T06 | Baja solo de mesa Libre. Mesa inactiva rechaza edición, cambio de estado y confirmación de pago. | Unitarias + HTTP. |
| T07 | Zona con mesas activas no se desactiva; sin activas permite 204; zona inactiva no editable. | Integración + HTTP. |
| T08 | Dos ocupaciones con versión idéntica: exactamente un 200 y un 409. | Promesas HTTP concurrentes + estado final. |
| T09 | Creación de mesa frente a desactivación de zona en ambas ordenaciones. | Coordinador/integración + HTTP concurrente. |
| T10 | Filtros combinados, active=false, paginación estable, listados vacíos, resumen con ceros. | Integración + HTTP. |
| T11 | Mutar copias retornadas no cambia almacenamiento. | Integración de repositorios. |
| T12 | Versiones: incremento efectivo, PATCH obsoleto 409, DELETE obsoleto 412. | Aplicación + HTTP. |
| T13 | Dos instancias aisladas; recrear almacenamiento restaura seeds deterministas. | Integración. |
| T14 | Error inesperado 500 con requestId sin stack; logs sin cuerpos. | HTTP con puerto sustituido en tests. |
| T15 | Health, OpenAPI válido, ejemplos y códigos documentados, bind loopback y CORS exacto. | Smoke local + HTTP/configuración. |
| T16 | No-op conserva versión y updatedAt con versión actual; obsoleta falla. | Unitarias + HTTP. |
| A01 | Dominio sin imports de Nest/infra; un almacén por app; no Maps o entidades mutables expuestos. | Revisión estática + integración. |
| A02 | TypeScript strict, lint, build y pruebas sin errores; cobertura >=80% en líneas, ramas, funciones y sentencias. | Comandos y reporte de cobertura reales. |
| A03 | Complejidad cognitiva <=10; duplicación <=3%; fiabilidad/seguridad/hotspots. | Sonar solo con configuración y acceso autorizado; si falta, no verificado. Lint no reemplaza estos indicadores. |
| A04 | Ionic y configuraciones raíz sin cambios; README y curl reproducibles. | Diff final y ejecución de ejemplos locales. |

## 8. Verificaciones y entrega

Scripts a crear y ejecutar desde `backend/`: `npm run build`, `npm run lint`, `npm run format:check`, `npm test`, `npm run test:integration`, `npm run test:e2e`, `npm run test:cov`. Unitarias, integración y E2E se identificarán por separado; cobertura instrumentará código de aplicación y dominio sin excluir lógica para forzar el porcentaje.

Se registrarán comando exacto, salida, código de retorno y fecha. Un fallo provoca corrección y repetición del control afectado. Los resultados de este frontend en turnos anteriores no acreditan el backend.

Conforme a AGENTS raíz, después de modificar código se ejecutará `graphify update .` y se registrarán sus limitaciones; no sustituye revisión ni métricas. Se revisarán imports, diff, archivos nuevos y configuración final. No se solicitará instalar Sonar ni cambiar servidores/perfiles fuera del alcance; si hay una configuración real autorizada se consultará y verificará el análisis de este código. En su ausencia se informará NO VERIFICADO para las métricas correspondientes.

README pedagógico: prerrequisitos y versiones, instalación en `backend/`, `.env`, arranque en loopback, Swagger, recorrido HTTP → aplicación → dominio → repositorios, seeds, curl de creación/listado/edición/estado/desactivación y errores/versiones, pruebas, cobertura, límites del almacenamiento y diferencias con Ionic.

## 9. Riesgos y límites

- El prototipo recibe una confirmación simulada. La integración futura deberá vincularla a la cuenta correcta y verificar su origen.
- Sin autenticación ni persistencia: solo loopback y datos ficticios; reiniciar pierde cambios.
- Sección crítica atómica válida solo en un proceso. Persistencia/múltiples procesos exigirán otra implementación de garantías.
- Compatibilidad completa de herramientas pendiente hasta instalación aprobada y ejecuciones reales.
- Sonar no se presume disponible; complejidad, duplicación y ratings no se darán por medidos mediante revisión manual.
- `docs/` está ignorado actualmente por Git. Este plan se guarda localmente; la entrega del backend incluirá su propia documentación bajo `backend/docs/` para evitar cambiar esa política. No se hará `git add -f` ni publicación sin permiso.
- La revisión de Caja actualiza siete documentos de fase 0, incluido este plan.

## 10. Estado de verificaciones de esta entrega de planificación

Ejecutado: lectura del repositorio/documentos, consulta Graphify, versiones locales y consultas npm de metadatos. Las páginas de documentación oficial Nest intentadas mediante navegador no resultaron accesibles; no se presentan como fuente consultada satisfactoriamente. Se verificarán peers y documentación accesible al fijar las dependencias tras aprobación.

La revisión del 28 de diciembre incorpora la confirmación de Caja y el alcance reducido. Build, lint, pruebas y cobertura **NO APLICA** por tratarse de documentación. La implementación requiere aprobación integral.

## 11. RESTOBAR · Revisión de calidad

**Estado global:** APROBADO, limitado a la corrección documental del 28 de diciembre de 2026.
**Alcance y base** · Revisión de siete documentos de fase 0 para el ajuste de Caja. El flujo del mozo y la consulta de estado se revisaron en el plan y MODULE-TABLES. Git ignora estos documentos.

| Control | Estado | Evidencia |
|---|---|---|
| Consistencia documental y enlaces | APROBADO | Contraste con contrato, mock y reglas; comprobación local de destinos y coincidencia de ambas tablas. |
| Complejidad cognitiva ≤10 | NO APLICA | Solo documentación. |
| TypeScript strict / strictTemplates | NO APLICA | Solo documentación. |
| SonarQube: bugs / vulnerabilidades / hotspots / mantenibilidad | NO APLICA | Solo documentación; no se ejecutó análisis. |
| Cobertura nueva ≥80% | NO APLICA | Sin código nuevo. |
| Duplicación nueva ≤3% | NO APLICA | Sin código nuevo. |
| Lint / typecheck / build | NO APLICA | Solo documentación. |
| Pruebas | NO APLICA | Sin cambio de comportamiento ejecutable. |
| Accesibilidad / seguridad UI | NO APLICA | Sin cambio de UI. |

### Hallazgos y correcciones

- Se retiraron las transiciones de bloqueo y el cambio de zona del contrato y de los criterios de aceptación.
- La confirmación de pago completo por Caja libera la mesa inmediatamente.
- Se propuso una operación HTTP específica para simular la confirmación de Caja.
- Se documentó la consulta al seleccionar una mesa y la propuesta de ocupación al guardar el primer producto.
- Se precisó el alcance de la edición de productos y la conservación de los platos entregados.
- Se documentó la cancelación confirmada, su diseño para MZ-06, el componente de librería y la propuesta de integración local en memoria.

### Comandos y resultados

- Comprobación local con Python de enlaces, tablas, contratos y criterios de aceptación.
- `git status --short`, `git diff --stat`, `git diff --cached` y `git diff --check`: sin cambios rastreados; no acreditan estos documentos ignorados. Revisión directa y comparación local de contenido realizadas.
- `graphify update .`: NO APLICA; no se modificó código.

### Pendientes y riesgos

Quedan pendientes de aprobación integral los códigos técnicos, la operación HTTP propuesta y la baja administrativa. La ampliación para conectar Ionic al backend local hasta la precuenta requiere revisar los hitos, el almacenamiento y el alcance.

**Decisión:** APROBAR la corrección documental; implementación pendiente de aprobación.

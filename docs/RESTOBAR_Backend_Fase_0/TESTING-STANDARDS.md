# Estrategia de pruebas

Jest para dominio y aplicación, integración para adaptador en memoria y Supertest para HTTP. No usar servicios reales. Aislar estado por prueba; fixtures deterministas. No depender del orden de ejecución.

| ID | Verificación | Resultado esperado |
|---|---|---|
| T01 | Crear zona y mesa válida | 201, versión 1 |
| T02 | Capacidad inválida, campo extra, zoneId en PATCH general o estado BLOCKED | 400 |
| T03 | Código duplicado normalizado | 409 |
| T04 | Zona inexistente/inactiva | 404/409 |
| T05 | Transiciones y confirmación simulada de Caja. Liberación directa por PATCH, confirmación duplicada, estado incompatible o versión obsoleta | 200 al confirmar desde Por cobrar con versión vigente, 409 en conflictos |
| T06 | Baja de mesa ocupada o por cobrar | 409 |
| T07 | Desactivar zona con mesas activas | 409 |
| T08 | Dos ocupaciones simultáneas | un 200 y un 409 |
| T09 | Crear mesa vs desactivar zona concurrentemente | invariante preservada |
| T10 | Filtros, paginación, resumen vacío | resultados correctos |
| T11 | Modificar copia retornada | almacén intacto |
| T12 | Versión obsoleta y DELETE | 409/412 |
| T13 | Reinicio y aislamiento | seeds restaurados |
| T14 | Error inesperado | 500 sin secretos |
| T15 | Health y OpenAPI | accesibles localmente |
| T16 | No-op de estado | versión sin cambio |

Comandos objetivo tras inicialización: `npm run lint`, `npm run build`, `npm test`, `npm run test:e2e`, `npm run test:cov`. Confirmar scripts reales antes de ejecutar. Para regresión: reproducir fallo, prueba que falla, cambio mínimo, prueba que pasa. Registrar salida y fecha. Todos los casos están pendientes; no hay código ni pruebas ejecutadas en fase 0.

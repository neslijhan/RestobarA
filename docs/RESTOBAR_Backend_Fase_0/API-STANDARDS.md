# Contratos REST propuestos

Base local: `http://127.0.0.1:3000/api/v1`. Swagger: `/api/docs`. JSON UTF-8. IDs UUID. DTO explícitos; no exponer estructuras internas.

| Método y ruta | Entrada | Éxito |
|---|---|---|
| GET /zones | active, page, limit | 200 listado |
| POST /zones | name, displayOrder | 201 zona |
| GET /zones/:id | — | 200 zona |
| PATCH /zones/:id | name?, displayOrder?, version | 200 zona |
| DELETE /zones/:id | If-Match | 204 |
| GET /tables | zoneId, status, active, page, limit | 200 listado |
| POST /tables | zoneId, code, name, capacity | 201 mesa |
| GET /tables/:id | — | 200 mesa |
| PATCH /tables/:id | code?, name?, capacity?, version | 200 mesa |
| PATCH /tables/:id/status | status, version | 200 mesa |
| POST /tables/:id/payment-confirmation | version | 200 mesa Libre |
| DELETE /tables/:id | If-Match | 204 |
| GET /tables/summary | zoneId opcional | 200 resumen |

El filtro y el estado usan AVAILABLE, OCCUPIED y PENDING_PAYMENT. PATCH general rechaza zoneId y status con 400. PATCH de estado permite ocupar, solicitar precuenta y reabrir. La liberación desde Por cobrar requiere la operación de confirmación de Caja.

Propuesta técnica para el prototipo local: simular la confirmación de Caja con `POST /tables/:id/payment-confirmation` y cuerpo `{"version": 3}`. Solo una mesa activa en `PENDING_PAYMENT` con versión vigente pasa a `AVAILABLE` (200, versión 4 en el ejemplo). Estado incompatible o versión obsoleta: 409 sin cambios. La operación registra el cambio de estado en memoria. Caja, cuentas y pasarela de pago quedan fuera del prototipo.

If-Match usa versión entre comillas, por ejemplo `"2"`; versión ausente o inválida: 400; versión obsoleta en DELETE: 412; en PATCH: 409. Documentar esta distinción. Respuesta de detalle incluye version; DELETE no tiene cuerpo. Registrar ruta summary antes de :id. PATCH requiere al menos un campo editable además de version. No permitir status en PATCH general.

Validación: name 1–100 caracteres tras trim; code 1–30 alfanuméricos, guion o guion bajo; capacity entero 1–100 (límite provisional); displayOrder entero >=0; version entero >=1. Rechazar campos desconocidos y null no admitido. active booleano explícito; por defecto true. page=1, limit=20, máximo 100. Orden estable por código/id para mesas y displayOrder/id para zonas.

```json
{"items":[],"page":1,"limit":20,"total":0}
```

```json
{"statusCode":409,"code":"TABLE_VERSION_CONFLICT","message":"La mesa cambió; actualice los datos.","requestId":"ejemplo-ficticio"}
```

400 validación; 404 recurso inexistente; 409 duplicado, transición o invariante; 412 precondición DELETE; 500 error inesperado sin stack. 401/403 reservados para futura autenticación. Listados vacíos devuelven 200. IDs de error estables. Documentar ejemplos y todos los códigos en OpenAPI. No afirmar compatibilidad con frontend hasta contrastar sus modelos.

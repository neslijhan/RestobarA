# Criterios de aceptación UI
| ID | Dado | Cuando | Entonces |
|---|---|---|---|
| CA-01 | Sesión mock | Selecciona sede autorizada | Solo muestra datos simulados de esa sede |
| CA-02 | Mesa libre | Confirma comensales | Cuenta abierta y mesa ocupada |
| CA-03 | Producto con variante obligatoria | Intenta agregar sin elegir | Bloquea y explica |
| CA-04 | Pedido con plato y bebida | Confirma | Genera trabajos simulados por estación |
| CA-05 | Ronda enviada | Agrega otra ronda | Solo novedades generan comanda |
| CA-06 | Impresora mock falla | Confirma | Pedido conservado e incidencia visible |
| CA-07 | Producto enviado | Intenta quitar sin permiso | Solicita autorización simulada |
| CA-08 | Confirmación en curso | Pulsa dos veces | No duplica ronda |
| CA-09 | Cuenta con pendientes | Solicita precuenta | Advierte y exige resolver pendientes |
| CA-10 | Cambio de viewport | Pasa de tablet a móvil | Conserva pedido y selección |
| CA-11 | Tema oscuro | Navega por vistas | Contraste y foco verificables |
| CA-12 | Datos vacíos/error | Abre carta o mesas | Estado comprensible y recuperación |
| CA-13 | Reset mock | Reinicia escenario | Fixtures iniciales reproducibles |

Futuro: aislamiento real entre empresas, cobros concurrentes, pagos parciales, jornada nocturna, auditoría persistente y confirmación de impresión física requieren pruebas de backend/integración; no se consideran satisfechos por estos mocks.
